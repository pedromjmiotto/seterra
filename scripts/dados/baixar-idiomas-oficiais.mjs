// Baixa os idiomas oficiais atuais de cada país (Wikidata P37, CC0) para data/fontes/wikidata-idiomas-oficiais.json.
// Uso: node scripts/dados/baixar-idiomas-oficiais.mjs e depois build-paises-idiomas.mjs
import { writeFileSync } from 'node:fs'
const query = `SELECT ?iso ?idioma ?nome (GROUP_CONCAT(DISTINCT ?c;separator=" ") AS ?codigos) WHERE {
  ?pais wdt:P297 ?iso; p:P37 ?st. ?st ps:P37 ?idioma; wikibase:rank ?r.
  FILTER(?r != wikibase:DeprecatedRank) FILTER NOT EXISTS { ?st pq:P582 ?fim } FILTER NOT EXISTS { ?pais wdt:P576 ?d }
  OPTIONAL { ?idioma wdt:P220|wdt:P219 ?c } OPTIONAL { ?idioma rdfs:label ?nome. FILTER(lang(?nome) = "en") }
} GROUP BY ?iso ?idioma ?nome`
const r = await fetch('https://query.wikidata.org/sparql?format=json', { method: 'POST', body: new URLSearchParams({ query }), headers: { 'User-Agent': 'quiz-build-script/1.0 (offline data generation)', Accept: 'application/json' } })
if (!r.ok) throw new Error('http ' + r.status)
const registros = (await r.json()).results.bindings
  .map((b) => ({ iso: b.iso.value, item: b.idioma.value.split('/').pop(), nome: b.nome?.value, codigos: b.codigos.value.split(' ').filter(Boolean) }))
  .sort((a, b) => (a.iso + a.item).localeCompare(b.iso + b.item))
writeFileSync('data/fontes/wikidata-idiomas-oficiais.json', JSON.stringify({ consultadoEm: new Date().toISOString().slice(0, 10), registros }, null, 1) + '\n')
console.log(registros.length, 'registros')
