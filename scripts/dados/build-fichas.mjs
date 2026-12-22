// Gera src/data/fichasPaises.json: área, idiomas e vizinhos (mledoze/countries, ODbL), população (Banco Mundial, CC BY 4.0;
// Wikidata, CC0, para quem falta lá) e, na América do Sul, ponto mais alto (Wikidata). As consultas ficam salvas em
// data/fontes/banco-mundial-populacao.json e data/fontes/wikidata-paises.json; para consultar de novo, apague o arquivo.
import { existsSync, readFileSync, writeFileSync } from 'node:fs'

const FONTE = 'data/fontes/wikidata-paises.json'
const FONTE_POP = 'data/fontes/banco-mundial-populacao.json'
// O mesmo ano para todos: misturar anos trocava a ordem entre países. Ao mudar, apague o arquivo da fonte.
const ANO_POP = 2025
const paises = JSON.parse(readFileSync('src/data/fontes/countries.json', 'utf8'))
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
if (!existsSync(FONTE_POP)) {
  const url = `https://api.worldbank.org/v2/country/all/indicator/SP.POP.TOTL?format=json&per_page=2000&date=${ANO_POP}`
  const [info, linhas] = await (await fetch(url, { headers: { 'User-Agent': 'quiz-build-script/1.0 (offline data generation)' } })).json()
  const populacao = Object.fromEntries(linhas.filter((l) => l.value != null && nossos.includes(l.country.id)).map((l) => [l.country.id, l.value]))
  writeFileSync(FONTE_POP, JSON.stringify({ url, consultadoEm: new Date().toISOString().slice(0, 10), atualizadoEm: info.lastupdated, ano: ANO_POP, populacao }, null, 1) + '\n')
}
const bm = JSON.parse(readFileSync(FONTE_POP, 'utf8')).populacao
const porAlpha3 = new Map(paises.map((p) => [p.cca3, p.cca2]))
// Só vale a fronteira que os dois lados registram: a fonte põe a Índia como vizinha do Sri Lanka, que é uma ilha.
const reciproca = (p, c) => paises.find((x) => x.cca3 === c)?.borders?.includes(p.cca3)
const saida = {}
for (const a2 of nossos) {
  const p = paises.find((x) => x.cca2 === a2)
  if (!p) continue
  saida[a2] = {
    area: p.area > 0 ? p.area : null,
    populacao: bm[a2] ?? wd.populacao[a2] ?? null,
    // Alemão da Áustria (bar) e da Suíça (gsw) vem como dialeto na fonte; o oficial é o alemão (Wikidata, P37).
    idiomas: Object.entries(p.languages ?? {}).map(([c, n]) => (['bar', 'gsw'].includes(c) ? ['deu', 'German'] : [c, n])),
    vizinhos: (p.borders ?? []).filter((c) => reciproca(p, c)).map((c) => porAlpha3.get(c)).filter((c) => nossos.includes(c)),
    ...(wd.pontoMaisAlto[a2] ? { pontoMaisAlto: wd.pontoMaisAlto[a2] } : {}),
  }
}
writeFileSync('src/data/fichasPaises.json', JSON.stringify(saida) + '\n')
console.log('países:', Object.keys(saida).length, '| sem população:', Object.entries(saida).filter(([, v]) => !v.populacao).map(([k]) => k).join(', ') || 'nenhum')
console.log('população da Wikidata:', nossos.filter((a) => !bm[a]).join(', '))
console.log(sul.map((a) => `${a} ${saida[a].populacao} ${saida[a].pontoMaisAlto ? saida[a].pontoMaisAlto.pt + ' ' + saida[a].pontoMaisAlto.alt : '-'}`).join('\n'))
