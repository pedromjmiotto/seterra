// Gera src/data/nomesLugares.json: nomes de rios (rios.json) e pontos turísticos (pontos.json) nos idiomas do app que não são pt, en nem es.
// Fonte: rótulos do Wikidata (CC0), pelo código (Q...) que já está nos dados. A consulta fica salva em
// data/fontes/wikidata-lote3/nomes-lugares.json; para consultar de novo, apague o arquivo.
import { existsSync, readFileSync, writeFileSync } from 'node:fs'
import { nomeWikidata } from './nome-wikidata.mjs'

const FONTE = 'data/fontes/wikidata-lote3/nomes-lugares.json'
const IDIOMAS = ['fr', 'de', 'it', 'nl', 'pl', 'ro', 'cs', 'sv', 'hu', 'id', 'sw', 'ha', 'yo', 'az', 'uz', 'fil']
const itens = ['rios', 'pontos'].flatMap((a) => JSON.parse(readFileSync(`src/data/${a}.json`, 'utf8')))

if (!existsSync(FONTE)) {
  const rotulos = {}
  for (let i = 0; i < itens.length; i += 50) {
    const url = `https://www.wikidata.org/w/api.php?action=wbgetentities&format=json&props=labels&languages=${['mul', 'pt', 'pt-br', 'en', ...IDIOMAS].join('|')}&ids=${itens.slice(i, i + 50).map((x) => x.id).join('|')}`
    const r = await fetch(url, { headers: { 'User-Agent': 'DataCheck/1.0 (local build)' } })
    if (!r.ok) throw new Error('http ' + r.status)
    const { entities, error } = await r.json()
    if (error) throw new Error(error.info)
    for (const [q, e] of Object.entries(entities)) rotulos[q] = Object.fromEntries(Object.entries(e.labels ?? {}).map(([l, v]) => [l, v.value]))
    await new Promise((ok) => setTimeout(ok, 1000))
  }
  writeFileSync(FONTE, JSON.stringify({ consultadoEm: new Date().toISOString().slice(0, 10), rotulos }, null, 1) + '\n')
}

const { rotulos } = JSON.parse(readFileSync(FONTE, 'utf8'))
const saida = {}
for (const x of itens) {
  const nomes = {}
  for (const l of IDIOMAS) {
    const n = nomeWikidata(rotulos[x.id], l)
    // Sem nome no idioma, o app usa o inglês; por isso só entra o que difere dele. O indonésio (id) fica em nomeId: id é o código do lugar.
    const nome = n && n[0].toUpperCase() + n.slice(1)
    if (nome && nome !== x.en) nomes[l === 'id' ? 'nomeId' : l] = nome
  }
  if (Object.keys(nomes).length) saida[x.id] = nomes
}
writeFileSync('src/data/nomesLugares.json', JSON.stringify(saida) + '\n')
console.log(itens.length, 'lugares;', IDIOMAS.map((l) => `${l}:${itens.filter((x) => rotulos[x.id]?.[l]).length}`).join(' '))
