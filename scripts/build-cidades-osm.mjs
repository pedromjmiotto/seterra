// Gera src/data/source/osm-extra.txt: completa as unidades que o GeoNames deixou abaixo de 50, com lugares do
// OpenStreetMap (© colaboradores do OpenStreetMap, ODbL) obtidos pela Overpass API.
// uso: node scripts/build-cidades-osm.mjs <pasta de cache> [outro servidor: só baixa, do fim da lista]  (uma resposta por país; apague para consultar de novo)
import { existsSync, mkdirSync, readFileSync, readdirSync, renameSync, writeFileSync } from 'node:fs'
import { geoBounds, geoContains, geoDistance } from 'd3-geo'

const [pasta, servidor] = process.argv.slice(2)
const TOP = 50
const ORDEM = { city: 0, town: 1, village: 2, hamlet: 3 }
const SAIDA = 'src/data/source/osm-extra.txt'
const LATINO = /^[\p{Script=Latin}\p{M}\p{N}\p{P}\p{Zs}]+$/u
// Igual à de build-estados-america.mjs: nome repetido com outra grafia não ocupa vaga.
const chaveNome = (s) => s.normalize('NFD').replace(/\p{M}/gu, '').toLowerCase().replace(/\bsaint\b/g, 'st').replace(/\bfort\b/g, 'ft').replace(/[^\p{L}\p{N}]/gu, '')
mkdirSync(pasta, { recursive: true })

const antes = new Set(existsSync(SAIDA) ? readFileSync(SAIDA, 'utf8').split(/\r?\n/).map((l) => l.split('\t').slice(0, 2).join('\t')) : [])
const porPais = new Map()
for (const arq of readdirSync('src/data/estadosAmerica'))
  for (const e of JSON.parse(readFileSync(`src/data/estadosAmerica/${arq}`, 'utf8')).estados) {
    const cidades = e.cidades.filter((c) => !antes.has(`${e.id}\t${c.nome}`))
    if (cidades.length >= TOP) continue
    const pais = arq.slice(0, 2)
    porPais.set(pais, [...(porPais.get(pais) ?? []), { id: e.id, geo: e.geo, caixa: geoBounds(e.geo), cidades }])
  }

const espera = (ms) => new Promise((ok) => setTimeout(ok, ms))
async function consultar(unidades) {
  // Caixa que cruza a linha de data vira duas.
  const caixas = unidades.flatMap(({ caixa: [[o, s], [l, n]] }) => (o <= l ? [[s, o, n, l]] : [[s, o, n, 180], [s, -180, n, l]]))
  const q = `[out:json]${servidor ? '[timeout:180]' : '[timeout:600][maxsize:536870912]'};(${caixas.map((c) => `node["place"~"^(city|town|village|hamlet)$"]["name"](${c.map((v) => v.toFixed(4)).join(',')});`).join('')});out body qt;`
  for (let i = 0; i < 6; i++) {
    await espera(i ? 30000 * i : 3000)
    try {
      const r = await fetch(servidor ?? 'https://overpass-api.de/api/interpreter', { method: 'POST', headers: { 'User-Agent': 'DataCheck/1.0 (local build)' }, body: new URLSearchParams({ data: q }) })
      if (!r.ok) { console.log('  http', r.status); continue }
      const j = await r.json()
      // Consulta cortada por tempo ou memória volta com aviso e dados pela metade.
      if (j.remark) { console.log('  ', j.remark); continue }
      return j.elements
    } catch (e) {
      console.log('  ', e.message)
    }
  }
}

const saida = []
const falharam = []
const curtas = []
let n = 0
for (const [pais, unidades] of servidor ? [...porPais].reverse() : porPais) {
  const cache = `${pasta}/${pais}.json`
  if (!existsSync(cache)) {
    const els = await consultar(unidades)
    if (!els) { falharam.push(pais); continue }
    writeFileSync(cache + (servidor ? '.2' : '.1'), JSON.stringify(els))
    renameSync(cache + (servidor ? '.2' : '.1'), cache)
  }
  // O segundo buscador só enche o cache.
  if (servidor) { console.log(++n, pais); continue }
  const lugares = JSON.parse(readFileSync(cache, 'utf8'))
    .flatMap(({ lat, lon, tags: t }) => {
      const nome = [t['name:pt'], t.name, t['name:en'], t.int_name, t['name:latin']].slice(1).find((v) => v && LATINO.test(v))
      return nome ? [{ nome: nome.replace(/\s+/g, ' ').trim(), lat, lon, pop: parseInt(t.population, 10) || 0, tipo: ORDEM[t.place] }] : []
    })
    .sort((a, b) => a.tipo - b.tipo || b.pop - a.pop || a.nome.localeCompare(b.nome))
  console.log(++n, '/', porPais.size, pais, lugares.length)
  for (const u of unidades) {
    const nomes = new Set(u.cidades.map((c) => chaveNome(c.nome)))
    const postas = [...u.cidades]
    for (const c of lugares) {
      if (postas.length >= TOP) break
      // Mesmo lugar com outra grafia: a menos de 1 km de um já listado.
      if (nomes.has(chaveNome(c.nome)) || !geoContains(u.geo, [c.lon, c.lat]) || postas.some((x) => geoDistance([x.lon, x.lat], [c.lon, c.lat]) * 6371 < 1)) continue
      nomes.add(chaveNome(c.nome))
      postas.push(c)
      saida.push([u.id, c.nome, c.lat, c.lon, c.pop].join('\t'))
    }
    if (postas.length < TOP) curtas.push(u.id)
  }
}
if (servidor) process.exit()
writeFileSync(SAIDA, saida.join('\n') + '\n')
console.log('acrescentadas:', saida.length, '| abaixo de 50:', curtas.length, '| países que falharam:', falharam.join(' ') || 'nenhum')
