// Baixa do Wikidata (CC0) os membros da UE, do Mercosul, da OPEP, da OTAN, da ASEAN, da Liga Árabe, da União Africana e da Commonwealth, com data de saída e classificação de cada registro.
// Grava data/fontes/wikidata-lote3/organizacoes.json, lido por build-quiz-paises.mjs. Rodar de novo quando a lista de membros mudar.
import { writeFileSync } from 'node:fs'

// O código ISO "NL" fica no Reino dos Países Baixos (Q29999), mas a participação na UE e na OTAN fica nos Países Baixos (Q55). Na OTAN, o membro é o Reino da Dinamarca (Q756617), que não tem código ISO.
const query = `SELECT DISTINCT ?org ?iso ?classe ?saida ?papelLabel WHERE {
  VALUES (?org ?o) { ("ue" wd:Q458) ("mercosul" wd:Q4264) ("opep" wd:Q7795) ("otan" wd:Q7184) ("asean" wd:Q7768) ("liga" wd:Q7172) ("ua" wd:Q7159) ("commonwealth" wd:Q7785) }
  ?p p:P463 ?st . ?st ps:P463 ?o ; wikibase:rank ?classe .
  { ?p wdt:P297 ?iso } UNION { VALUES (?p ?iso) { (wd:Q55 "NL") (wd:Q756617 "DK") } }
  OPTIONAL { ?st pq:P582 ?saida } OPTIONAL { ?st pq:P2868|pq:P3831 ?papel }
  SERVICE wikibase:label { bd:serviceParam wikibase:language "en" }
}`
const r = await fetch('https://query.wikidata.org/sparql?format=json', { method: 'POST', body: new URLSearchParams({ query }), headers: { 'User-Agent': 'DataCheck/1.0 (local build)', Accept: 'application/json' } })
if (!r.ok) throw new Error('http ' + r.status)
const registros = (await r.json()).results.bindings
  .map((b) => ({ org: b.org.value, iso: b.iso.value, classe: b.classe.value.split('#')[1], saida: b.saida?.value.slice(0, 10), papel: b.papelLabel?.value }))
  .sort((a, b) => (a.org + a.iso + (a.saida ?? '')).localeCompare(b.org + b.iso + (b.saida ?? '')))
writeFileSync('data/fontes/wikidata-lote3/organizacoes.json', JSON.stringify({ consultadoEm: new Date().toISOString().slice(0, 10), registros }, null, 1) + '\n')
console.log(registros.length, 'registros')
