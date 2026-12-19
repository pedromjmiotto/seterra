// Gera src/data/capitaisEstados.json (capital de cada estado, Wikidata P36 via código ISO 3166-2)
// e src/data/tiposDivisao.json (tipo da divisão em cada país, campo type_en do Natural Earth).
// Uso: node scripts/dados/build-capitais-estados.mjs   (precisa de internet)
import { readFileSync, readdirSync, writeFileSync } from 'node:fs'
const ne = JSON.parse(readFileSync('data/fontes/ne_10m_admin_1_states_provinces.geojson', 'utf8')).features
const porId = new Map(ne.map((f) => [f.properties.adm1_code, f.properties]))
const tipos = {}
const idPorIso = new Map()
for (const arquivo of readdirSync('src/data/estadosAmerica')) {
  const pais = arquivo.slice(0, 2)
  const conta = {}
  for (const e of JSON.parse(readFileSync(`src/data/estadosAmerica/${arquivo}`, 'utf8')).estados) {
    const p = porId.get(e.id)
    if (!p) continue
    if (p.iso_3166_2) idPorIso.set(p.iso_3166_2, e.id)
    const t = p.type_en?.split('|')[0]
    if (t) conta[t] = (conta[t] ?? 0) + 1
  }
  const [maior] = Object.entries(conta).sort((a, b) => b[1] - a[1])
  if (maior) tipos[pais] = maior[0]
}
writeFileSync('src/data/tiposDivisao.json', JSON.stringify(tipos) + '\n')

// EUA: o id é o FIPS; o código ISO vem da consulta guardada no projeto.
const lerJson = (c) => JSON.parse(readFileSync(c, 'utf8'))
const fips = Object.entries(lerJson('src/data/estadosEua.json'))
for (const b of lerJson('src/data/fontes/us-states-wikidata.json').results.bindings) {
  const par = fips.find(([, nome]) => nome === b.en.value)
  if (par) idPorIso.set(b.iso.value, par[0])
}

// Com um prefixo ISO ("US-"), atualiza só esses e mantém o resto do arquivo.
const so = process.argv[2]
const codigos = [...idPorIso.keys()].filter((c) => !so || c.startsWith(so))
const capitais = so ? lerJson('src/data/capitaisEstados.json') : {}
for (let i = 0; i < codigos.length; i += 100) {
  const valores = codigos.slice(i, i + 100).map((c) => `"${c}"`).join(' ')
  const consulta = `SELECT ?code ?pt ?en ?es ?mul WHERE { VALUES ?code { ${valores} } ?e wdt:P300 ?code; p:P36 ?s. ?s ps:P36 ?c; a wikibase:BestRank.
    FILTER NOT EXISTS { ?s pq:P582 ?fim }
    OPTIONAL { ?c rdfs:label ?pt FILTER(lang(?pt)="pt") } OPTIONAL { ?c rdfs:label ?en FILTER(lang(?en)="en") } OPTIONAL { ?c rdfs:label ?es FILTER(lang(?es)="es") }
    OPTIONAL { ?c rdfs:label ?mul FILTER(lang(?mul)="mul") } }`
  let r
  for (let tentativa = 0; tentativa < 6 && !r?.ok; tentativa++) {
    if (tentativa) await new Promise((ok) => setTimeout(ok, 5000 * tentativa))
  r = await fetch('https://query.wikidata.org/sparql', {
    method: 'POST',
    headers: { 'User-Agent': 'DataCheck/1.0 (local build)', Accept: 'application/sparql-results+json', 'Content-Type': 'application/x-www-form-urlencoded' },
    body: new URLSearchParams({ query: consulta }),
  })
  }
  if (!r.ok) throw new Error(`Wikidata ${r.status}`)
  const linhas = {}
  for (const b of (await r.json()).results.bindings) (linhas[b.code.value] ??= []).push(b)
  for (const [code, ls] of Object.entries(linhas)) {
    // Mais de uma capital (sede dividida): fica de fora, para não cobrar uma resposta duvidosa.
    if (ls.length !== 1) continue
    const [b] = ls
    // "mul": nome que o Wikidata guarda uma vez só para todos os idiomas.
    const en = b.en?.value ?? b.mul?.value
    const pt = b.pt?.value ?? b.mul?.value ?? en
    if (pt) capitais[idPorIso.get(code)] = { pt, en: en ?? pt, es: b.es?.value ?? b.mul?.value ?? en ?? pt }
  }
  await new Promise((ok) => setTimeout(ok, 1000))
}
writeFileSync('src/data/capitaisEstados.json', JSON.stringify(capitais) + '\n')
console.log('tipos', Object.keys(tipos).length, 'capitais', Object.keys(capitais).length, 'de', codigos.length)
