// Dados para os quizzes 225 (forma de governo), 226 (ano de criação), 227 a 230 (organizações) e 231 (sem saída para o mar).
// Fontes: Wikidata (CC0) para governo (P122), ano de criação (P571), e membros (P463: UE Q458, OPEP Q7795, Mercosul Q4264);
// e src/data/fontes/countries.json (mledoze/restcountries, ODbL) para `landlocked`.
// Consultas feitas em 2026-12-14. Lê os JSON brutos de data/fontes/wikidata-consultas/_w_*.json; os membros vêm de baixar-organizacoes.mjs (2026-12-22). Gera src/data/quizPaises.json.
import { readFileSync, writeFileSync } from 'node:fs'
const ler = (f) => JSON.parse(readFileSync(`data/fontes/wikidata-consultas/${f}`, 'utf8')).results.bindings
const alvo = new Set(JSON.parse(readFileSync('src/data/fontes/countries.json', 'utf8')).map((p) => p.cca2))
const pais = {}
const ent = (iso) => (pais[iso] ??= { cca2: iso, governo: [], inicio: null, orgs: [], semSaida: false })
const rotulos = new Map(ler('_w_govpt.json').filter((b) => b.pt).map((b) => [b.x.value.split('/').pop(), b.pt.value]))
// governo: só valores com rótulo em português (o Wikidata tem valores sem tradução, que ficam de fora)
const govs = ler('_w_governo.json')
for (const b of govs) {
  const rot = rotulos.get(b.x.value.split('/').pop())
  if (rot && alvo.has(b.iso.value)) { const e = ent(b.iso.value); if (!e.governo.includes(rot)) e.governo.push(rot) }
}
for (const b of ler('_w_ind.json')) { const m = b.ind.value.match(/^([-+]?\d+)/); if (m && alvo.has(b.iso.value)) ent(b.iso.value).inicio = Number(m[1]) }
// Só membros atuais: registro com data de saída (Reino Unido na UE, Angola na OPEP) ou descartado pelo Wikidata fica de fora.
// Venezuela está suspensa do Mercosul, mas continua membro, e fica.
for (const m of JSON.parse(readFileSync('data/fontes/wikidata-lote3/organizacoes.json', 'utf8')).registros)
  if (!m.saida && m.classe !== 'DeprecatedRank' && alvo.has(m.iso) && !ent(m.iso).orgs.includes(m.org)) ent(m.iso).orgs.push(m.org)
for (const p of JSON.parse(readFileSync('src/data/fontes/countries.json', 'utf8'))) if (pais[p.cca2]) pais[p.cca2].semSaida = p.landlocked === true
const saida = Object.values(pais).filter((p) => p.governo.length || p.inicio || p.orgs.length || p.semSaida !== undefined)
writeFileSync('src/data/quizPaises.json', JSON.stringify(saida) + '\n')
console.log('paises:', saida.length, 'com governo:', saida.filter((p) => p.governo.length).length, 'com ano:', saida.filter((p) => p.inicio).length, 'orgs UE/OPEP/Mercosul:', ['ue', 'opep', 'mercosul'].map((o) => saida.filter((p) => p.orgs.includes(o)).length).join('/'), 'sem saída:', saida.filter((p) => p.semSaida).length)
