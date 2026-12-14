// Nome oficial de cada país na língua dele, da Wikidata (CC0). Só entra o nome numa língua oficial do país.
// Saída: src/data/nomesLocais.json = { "DE": { "nome": "...", "lingua": "de" } }
import { writeFileSync } from 'node:fs'
const UA = { 'User-Agent': 'DataCheck/1.0 (local build)', Accept: 'application/sparql-results+json' }
const consulta = async (q) => {
  const r = await fetch('https://query.wikidata.org/sparql?query=' + encodeURIComponent(q), { headers: UA })
  if (!r.ok) throw new Error('Wikidata ' + r.status)
  return (await r.json()).results.bindings
}
const nomes = await consulta('SELECT ?iso ?nome WHERE { ?c wdt:P297 ?iso ; wdt:P31 wd:Q3624078 ; p:P1705 ?st . ?st ps:P1705 ?nome . }')
const oficiais = await consulta('SELECT ?iso ?code WHERE { ?c wdt:P297 ?iso ; wdt:P31 wd:Q3624078 ; wdt:P37 ?lang . ?lang wdt:P424 ?code . }')
const ofic = {}
for (const b of oficiais) (ofic[b.iso.value] ??= new Set()).add(b.code.value)
const saida = {}
for (const b of nomes) {
  const lingua = b.nome['xml:lang']
  if (!lingua || !ofic[b.iso.value]?.has(lingua) || saida[b.iso.value]) continue
  saida[b.iso.value] = { nome: b.nome.value, lingua }
}
writeFileSync('src/data/nomesLocais.json', JSON.stringify(Object.fromEntries(Object.entries(saida).sort()), null, 1) + '\n')
console.log(Object.keys(saida).length, 'países')
