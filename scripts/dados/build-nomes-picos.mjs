// Gera src/data/nomesPicos.json: nome de cada pico de lote3.json nos idiomas do app (rótulos do Wikidata, CC0).
// Kilimanjaro (Q7296) foi acrescentado ao arquivo à parte: a consulta traz só o cume, Kibo.
// A consulta fica salva em data/fontes/wikidata-lote3/nomes-picos.json; para consultar de novo, apague o arquivo.
import { existsSync, readFileSync, writeFileSync } from 'node:fs'
import { nomeWikidata } from './nome-wikidata.mjs'

const FONTE = 'data/fontes/wikidata-lote3/nomes-picos.json'
const IDIOMAS = ['en', 'es', 'fr', 'de', 'it', 'nl', 'pl', 'ro', 'cs', 'sv', 'hu', 'id', 'sw', 'ha', 'yo', 'az', 'uz', 'fil']
const CONTINENTES = { África: 'Q15', Ásia: 'Q48', Europa: 'Q46', 'América do Sul': 'Q18', 'América do Norte': 'Q49', Antártida: 'Q51' }
const { altos, continentes } = JSON.parse(readFileSync('src/data/lote3.json', 'utf8'))

async function consultar(onde) {
  const query = `SELECT DISTINCT ?de ?p ?l WHERE { ${onde} ?p rdfs:label ?l. FILTER(LANG(?l) IN (${['pt', 'mul', ...IDIOMAS].map((x) => `"${x}"`).join(',')})) }`
  for (let i = 0; i < 4; i++) {
    const r = await fetch('https://query.wikidata.org/sparql?format=json&query=' + encodeURIComponent(query), { headers: { 'User-Agent': 'DataCheck/1.0 (local build)' } })
    if (r.ok) return (await r.json()).results.bindings
    console.log('tentativa', i + 1, r.status)
    await new Promise((ok) => setTimeout(ok, 5000 * (i + 1)))
  }
  throw new Error('Wikidata não respondeu')
}

if (!existsSync(FONTE)) {
  const linhas = []
  for (let i = 0; i < altos.length; i += 40) {
    linhas.push(...await consultar(`VALUES ?de { ${altos.slice(i, i + 40).map((x) => `"${x.iso}"`).join(' ')} } ?c wdt:P297 ?de; wdt:P610 ?p.`))
  }
  for (const [nome, q] of Object.entries(CONTINENTES)) {
    linhas.push(...(await consultar(`wd:${q} wdt:P610 ?p.`)).map((x) => ({ ...x, de: { value: nome } })))
  }
  const picos = {}
  for (const x of linhas) {
    const item = x.p.value.split('/').pop()
    const pico = (picos[`${x.de.value} ${item}`] ??= { de: x.de.value, item, nomes: {} })
    pico.nomes[x.l['xml:lang']] = x.l.value
  }
  writeFileSync(FONTE, JSON.stringify({ consultadoEm: new Date().toISOString().slice(0, 10), picos: Object.values(picos) }, null, 1) + '\n')
}

const { picos } = JSON.parse(readFileSync(FONTE, 'utf8'))
const saida = {}
const faltam = []
const usado = {}
for (const x of [...altos.flatMap((a) => [a.montanha, ...(a.tambem ?? [])].map((m) => ({ de: a.iso, m }))), ...continentes.map((c) => ({ de: c.continente, m: c.montanha }))]) {
  // O nome do quiz tem de ser um rótulo do mesmo item; sem isso, ou se o nome servir a dois picos diferentes, fica o nome original.
  const pico = picos.find((p) => p.de === x.de && Object.values(p.nomes).includes(x.m))
  if (!pico) { faltam.push(`${x.de} ${x.m} => ${picos.filter((p) => p.de === x.de).map((p) => p.nomes.pt ?? p.nomes.en ?? p.item).join(' / ')}`); continue }
  if (usado[x.m] && usado[x.m] !== pico.item) { console.log('nome repetido:', x.m); delete saida[x.m]; continue }
  usado[x.m] = pico.item
  const nomes = {}
  // Sem rótulo no idioma, o app usa o inglês; por isso só guarda o que difere dele.
  for (const l of IDIOMAS) {
    const n = nomeWikidata(pico.nomes, l)
    const nome = n && n[0].toUpperCase() + n.slice(1)
    if (nome && nome !== nomes.en) nomes[l] = nome
  }
  nomes.pt = x.m.replace('Quénia', 'Quênia') // o rótulo português é o de Portugal
  saida[x.m] = nomes
}
writeFileSync('src/data/nomesPicos.json', JSON.stringify(saida) + '\n')
console.log(Object.keys(saida).length, 'picos; sem par:', faltam.length, faltam.join('; '))
console.log(Object.fromEntries(IDIOMAS.map((l) => [l, picos.filter((p) => p.nomes[l]).length])))
