// Gera src/data/fichasPaises.json: área, idiomas e vizinhos (mledoze/countries, ODbL), população e, na América do Sul,
// ponto mais alto (Wikidata, CC0). A consulta à Wikidata fica salva em src/data/source/wikidata-paises.json;
// para consultar de novo, apague o arquivo.
import { existsSync, readFileSync, writeFileSync } from 'node:fs'

const FONTE = 'src/data/source/wikidata-paises.json'
const paises = JSON.parse(readFileSync('src/data/source/countries.json', 'utf8'))
const mundo = JSON.parse(readFileSync('src/data/world.json', 'utf8'))
const nossos = mundo.flatMap((c) => c.subregioes.flatMap((s) => s.paises.map((p) => p.alpha2)))
const sul = mundo.flatMap((c) => c.subregioes.filter((s) => s.nome === 'América do Sul').flatMap((s) => s.paises.map((p) => p.alpha2)))

async function consultar(query) {
  const r = await fetch('https://query.wikidata.org/sparql?format=json&query=' + encodeURIComponent(query), { headers: { 'User-Agent': 'DataCheck/1.0 (local build)' } })
  return (await r.json()).results.bindings
}

if (!existsSync(FONTE)) {
  const lista = (a) => a.map((x) => `"${x}"`).join(' ')
  const pop = await consultar(`SELECT ?a2 (MAX(?p) AS ?pop) WHERE { VALUES ?a2 { ${lista(nossos)} } ?c wdt:P297 ?a2; wdt:P1082 ?p. } GROUP BY ?a2`)
  const picos = await consultar(`SELECT ?a2 ?alt ?pt ?en ?es WHERE { VALUES ?a2 { ${lista(sul)} } ?c wdt:P297 ?a2; wdt:P610 ?m. ?m wdt:P2044 ?alt. ?m rdfs:label ?en FILTER(LANG(?en)="en") OPTIONAL{?m rdfs:label ?pt FILTER(LANG(?pt)="pt")} OPTIONAL{?m rdfs:label ?es FILTER(LANG(?es)="es")} }`)
  const dado = { consultadoEm: new Date().toISOString().slice(0, 10), populacao: {}, pontoMaisAlto: {} }
  for (const r of pop) dado.populacao[r.a2.value] = Number(r.pop.value)
  // Mais de um ponto ou altitude na fonte: fica a maior altitude.
  for (const r of picos) {
    const alt = Math.round(Number(r.alt.value))
    if (!(dado.pontoMaisAlto[r.a2.value]?.alt >= alt)) dado.pontoMaisAlto[r.a2.value] = { alt, pt: r.pt?.value ?? r.en.value, en: r.en.value, es: r.es?.value ?? r.en.value }
  }
  writeFileSync(FONTE, JSON.stringify(dado, null, 1) + '\n')
}
const wd = JSON.parse(readFileSync(FONTE, 'utf8'))
const porAlpha3 = new Map(paises.map((p) => [p.cca3, p.cca2]))
const saida = {}
for (const a2 of nossos) {
  const p = paises.find((x) => x.cca2 === a2)
  if (!p) continue
  saida[a2] = {
    area: p.area > 0 ? p.area : null,
    populacao: wd.populacao[a2] ?? null,
    idiomas: Object.entries(p.languages ?? {}),
    vizinhos: (p.borders ?? []).map((c) => porAlpha3.get(c)).filter((c) => nossos.includes(c)),
    ...(wd.pontoMaisAlto[a2] ? { pontoMaisAlto: wd.pontoMaisAlto[a2] } : {}),
  }
}
writeFileSync('src/data/fichasPaises.json', JSON.stringify(saida) + '\n')
console.log('países:', Object.keys(saida).length, '| sem população:', Object.entries(saida).filter(([, v]) => !v.populacao).map(([k]) => k).join(', ') || 'nenhum')
console.log(sul.map((a) => `${a} ${saida[a].populacao} ${saida[a].pontoMaisAlto ? saida[a].pontoMaisAlto.pt + ' ' + saida[a].pontoMaisAlto.alt : '-'}`).join('\n'))
