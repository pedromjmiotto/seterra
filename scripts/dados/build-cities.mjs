// Gera src/data/cities/<estado>.json: as 50 maiores cidades de cada estado (50 estados, sem DC e PR).
// Entradas: data/fontes/censo/2024_Gaz_place_national.txt (Census Gazetteer, coordenadas) e data/fontes/censo/sub-est2024.csv
// (Census, estimativas de população 1º/07/2024). Cidade = município incorporado; CDP fica de fora.
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs'

const ANO = 2024
const RAW = 'data/fontes/censo'
const SAIDA = 'src/data/cities'
const TOP = 50
// Códigos LSAD do Census que contam como município incorporado. Os de 'especial' são listados para conferência.
const LSAD_INCLUIDOS = new Set(['21', '25', '43', '47', '53', '37', '00', 'UG', 'CG', 'UC', 'MG', 'CN'])
const ESPECIAL = { '53': 'cidade e município (borough consolidado)', '37': 'municipalidade consolidada', '00': 'parte de governo consolidado (balance)', UG: 'governo unificado', CG: 'governo consolidado', UC: 'condado urbano consolidado', MG: 'governo metropolitano', CN: 'corporação municipal' }
const EXCLUIDOS_FIPS_ESTADO = new Set(['11', '72']) // DC e Porto Rico

// Nome de uso no lugar do nome do censo: "Nashville-Davidson metropolitan government (balance)" vira "Nashville",
// "Weymouth Town" (Massachusetts) vira "Weymouth". Conferidos com o GeoNames, menos North Attleborough, que lá tem outra grafia.
const nomeDeUso = (nome, fips) => {
  if (nome === 'Boise City') return 'Boise'
  if (fips === '25') return nome.replace(/ Town$/, '')
  if (!/ \(balance\)$| County$/.test(nome)) return nome
  return nome.replace(/ \(balance\)$/, '').replace(/ city$/, '').replace(/[-/].*/, '')
}
// Mesma regra de build-estados-america.mjs: a menos de 500 m, os dois pontos não se separam no clique.
const colada = (a, b) => Math.hypot((a.lat - b.lat) * 111.2, (a.lon - b.lon) * 111.2 * Math.cos((a.lat * Math.PI) / 180)) < 0.5
const linhas = (arq) => readFileSync(arq, 'utf8').trim().split('\n').map((l) => l.split(','))
const sub = linhas(`${RAW}/sub-est2024.csv`).slice(1)
const populacao = new Map()
const estados = new Map()
for (const r of sub) {
  if (r[0] === '040' && !EXCLUIDOS_FIPS_ESTADO.has(r[1])) estados.set(r[1], r[9])
  if (r[0] === '162' && r[3] !== '00000') populacao.set(r[1] + r[3], +r[15])
}
if (estados.size !== 50) throw new Error(`esperava 50 estados, achei ${estados.size}`)

const gaz = readFileSync(`${RAW}/2024_Gaz_place_national.txt`, 'utf8').trim().split('\n').slice(1).map((l) => l.split('\t').map((s) => s.trim()))
const porEstado = new Map([...estados.keys()].map((f) => [f, []]))
const semPop = []
for (const [, geoid, , nomeGaz, lsad, , , , , , lat, lon] of gaz) {
  if (!LSAD_INCLUIDOS.has(lsad)) continue
  const fips = geoid.slice(0, 2)
  if (!porEstado.has(fips)) continue
  const pop = populacao.get(geoid)
  if (pop === undefined) { semPop.push(nomeGaz); continue }
  const nome = nomeGaz.replace(/ (city and borough|city|town|village|borough|municipality|metro township|corporation|consolidated government|unified government|urban county|metropolitan government)$/, '')
  porEstado.get(fips).push({ nome: nomeDeUso(nome, fips), lsad, pop, lat: +lat, lon: +lon, nomeGaz })
}

mkdirSync(SAIDA, { recursive: true })
const slug = (s) => s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '')
const conferir = []
for (const [fips, lista] of porEstado) {
  const ordenadas = lista.sort((a, b) => b.pop - a.pop || a.nome.localeCompare(b.nome)).slice(0, TOP)
  const cidades = ordenadas.map((c, i) => {
    const cidade = { posicao: i + 1, nome: c.nome, populacao: c.pop, lat: c.lat, lon: c.lon, ano: ANO }
    if (ESPECIAL[c.lsad]) { cidade.especial = ESPECIAL[c.lsad]; conferir.push(`${estados.get(fips)}: ${c.nomeGaz} (${ESPECIAL[c.lsad]}, pop ${c.pop})`) }
    return cidade
  })
  const nomeEstado = estados.get(fips)
  writeFileSync(`${SAIDA}/${slug(nomeEstado)}.json`, JSON.stringify({ estado: nomeEstado, fips, fonte: { gazetteer: `Census Gazetteer ${ANO} (lugares)`, populacao: `Census Bureau, estimativas de população ${ANO} (sub-est${ANO})`, ano: ANO, licenca: 'domínio público (EUA)' }, cidades }, null, 2) + '\n')
}
// Estado sem município incorporado (Havaí): localidades do GeoNames (CC BY 4.0), sem bairros nem agrupamentos.
for (const [fips, lista] of porEstado) {
  if (lista.length > 0) continue
  const sigla = { 15: 'HI' }[fips]
  if (!sigla) throw new Error(`estado ${fips} sem cidades`)
  const vistos = new Set()
  const cidades = readFileSync('data/fontes/geonames-cities500.txt', 'utf8').split('\n').map((l) => l.split('\t'))
    .filter((c) => c[8] === 'US' && c[10] === sigla && ['PPL', 'PPLA', 'PPLA2'].includes(c[7]) && !/[/]| - |Base|Barracks|Wheeler/.test(c[2]))
    .map((c) => ({ nome: c[2].replace(/['`]/g, ''), populacao: +c[14], lat: +c[4], lon: +c[5] }))
    .sort((a, b) => b.populacao - a.populacao || a.nome.localeCompare(b.nome))
    .filter((c) => !vistos.has(c.nome) && vistos.add(c.nome))
    .slice(0, TOP)
    .map((c, i) => ({ posicao: i + 1, ...c, ano: ANO }))
  const nomeEstado = estados.get(fips)
  writeFileSync(`${SAIDA}/${slug(nomeEstado)}.json`, JSON.stringify({ estado: nomeEstado, fips, fonte: { gazetteer: 'GeoNames cities500', populacao: 'GeoNames', ano: ANO, licenca: 'CC BY 4.0' }, cidades }, null, 2) + '\n')
}

// Estados com menos de 50 municípios: completa com localidades do GeoNames (scripts/dados/build-cidades-extra.mjs).
const extras = readFileSync('data/fontes/geonames-extra.txt', 'utf8').trim().split('\n').map((l) => l.split('\t'))
for (const [fips] of porEstado) {
  const arq = `${SAIDA}/${slug(estados.get(fips))}.json`
  const dado = JSON.parse(readFileSync(arq, 'utf8'))
  for (const [id, nome, lat, lon, pop] of extras) {
    if (id !== fips || dado.cidades.length >= TOP || dado.cidades.some((c) => c.nome === nome || colada(c, { lat: +lat, lon: +lon }))) continue
    dado.cidades.push({ posicao: dado.cidades.length + 1, nome, populacao: +pop, lat: +lat, lon: +lon, ano: ANO })
  }
  writeFileSync(arq, JSON.stringify(dado, null, 2) + '\n')
}

console.log('Cidades especiais para conferir:')
for (const l of conferir) console.log('  ' + l)
console.log(`Lugares sem estimativa (excluídos): ${semPop.length}`)
