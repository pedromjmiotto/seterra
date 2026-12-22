// Gera src/data/nomesLinguas.json e src/data/nomesMoedas.json: nomes dos idiomas e das moedas dos países nos idiomas do app.
// Fontes: Unicode CLDR do Node (Unicode License v3) e, no que falta, rótulos da Wikidata (CC0), salvos em data/fontes/wikidata-nomes-linguas.json; para consultar de novo, apague o arquivo.
import { existsSync, readFileSync, writeFileSync } from 'node:fs'
import { nomeWikidata } from './nome-wikidata.mjs'

const FONTE = 'data/fontes/wikidata-nomes-linguas.json'
const IDIOMAS = ['pt', 'en', 'es', 'fr', 'de', 'it', 'nl', 'pl', 'ro', 'cs', 'sv', 'hu', 'id', 'sw', 'ha', 'yo', 'az', 'uz', 'fil']
// Código do countries.json -> item da Wikidata. bjz (crioulo de Belize), hgm (khoekhoe) e zdj (comoriano) são códigos de outra língua
// ou de um dialeto: o item foi achado pelo nome. O aramaico (arc) fica de fora: o código é o do aramaico imperial, antigo.
const ITENS = {
  smi: 'Q56463', kon: 'Q33702', pov: 'Q33339', ber: 'Q25448', mey: 'Q56231', zdj: 'Q33077', hgm: 'Q13301', kwn: 'Q36334', crs: 'Q34015', bwg: 'Q8826802',
  kck: 'Q33672', khi: 'Q33614', ndc: 'Q13311', toi: 'Q34101', zib: 'Q8072097', bjz: 'Q1363055', jam: 'Q35939', hif: 'Q46728', nzs: 'Q36239', hmo: 'Q33617',
}
if (!existsSync(FONTE)) {
  const r = await fetch(`https://www.wikidata.org/w/api.php?action=wbgetentities&format=json&props=labels&languages=${['mul', ...IDIOMAS].join('|')}&ids=${Object.values(ITENS).join('|')}`, { headers: { 'User-Agent': 'quiz-build-script/1.0 (offline data generation)' } })
  const { entities } = await r.json()
  const nomes = Object.fromEntries(Object.entries(ITENS).map(([c, q]) => [c, { item: q, nomes: Object.fromEntries(Object.values(entities[q].labels).map((l) => [l.language, l.value])) }]))
  writeFileSync(FONTE, JSON.stringify({ consultadoEm: new Date().toISOString().slice(0, 10), linguas: nomes }, null, 1) + '\n')
}
const { linguas } = JSON.parse(readFileSync(FONTE, 'utf8'))
// Mesmo padrão do CLDR: minúscula nestes idiomas e sem "língua" na frente ("Língua ndau" -> "ndau"), menos no feminino ("língua comoriana").
const MINUSCULA = ['pt', 'es', 'fr', 'it', 'pl', 'ro', 'cs', 'sv', 'hu']
const limpo = (n, l) => {
  const curto = n.replace(/^(?:língua|idioma|lingua|język|limba|bahasa) (?!comoriana)(\S+)$/i, '$1').replace('de Sinais', 'de sinais')
  return MINUSCULA.includes(l) && !/^\S\S*[A-Z]/.test(curto) ? curto[0].toLowerCase() + curto.slice(1) : curto
}
// O Chrome traz menos nomes que o Node: falta "herero", az e uz não têm nome de idioma nenhum, e ha e yo caem no português.
const cldr = Object.fromEntries(IDIOMAS.map((l) => [l, new Intl.DisplayNames([l], { type: 'language', fallback: 'none' })]))
const codigos = [...new Set(Object.values(JSON.parse(readFileSync('src/data/fichasPaises.json', 'utf8'))).flatMap((f) => f.idiomas.map(([c]) => c)))].sort()
const saida = {}
for (const c of codigos) {
  const nomes = {}
  for (const l of IDIOMAS) {
    const wd = nomeWikidata(linguas[c]?.nomes, l)
    const nome = cldr[l].of(c) ?? (wd && limpo(wd, l))
    if (nome) nomes[l] = nome
  }
  saida[c] = nomes
}
writeFileSync('src/data/nomesLinguas.json', JSON.stringify(saida) + '\n')
console.log(codigos.length, 'idiomas; sem nome em algum:', codigos.map((c) => [c, IDIOMAS.filter((l) => !saida[c][l])]).filter(([, f]) => f.length).map(([c, f]) => `${c} (${f.join(' ')})`).join(', '))

const moedas = [...new Set(JSON.parse(readFileSync('src/data/fontes/countries.json', 'utf8')).flatMap((p) => Object.keys(p.currencies ?? {})))].sort()
const cldrMoeda = Object.fromEntries(IDIOMAS.map((l) => [l, new Intl.DisplayNames([l], { type: 'currency', fallback: 'none' })]))
const nomesMoedas = Object.fromEntries(moedas.map((c) => [c, Object.fromEntries(IDIOMAS.flatMap((l) => (cldrMoeda[l].of(c) ? [[l, cldrMoeda[l].of(c)]] : [])))]))
writeFileSync('src/data/nomesMoedas.json', JSON.stringify(nomesMoedas) + '\n')
console.log(moedas.length, 'moedas; sem nome em algum:', moedas.filter((c) => Object.keys(nomesMoedas[c]).length < IDIOMAS.length).map((c) => `${c} (${IDIOMAS.filter((l) => !nomesMoedas[c][l]).join(' ')})`).join(', '))
