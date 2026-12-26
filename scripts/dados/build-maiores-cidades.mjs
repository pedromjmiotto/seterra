// Gera src/data/maioresCidades.json: as 100 maiores cidades do mundo em 2025, na ordem da ONU, com posição, população e nome por idioma.
// Fontes: ONU, World Urbanization Prospects 2025, arquivo F19 (CC BY 3.0 IGO); GeoNames cities500 (CC BY 4.0), que liga cada cidade ao Wikidata; nomes do Wikidata (CC0).
// uso: node scripts/dados/build-maiores-cidades.mjs [--baixar]   (--baixar pede de novo os nomes ao Wikidata)
import { execFileSync } from 'node:child_process'
import { readFileSync, writeFileSync } from 'node:fs'

const PLANILHA = 'data/fontes/onu-wup2025-f19-100-maiores-cidades.xlsx'
const ROTULOS = 'data/fontes/wikidata-maiores-cidades.json'
const IDIOMAS = ['az', 'cs', 'de', 'en', 'es', 'fil', 'fr', 'ha', 'hu', 'id', 'it', 'nl', 'pl', 'pt', 'ro', 'sv', 'sw', 'uz', 'yo']

// O Wikidata liga estas a outro item (município, país, universidade). O nome em inglês tem de bater com o da ONU.
const DIRETO = { 3448439: 'Q174', 1795565: 'Q15174', 3451190: 'Q8678', 1792947: 'Q11736', 1880252: 'Q334', 1819729: 'Q8646', 1650357: 'Q10389', 3117735: 'Q2807' }

const CAPITAIS = JSON.parse(readFileSync('src/data/capitaisIdiomas.json', 'utf8'))
const PAISES = JSON.parse(readFileSync('src/data/world.json', 'utf8')).flatMap((c) => c.subregioes.flatMap((r) => r.paises))
const parte = (nome) => execFileSync('unzip', ['-p', PLANILHA, nome], { maxBuffer: 1 << 28 }).toString('utf8')
const texto = (xml) => [...xml.matchAll(/<t[^>]*>([^<]*)<\/t>/g)].map((m) => m[1]).join('').replaceAll('&apos;', "'").replaceAll('&amp;', '&')
const textos = [...parte('xl/sharedStrings.xml').matchAll(/<si>(.*?)<\/si>/gs)].map((m) => texto(m[1]))
const linhas = [...parte('xl/worksheets/sheet2.xml').matchAll(/<row[^>]*>(.*?)<\/row>/gs)].map((l) => {
  const celulas = {}
  for (const [, atributos, dentro = ''] of l[1].matchAll(/<c ([^>]*?)(?:\/>|>(.*?)<\/c>)/gs)) {
    const v = dentro.match(/<v>(.*?)<\/v>/)?.[1]
    if (v !== undefined) celulas[atributos.match(/r="([A-Z]+)/)[1]] = atributos.includes('t="s"') ? textos[v] : v
  }
  return celulas
})
const coluna = Object.fromEntries(Object.entries(linhas[0]).map(([letra, nome]) => [nome, letra]))
const de = (l, nome) => l[coluna[nome]]
const onu = linhas.slice(1).filter((l) => de(l, 'Year') === '2025').sort((a, b) => de(a, 'Rank_Order') - de(b, 'Rank_Order'))
if (onu.length !== 100 || onu.some((l, i) => Number(de(l, 'Rank_Order')) !== i + 1)) throw Error('a lista de 2025 não tem os lugares de 1 a 100')

// "Tōkyō (Tokyo)" e "Sri Jayawardenepura Kotte - Colombo": cada nome que a fonte dá serve para achar a cidade no GeoNames.
const simples = (s) => s.normalize('NFD').replace(/[^\p{L} ]/gu, '').toLowerCase().trim()
const nomesDe = (s) => [...(s.match(/\((.*?)\)/)?.slice(1) ?? []), ...s.replace(/\(.*?\)/, '').split(' - ').reverse()].map(simples)
const geonames = readFileSync('data/fontes/geonames-cities500.txt', 'utf8').split('\n').map((l) => l.split('\t'))
const cidades = onu.map((l) => {
  const [lat, lon] = [Number(de(l, 'PWCent_Latitude')), Number(de(l, 'PWCent_Longitude'))]
  const nomes = nomesDe(de(l, 'City_Name'))
  const perto = geonames.filter((g) => Math.abs(g[4] - lat) < 0.8 && Math.abs(g[5] - lon) < 0.8 && [g[1], g[2], ...(g[3] ?? '').split(',')].some((n) => nomes.includes(simples(n))))
  const gn = perto.sort((a, b) => b[14] - a[14])[0]
  if (!gn) throw Error(`sem cidade no GeoNames: ${de(l, 'City_Name')}`)
  return { gn: gn[0], onu: de(l, 'City_Name'), pais: de(l, 'ISO2_Code'), lon: Math.round(lon * 1e4) / 1e4, lat: Math.round(lat * 1e4) / 1e4, pop: Math.round(Number(de(l, 'Population')) * 1000) }
})

if (process.argv.includes('--baixar')) {
  const consulta = `SELECT ?gn ?c ?l (LANG(?l) AS ?i) WHERE { { VALUES ?gn { ${cidades.filter((c) => !DIRETO[c.gn]).map((c) => `"${c.gn}"`).join(' ')} } ?c wdt:P1566 ?gn } UNION { VALUES (?gn ?c) { ${Object.entries(DIRETO).map(([gn, q]) => `("${gn}" wd:${q})`).join(' ')} } } ?c rdfs:label ?l . FILTER(LANG(?l) IN (${['pt-br', 'tl', ...IDIOMAS].map((i) => `"${i}"`).join(',')})) }`
  const r = await fetch('https://query.wikidata.org/sparql?format=json', { method: 'POST', headers: { 'User-Agent': 'quiz-geografia/1.0', 'Content-Type': 'application/x-www-form-urlencoded' }, body: new URLSearchParams({ query: consulta }) })
  if (!r.ok) throw Error(`Wikidata: ${r.status}`)
  const saida = {}
  for (const b of (await r.json()).results.bindings) ((saida[b.gn.value] ??= {})[b.c.value.split('/').pop()] ??= {})[b.i.value] = b.l.value
  writeFileSync(ROTULOS, JSON.stringify(saida, null, 1) + '\n')
}
const rotulos = JSON.parse(readFileSync(ROTULOS, 'utf8'))
const faltam = []
const saida = cidades.map(({ gn, onu, ...c }) => {
  // Mais de um item com o mesmo código: vale o que tem nome em mais idiomas.
  const r = Object.values(rotulos[gn] ?? {}).sort((a, b) => Object.keys(b).length - Object.keys(a).length)[0]
  if (!r?.en) { faltam.push(`${onu} (${gn})`); return { id: gn, ...c, nomes: {} } }
  if (DIRETO[gn] && !nomesDe(onu).includes(simples(r.en))) throw Error(`${onu} veio como ${r.en}`)
  // Capital com o mesmo nome da ONU: vale o nome que o resto do jogo usa. País de três capitais (África do Sul) fica de fora: a ordem muda de um idioma para outro.
  const [oficial] = nomesDe(onu)
  const lista = CAPITAIS[c.pais]
  const capital = lista?.en.length === 1 && simples(lista.en[0]) === oficial ? lista : undefined
  const emPt = PAISES.find((p) => p.alpha2 === c.pais)?.capitais[0]?.nomePt
  const doIdioma = (i) => {
    if (capital && i === 'pt') return emPt
    if (capital?.[i]) return capital[i][0]
    return i === 'pt' ? (r['pt-br'] ?? r.pt) : i === 'fil' ? (r.fil ?? r.tl) : r[i]
  }
  // "Hong Kong ." e "Santiago, Tsile": sem o ponto solto nem o país; "Lungsod ng Lima" é só "cidade de Lima".
  const limpo = (n) => n?.replace(/ \.$|, .*$/, '').replace(`Lungsod ng ${r.en}`, r.en)
  const nomes = Object.fromEntries(IDIOMAS.map((i) => [i, limpo(doIdioma(i))]).filter(([, n]) => n))
  if (!nomes.en) nomes.en = r.en
  for (const i of IDIOMAS) if (i !== 'en' && nomes[i] === nomes.en) delete nomes[i]
  return { id: gn, ...c, nomes }
})
if (faltam.length) throw Error(`sem nome no Wikidata: ${faltam.join(', ')}`)
for (const i of IDIOMAS) {
  const nomes = saida.map((c) => c.nomes[i] ?? c.nomes.en)
  if (new Set(nomes).size !== nomes.length) throw Error(`nome repetido em ${i}`)
}
writeFileSync('src/data/maioresCidades.json', `[\n${saida.map((c) => JSON.stringify(c)).join(',\n')}\n]\n`)
console.log(saida.map((c, i) => `${i + 1} ${onu[i][coluna.City_Name]} = ${c.nomes.pt ?? c.nomes.en}`).join(' | '))
