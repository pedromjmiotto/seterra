// Consulta SPARQL do Wikidata e grava JSON cru em data/fontes/wikidata-consultas/_l3/<nome>.json (temporário, não versionado).
import { readFileSync, writeFileSync } from 'node:fs'
const [, , nome, arquivoQuery] = process.argv
const q = readFileSync(arquivoQuery, 'utf8')
for (let t = 0; t < 4; t++) {
  const r = await fetch('https://query.wikidata.org/sparql', {
    method: 'POST',
    headers: { Accept: 'application/sparql-results+json', 'Content-Type': 'application/x-www-form-urlencoded', 'User-Agent': 'PeTerra-data/0.1 (projeto de quiz de geografia)' },
    body: 'query=' + encodeURIComponent(q),
  })
  if (r.ok) { const j = await r.json(); writeFileSync(`data/fontes/wikidata-consultas/_l3/${nome}.json`, JSON.stringify(j.results.bindings.map((b) => Object.fromEntries(Object.entries(b).map(([k, v]) => [k, v.value]))), null, 1)); console.log(nome, j.results.bindings.length); process.exit(0) }
  await new Promise((s) => setTimeout(s, 3000 * (t + 1)))
}
console.log(nome, 'FALHOU'); process.exit(1)
