// Dados dos quizzes de geografia física, pontos turísticos e bandeiras de estados.
// Natural Earth (domínio público) em src/data/source; Wikidata (CC0) e Wikimedia Commons pela internet.
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs'

const UA = { 'User-Agent': 'DataCheck/1.0 (local build)' }
const espera = (ms) => new Promise((ok) => setTimeout(ok, ms))
async function baixar(url, tipo = 'json') {
  for (let i = 0; i < 6; i++) {
    await espera(i ? 15000 * i : 400)
    const r = await fetch(url, { headers: { ...UA, Accept: tipo === 'json' ? 'application/sparql-results+json, application/json' : '*/*' } })
    if (r.ok) return tipo === 'json' ? r.json() : Buffer.from(await r.arrayBuffer())
    console.log('  http', r.status)
  }
  throw new Error('falhou: ' + url)
}
const sparql = async (q) => (await baixar('https://query.wikidata.org/sparql?format=json&query=' + encodeURIComponent(q))).results.bindings

// Geografia física: montanhas, desertos, oceanos e mares mais conhecidos (scalerank até 3).
const ler = (a) => JSON.parse(readFileSync(`src/data/source/${a}.geojson`, 'utf8')).features
const arredondar = (g) => JSON.parse(JSON.stringify(g, (k, v) => (typeof v === 'number' ? Math.round(v * 100) / 100 : v)))
function grupo(features, filtro, n) {
  const vistos = new Set()
  return features.flatMap((f) => {
    const p = Object.fromEntries(Object.entries(f.properties).map(([k, v]) => [k.toLowerCase(), v]))
    if (!filtro(p) || !p.name_pt || !p.name_en || !p.name_es || vistos.has(p.name_pt)) return []
    vistos.add(p.name_pt)
    return [{ id: `${n}-${vistos.size}`, pt: p.name_pt, en: p.name_en, es: p.name_es, geometry: arredondar(f.geometry) }]
  })
}
const regioes = ler('ne_10m_geography_regions_polys')
const fisica = {
  montanhas: grupo(regioes, (p) => p.featurecla === 'Range/mtn' && p.scalerank <= 3, 'm'),
  desertos: grupo(regioes, (p) => p.featurecla === 'Desert' && p.scalerank <= 4, 'd'),
  mares: grupo(ler('ne_50m_geography_marine_polys'), (p) => p.scalerank <= 3, 'o'),
}
writeFileSync('src/data/fisica.json', JSON.stringify(fisica) + '\n')
console.log('montanhas', fisica.montanhas.length, 'desertos', fisica.desertos.length, 'mares', fisica.mares.length)

// Pontos turísticos: Patrimônios Mundiais (Q9259) com artigo em muitas Wikipédias, em um único país.
const itens = await sparql('SELECT ?i ?n WHERE { ?i wdt:P1435 wd:Q9259; wikibase:sitelinks ?n. FILTER(?n>45) } ORDER BY DESC(?n) LIMIT 300')
const paises = new Map((await sparql('SELECT ?p ?cc WHERE { ?p wdt:P297 ?cc }')).map((x) => [x.p.value.split('/').pop(), x.cc.value]))
const ids = [...new Set(itens.map((x) => x.i.value.split('/').pop()))]
const pontos = []
for (let i = 0; i < ids.length && pontos.length < 150; i += 50) {
  const { entities } = await baixar(`https://www.wikidata.org/w/api.php?action=wbgetentities&format=json&props=labels|claims&languages=pt|en|es&ids=${ids.slice(i, i + 50).join('|')}`)
  for (const e of Object.values(entities)) {
    const cc = [...new Set((e.claims.P17 ?? []).filter((c) => c.rank !== 'deprecated').map((c) => paises.get(c.mainsnak.datavalue?.value.id)).filter(Boolean))]
    const l = e.labels
    // Item que é o próprio país ou cidade-estado entregaria a resposta.
    if (cc.length === 1 && l.pt && l.en && l.es && !paises.has(e.id)) pontos.push({ id: e.id, pais: cc[0], pt: l.pt.value, en: l.en.value, es: l.es.value })
  }
}
writeFileSync('src/data/pontos.json', JSON.stringify(pontos) + '\n')
console.log('pontos', pontos.length, pontos.slice(0, 25).map((p) => `${p.pt}:${p.pais}`).join(' | '))

// Bandeiras dos estados do Brasil e dos EUA.
const linhas = await sparql('SELECT ?cod ?f WHERE { VALUES ?p { wd:Q155 wd:Q30 } ?e wdt:P17 ?p; wdt:P300 ?cod; wdt:P41 ?f. FILTER(STRSTARTS(?cod,"BR-") || (STRSTARTS(?cod,"US-") && ?cod != "US-DC")) }')
const arquivos = new Map(linhas.map((x) => [x.cod.value, decodeURIComponent(x.f.value.split('/').pop())]))
// Nomes pelos itens (a consulta com os três rótulos estoura o tempo do serviço).
const estados = (await sparql('SELECT ?e ?cod WHERE { VALUES ?p { wd:Q155 wd:Q30 } ?e wdt:P17 ?p; wdt:P300 ?cod; wdt:P41 ?f. }')).map((x) => [x.e.value.split('/').pop(), x.cod.value]).filter(([, c]) => /^(BR|US)-/.test(c))
const nomes = new Map()
for (let i = 0; i < estados.length; i += 50) {
  const parte = estados.slice(i, i + 50)
  const { entities } = await baixar(`https://www.wikidata.org/w/api.php?action=wbgetentities&format=json&props=labels&languages=pt|en|es&ids=${parte.map((x) => x[0]).join('|')}`)
  for (const [qid, cod] of parte) {
    const l = entities[qid].labels
    const n = (k) => (l[k] ?? l.en ?? l.pt).value
    nomes.set(cod, { pt: n('pt'), en: n('en'), es: n('es') })
  }
}
mkdirSync('src/assets/bandeiras-estados', { recursive: true })
const licencas = {}
for (const [cod, arq] of [...arquivos].sort()) {
  const api = await baixar(`https://commons.wikimedia.org/w/api.php?action=query&format=json&titles=${encodeURIComponent('File:' + arq)}&prop=imageinfo&iiprop=extmetadata|url&iiurlwidth=320`)
  const info = Object.values(api.query.pages)[0].imageinfo?.[0]
  const licenca = info?.extmetadata.LicenseShortName?.value ?? ''
  // Só licença livre para qualquer uso (domínio público, CC0, "copyrighted free use").
  if (!/public domain|cc0|copyrighted free use/i.test(licenca)) { console.log('sem licença livre:', cod, arq, licenca); continue }
  writeFileSync(`src/assets/bandeiras-estados/${cod}.png`, await baixar(info.thumburl, 'bin'))
  licencas[cod] = { arquivo: arq, licenca, ...nomes.get(cod) }
}
writeFileSync('src/data/bandeirasEstados.json', JSON.stringify(licencas, null, 1) + '\n')
console.log('bandeiras', Object.keys(licencas).length, 'de', arquivos.size)
