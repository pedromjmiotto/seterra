// Gera src/data/nomesLugares.json: nomes de rios (rios.json) e pontos turísticos (pontos.json) nos idiomas do app, e os ajustes de pt, en e es.
// Fonte: rótulos do Wikidata (CC0), pelo código (Q...) que já está nos dados. A consulta fica salva em
// data/fontes/wikidata-lote3/nomes-lugares.json: só lugar que ainda não está lá é consultado. Para consultar tudo de novo, apague o arquivo.
import { existsSync, readFileSync, writeFileSync } from 'node:fs'
import { nomeWikidata } from './nome-wikidata.mjs'

const FONTE = 'data/fontes/wikidata-lote3/nomes-lugares.json'
const IDIOMAS = ['fr', 'de', 'it', 'nl', 'pl', 'ro', 'cs', 'sv', 'hu', 'id', 'sw', 'ha', 'yo', 'az', 'uz', 'fil']
const itens = ['rios', 'pontos'].flatMap((a) => JSON.parse(readFileSync(`src/data/${a}.json`, 'utf8')))

const salvos = existsSync(FONTE) ? JSON.parse(readFileSync(FONTE, 'utf8')).rotulos : {}
const faltam = itens.filter((x) => !salvos[x.id])
if (faltam.length) {
  const rotulos = salvos
  for (let i = 0; i < faltam.length; i += 50) {
    const url = `https://www.wikidata.org/w/api.php?action=wbgetentities&format=json&props=labels&languages=${['mul', 'pt', 'pt-br', 'en', ...IDIOMAS].join('|')}&ids=${faltam.slice(i, i + 50).map((x) => x.id).join('|')}`
    const r = await fetch(url, { headers: { 'User-Agent': 'DataCheck/1.0 (local build)' } })
    if (!r.ok) throw new Error('http ' + r.status)
    const { entities, error } = await r.json()
    if (error) throw new Error(error.info)
    for (const [q, e] of Object.entries(entities)) rotulos[q] = Object.fromEntries(Object.entries(e.labels ?? {}).map(([l, v]) => [l, v.value]))
    await new Promise((ok) => setTimeout(ok, 6000))
  }
  writeFileSync(FONTE, JSON.stringify({ consultadoEm: new Date().toISOString().slice(0, 10), rotulos }, null, 1) + '\n')
}

const { rotulos } = JSON.parse(readFileSync(FONTE, 'utf8'))
const saida = {}
const maiuscula = (t) => t[0].toUpperCase() + t.slice(1)
const rios = new Set(JSON.parse(readFileSync('src/data/rios.json', 'utf8')).map((x) => x.id))
for (const x of itens) {
  const nomes = {}
  // pt, en e es já vêm em rios.json e pontos.json: aqui só o que muda. Vale o rótulo do Brasil, e todo rio leva "Rio" ("Congo" sozinho parecia o país).
  const proprios = { pt: maiuscula(rotulos[x.id]?.['pt-br'] ?? x.pt).replace(/^Parque nacional/, 'Parque Nacional'), en: maiuscula(x.en), es: maiuscula(x.es) }
  if (rios.has(x.id)) for (const [l, palavra] of [['pt', 'Rio'], ['es', 'Río']]) if (!new RegExp(`^(${palavra}|Nilo) `).test(proprios[l])) proprios[l] = `${palavra} ${proprios[l]}`
  for (const [l, n] of Object.entries(proprios)) if (n !== x[l]) nomes[l] = n
  for (const l of IDIOMAS) {
    // "Sungai Oder, Polandia" traz o país, e "Yenisey vadisi" é o vale, não o rio.
    const n = rios.has(x.id) ? nomeWikidata(rotulos[x.id], l)?.replace(/, .*| vadisi$/, '') : nomeWikidata(rotulos[x.id], l)
    // Sem nome no idioma, o app usa o inglês; por isso só entra o que difere dele. O indonésio (id) fica em nomeId: id é o código do lugar.
    const nome = n && n[0].toUpperCase() + n.slice(1)
    if (nome && nome !== x.en) nomes[l === 'id' ? 'nomeId' : l] = nome
  }
  if (Object.keys(nomes).length) saida[x.id] = nomes
}
writeFileSync('src/data/nomesLugares.json', JSON.stringify(saida) + '\n')
console.log(itens.length, 'lugares;', IDIOMAS.map((l) => `${l}:${itens.filter((x) => rotulos[x.id]?.[l]).length}`).join(' '))
