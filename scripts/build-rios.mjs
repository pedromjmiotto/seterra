// Rios principais: traçado do Natural Earth (domínio público), nomes pt/es/en da Wikidata (CC0).
// O traçado não traz nome em português: cada rio é casado pelo artigo em inglês, conferindo tipo e posição.
import { readFileSync, writeFileSync } from 'node:fs'
import { geoDistance } from 'd3-geo'

const UA = { 'User-Agent': 'DataCheck/1.0 (local build)' }
const RIO = new Set(['Q4022', 'Q355304', 'Q47521', 'Q573344']) // rio, curso d'água, riacho, curso principal
const fonte = JSON.parse(readFileSync('src/data/source/ne_10m_rivers_lake_centerlines.geojson', 'utf8')).features
const trechos = new Map()
for (const f of fonte) {
  const p = f.properties
  if (p.scalerank > 3 || !p.name_en || !f.geometry || /Lake|Delta/.test(p.featurecla + p.name_en)) continue
  const linhas = f.geometry.type === 'LineString' ? [f.geometry.coordinates] : f.geometry.coordinates
  trechos.set(p.name_en, [...(trechos.get(p.name_en) ?? []), ...linhas])
}

async function itens(titulos) {
  const url = 'https://www.wikidata.org/w/api.php?action=wbgetentities&format=json&sites=enwiki&props=labels|claims|sitelinks&sitefilter=enwiki&languages=pt|en|es&titles=' + encodeURIComponent(titulos.join('|'))
  const r = await fetch(url, { headers: UA })
  if (!r.ok) throw new Error('http ' + r.status)
  return Object.values((await r.json()).entities ?? {}).filter((e) => e.claims)
}

const nomes = [...trechos.keys()]
// O traçado usa o nome local; o artigo em inglês tem outro.
const ARTIGO = { Amazonas: 'Amazon River' }
const titulos = (n) => [...(ARTIGO[n] ? [ARTIGO[n]] : []), `${n} River`, `River ${n}`, n]
const candidatos = nomes.flatMap(titulos)
const porTitulo = new Map()
for (let i = 0; i < candidatos.length; i += 45) {
  for (const e of await itens(candidatos.slice(i, i + 45))) porTitulo.set(e.sitelinks?.enwiki?.title, e)
  await new Promise((ok) => setTimeout(ok, 500))
}

const rios = new Map()
for (const n of nomes) {
  const linhas = trechos.get(n)
  const vertices = linhas.flat()
  const e = titulos(n).map((t) => porTitulo.get(t)).find((e) => {
    if (!e || !(e.claims.P31 ?? []).some((c) => RIO.has(c.mainsnak.datavalue?.value.id))) return false
    // Homônimo em outro lugar do mundo não serve: a coordenada precisa ficar perto do traçado (~300 km).
    return (e.claims.P625 ?? []).some((c) => {
      const v = c.mainsnak.datavalue.value
      return vertices.some((x) => geoDistance(x, [v.longitude, v.latitude]) < 0.05)
    })
  })
  const l = e?.labels
  if (!l?.pt || !l.es || !l.en) continue
  const rio = rios.get(e.id) ?? { id: e.id, pt: l.pt.value[0].toUpperCase() + l.pt.value.slice(1), en: l.en.value, es: l.es.value, geometry: { type: 'MultiLineString', coordinates: [] } }
  rio.geometry.coordinates.push(...linhas.map((t) => t.map((c) => c.map((v) => Math.round(v * 100) / 100))))
  rios.set(e.id, rio)
}
if (rios.size < 20) throw new Error('poucos rios: ' + rios.size)
writeFileSync('src/data/rios.json', JSON.stringify([...rios.values()]) + '\n')
console.log(rios.size, 'de', nomes.length, [...rios.values()].map((r) => r.pt).join(' | '))
