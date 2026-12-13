// Gera src/data/estadosAmerica.json: estados/províncias (Natural Earth 10m admin-1, domínio público) dos países da
// América do Sul, Central e do Norte, sem o Caribe e sem os EUA (que têm o modo próprio).
// Cidades: GeoNames cities500 (CC BY 4.0, ver DATA_SOURCES.md). Cada cidade vai ao estado que a contém
// (ponto dentro do polígono); ficam as 50 mais populosas de cada estado. Estados sem nenhuma cidade na fonte continuam
// na lista (cidades vazias), para o quiz dos estados do país ter todos.
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import { geoContains } from 'd3-geo'

const SRC = 'src/data/source'
const estados = JSON.parse(readFileSync(`${SRC}/ne_10m_admin_1_states_provinces.geojson`, 'utf8')).features
const cidades = readFileSync(`${SRC}/geonames-cities500.txt`, 'utf8')
  .trim()
  .split('\n')
  .map((l) => l.split('\t'))
  .map((c) => ({ nome: c[1], lat: Number(c[4]), lon: Number(c[5]), pais: c[8], pop: Number(c[14]) }))
  .filter((c) => c.nome && c.pop > 0)
const mundo = JSON.parse(readFileSync('src/data/world.json', 'utf8'))
const [cab, ...linhas] = readFileSync(`${SRC}/m49-iso.csv`, 'utf8').trim().split('\n')
const campos = cab.split(',')
const linhaCsv = (l) => {
  const v = l.match(/("[^"]*"|[^,]*)/g).filter((_, i) => i % 2 === 0).map((s) => s.replace(/"/g, ''))
  return Object.fromEntries(campos.map((c, i) => [c, v[i]]))
}
const caribe = new Set(linhas.map(linhaCsv).filter((o) => o['intermediate-region'] === 'Caribbean').map((o) => o['alpha-2']))

const paises = mundo.find((c) => c.continente === 'Américas').subregioes.flatMap((s) => s.paises).filter((p) => !caribe.has(p.alpha2) && p.alpha2 !== 'US')
const arredondar = (g) => JSON.parse(JSON.stringify(g, (k, v) => (typeof v === 'number' ? Math.round(v * 10000) / 10000 : v)))

// Ajustes da fonte: "de Antofagasta" perde a preposição; tradução que só corta o nome local ("Federal") ou que troca
// o nome ("Santo André" para San Andrés y Providencia) fica com o nome local.
const NAO_TRADUZIR = new Set(['San Andrés y Providencia'])
function traduzido(t, local) {
  const n = (t || local).replace(/^(de|da|do) /, '')
  return NAO_TRADUZIR.has(local) || local.endsWith(` ${n}`) ? local : n
}

const saida = { paises: {} }
const nomes = new Map()
for (const p of paises) {
  const dos = estados.filter((f) => f.properties.iso_a2 === p.alpha2 && f.properties.name)
  const doPais = cidades.filter((c) => c.pais === p.alpha2).sort((a, b) => b.pop - a.pop)
  const lista = []
  for (const e of dos) {
    const cs = doPais
      .filter((c) => geoContains(e, [c.lon, c.lat]))
      // Nome repetido no estado: fica a maior (o nome é o id da cidade no quiz e na revisão).
      .filter((c, i, a) => a.findIndex((x) => x.nome === c.nome) === i)
      .slice(0, 50)
      .map((c) => ({ nome: c.nome, lat: c.lat, lon: c.lon, pop: c.pop }))
    const pr = e.properties
    nomes.set(pr.adm1_code, { pt: traduzido(pr.name_pt, pr.name), es: traduzido(pr.name_es, pr.name), en: traduzido(pr.name_en, pr.name) })
    lista.push({ id: pr.adm1_code, nome: pr.name, cidades: cs, geo: arredondar({ type: 'Feature', geometry: e.geometry, properties: {} }) })
  }
  // Tradução que repetiria o nome de outro estado do país (ex.: Cidade e Província de Buenos Aires): fica o nome local.
  for (const idioma of ['pt', 'es', 'en']) {
    const vezes = new Map()
    for (const e of lista) vezes.set(nomes.get(e.id)[idioma], (vezes.get(nomes.get(e.id)[idioma]) ?? 0) + 1)
    for (const e of lista) if (vezes.get(nomes.get(e.id)[idioma]) > 1) nomes.get(e.id)[idioma] = e.nome
  }
  saida.paises[p.alpha2] = { nome: p.nome, estados: lista.sort((a, b) => a.nome.localeCompare(b.nome)) }
}
// Um arquivo por país: o app só carrega o país aberto.
mkdirSync('src/data/estadosAmerica', { recursive: true })
for (const [alpha2, p] of Object.entries(saida.paises)) writeFileSync(`src/data/estadosAmerica/${alpha2}.json`, JSON.stringify({ estados: p.estados }) + '\n')
writeFileSync('src/data/estadosAmericaPaises.json', JSON.stringify(Object.fromEntries(Object.entries(saida.paises).map(([a, p]) => [a, p.nome]))) + '\n')
const todos = Object.values(saida.paises).flatMap((p) => p.estados)
// Só os nomes (pt, es, en), em arquivo pequeno: a revisão do dia não precisa carregar o grande.
writeFileSync('src/data/estadosAmericaNomes.json', JSON.stringify(Object.fromEntries(todos.map((e) => [e.id, nomes.get(e.id)]))) + '\n')
const abaixo = todos.filter((e) => e.cidades.length < 50)
console.log('estados:', todos.length, '| com 50 cidades:', todos.length - abaixo.length, '| abaixo de 50:', abaixo.length)
console.log(abaixo.map((e) => `${e.nome} ${e.cidades.length}`).join(', '))
