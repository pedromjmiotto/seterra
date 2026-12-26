// Gera src/data/estadosAmerica.json: estados/províncias (Natural Earth 10m admin-1, domínio público) dos países da
// Todos os continentes (sem os EUA, que têm o modo próprio). Os arquivos mantêm "America" no nome.
// Na Europa ficam só as unidades no continente e ilhas próximas; países com muitas unidades são agrupados por região.
// Cidades: GeoNames cities500 (CC BY 4.0, ver DATA_SOURCES.md). Cada cidade vai ao estado que a contém
// (ponto dentro do polígono); ficam as 50 mais populosas de cada estado. Estados sem nenhuma cidade na fonte continuam
// na lista (cidades vazias), para o quiz dos estados do país ter todos.
import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import { geoBounds, geoCentroid, geoContains } from 'd3-geo'
import { topology } from 'topojson-server'
import { merge } from 'topojson-client'
import { costurarNaLinhaDeData } from './linhaDeData.mjs'

const SRC = 'data/fontes'
// Só dá para digitar nome em alfabeto latino; a coluna ascii do GeoNames cobre os demais.
const latino = (s) => !/[^\p{Script=Latin}\p{Script=Common}\p{Script=Inherited}]/u.test(s)
const chaveNome = (s) => s.normalize('NFD').replace(/\p{M}/gu, '').toLowerCase().replace(/\bsaint\b/g, 'st').replace(/\bfort\b/g, 'ft').replace(/[^\p{L}\p{N}]/gu, '')
// Registro que não é nome de cidade: "Sangau ?E?", "El # Emboque", "17".
// Também o que o próprio nome diz que não é cidade: "Museum", "Solti Hotel", "Maqin County", "Bandundu Province".
const NAO_CIDADE = /\b(Museum|Resort|Hotel|School|Housing Estate|Business District|Industrial (Park|Area)|Hospital Militar|Municipality|Governorate|Arrondissement|metropolitan area|station de ski|Kleingartenverein|SOS Children's Village|youth village|stație de cale ferată)\b|\b(County|Province|Parish|Department|Prison)$|^(Commune|District of) |\bpopulated ?\d|^Centro de detención|^Batallón|^Organización (Territorial|Comunitaria)|^Setor .*Ind[uú]stria|^Công ty |cell tower|\bpart of$|\btemp LL$|^(village|(district|turbaza)\b.*)$/iu
// Só uma sigla no lugar do nome ("MTF", "LH-07") ou localidade búlgara ("m. Blazna"; "M. Utói", de Moçambique, fica).
const SO_SIGLA = /^(\p{Lu}{2,4}(-\d+)?|m\. .*)$/u
// Parte de uma cidade: "Budapest XI. kerület", "Seen (Kreis 3)", "Turksib District". Yaren, em Nauru, é o único lugar do distrito dele.
const DISTRITO = /\bkerület$|\(Kreis \d+\)$|(?<!^Yaren) district$/iu
const lixo = (s) => NAO_CIDADE.test(s) || SO_SIGLA.test(s) || /[?#*;]/.test(s) || !/\p{L}/u.test(s) || s.split('(').length !== s.split(')').length
// Resto que a fonte deixa no nome: "Mansura, Syria", "Dubočak [historical]", "Florida ( Pomacochas)" e "AL AMERYA". Siglas ficam.
const SIGLAS = /^(FELDA|FELCRA|COOPA|DAMAC|EFCSA|LPRS|GIKO|[IVXL]+)$/
const arrumar = (s) => {
  const n = s.replace(/ *\[.*?\]/g, '').replace(/,.*/, '').replace(/\( /g, '(').replace(/ \((village|moshav)\)$/, '').replace(/^(gorod|thị xã|Inspección de Policía) /, '').replace(/(?<! youth) (city|village)$/, '').trim()
    // Nome começa com maiúscula; "eMbalenhle", da África do Sul, é assim mesmo.
    .replace(/^(?!m\. )\p{Ll}(?!\p{Lu})/u, (l) => l.toUpperCase())
  const palavras = n.split(/([^\p{L}\p{M}]+)/u)
  if (!palavras.some((p) => /^\p{Lu}{4,}$/u.test(p) && !SIGLAS.test(p))) return n
  return palavras.map((p) => (/^\p{Lu}{2,}$/u.test(p) && !SIGLAS.test(p) ? p[0] + p.slice(1).toLowerCase() : p)).join('')
}
// Dois pontos a menos de 500 m não se separam no clique: fica a cidade maior (as listas vêm da maior para a menor).
const colada = (a, b) => Math.hypot((a.lat - b.lat) * 111.2, (a.lon - b.lon) * 111.2 * Math.cos((a.lat * Math.PI) / 180)) < 0.5
const estados = JSON.parse(readFileSync(`${SRC}/ne_10m_admin_1_states_provinces.geojson`, 'utf8')).features
// A fonte põe a Crimeia e Sevastopol na Rússia; no app ficam na Ucrânia, com a nota de disputa.
for (const e of estados) if (['RUS-283', 'RUS-5482'].includes(e.properties.adm1_code)) e.properties.iso_a2 = 'UA'
const cidades = readFileSync(`${SRC}/geonames-cities500.txt`, 'utf8')
  .trim()
  .split('\n')
  .map((l) => l.split('\t'))
  .map((c) => ({ nome: arrumar(latino(c[1]) ? c[1] : c[2]), alt: arrumar(c[2]), lat: Number(c[4]), lon: Number(c[5]), pais: c[8], pop: Number(c[14]), bairro: c[7] === 'PPLX' || DISTRITO.test(c[1]) || /^(Paris|Lyon|Marseille) \d\d/.test(c[1]) }))
  .filter((c) => c.nome && c.pop > 0 && !lixo(c.nome))
const mundo = JSON.parse(readFileSync('src/data/world.json', 'utf8'))
const america = mundo.find((c) => c.continente === 'Américas').subregioes.flatMap((s) => s.paises).filter((p) => p.alpha2 !== 'US')
const europa = mundo.find((c) => c.continente === 'Europa').subregioes.flatMap((s) => s.paises)
const EUROPA = new Set(europa.map((p) => p.alpha2))
const outros = mundo.filter((c) => ['Ásia', 'África', 'Oceania'].includes(c.continente)).flatMap((c) => c.subregioes.flatMap((s) => s.paises))
const paises = [...america, ...europa, ...outros]
const AMERICA = new Set(america.map((p) => p.alpha2))
// Cidades que completam as 50 (scripts/dados/build-cidades-extra.mjs).
const extras = new Map()
for (const arq of ['geonames-extra.txt', 'osm-extra.txt', 'wikidata-extra.txt'].filter((a) => existsSync(`${SRC}/${a}`)))
  for (const l of readFileSync(`${SRC}/${arq}`, 'utf8').trim().split(/\r?\n/)) {
    const [id, bruto, lat, lon, pop] = l.split('\t')
    const nome = arrumar(bruto)
    if (latino(nome) && !lixo(nome) && !DISTRITO.test(nome)) extras.set(id, [...(extras.get(id) ?? []), { nome, lat: Number(lat), lon: Number(lon), pop: Number(pop), ...(arq === 'osm-extra.txt' && { o: 1 }) }])
  }
// Campo 'region' do Natural Earth vira a unidade do quiz (senão seriam de dezenas a centenas de municípios).
const POR_REGIAO = new Set(['FR', 'IT', 'ES', 'GB', 'IE', 'SI', 'LV', 'MT', 'MK', 'XK', 'PH', 'TH', 'AZ', 'UG'])
const naEuropa = (f) => {
  const [lon, lat] = geoCentroid(f)
  return lat > 27 && lat < 82 && lon > -32
}
function agrupar(features, porRegiao) {
  const grupos = new Map()
  for (const f of features) {
    const chave = (porRegiao && f.properties.region) || f.properties.name
    grupos.set(chave, [...(grupos.get(chave) ?? []), f])
  }
  return [...grupos].map(([nome, fs]) => {
    // Sem agrupamento por região, só junta nomes repetidos; a unidade única mantém id e traduções.
    if (!porRegiao && fs.length === 1) return fs[0]
    const topo = topology({ a: { type: 'FeatureCollection', features: fs } })
    return { type: 'Feature', geometry: merge(topo, topo.objects.a.geometries), properties: { adm1_code: `${fs[0].properties.iso_a2}-R-${nome}`, name: nome } }
  })
}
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
  let dos = estados.filter((f) => f.properties.iso_a2 === p.alpha2 && f.properties.name)
  if (EUROPA.has(p.alpha2)) dos = dos.filter(naEuropa)
  if (!AMERICA.has(p.alpha2)) dos = agrupar(dos, POR_REGIAO.has(p.alpha2))
  const doPais = cidades.filter((c) => c.pais === p.alpha2).sort((a, b) => b.pop - a.pop)
  const lista = []
  for (const e of dos) {
    const [[, sul], [, norte]] = geoBounds(e)
    const dentro = doPais.filter((c) => c.lat >= sul && c.lat <= norte && geoContains(e, [c.lon, c.lat]))
    // Bairro não é cidade ("Zürich (Kreis 11)", "Paris 15 Vaugirard"). Só fica onde o estado é quase uma cidade só, como Berlim.
    const semBairros = dentro.filter((c) => !c.bairro)
    const cs = (semBairros.length >= 10 ? semBairros : dentro)
      // Nome repetido no estado, mesmo com grafia diferente: fica a maior (o nome é o id da cidade no quiz e na revisão).
      .filter((c, i, a) => c.nome && a.findIndex((x) => chaveNome(x.nome) === chaveNome(c.nome)) === i)
      .reduce((a, c) => (a.length === 50 || a.some((x) => colada(x, c)) ? a : [...a, c]), [])
      // 'a': grafia ascii aceita no modo digitar quando difere do nome além do acento.
      .map((c) => ({ nome: c.nome, lat: c.lat, lon: c.lon, pop: c.pop, ...(c.alt && chaveNome(c.alt) !== chaveNome(c.nome) && { a: c.alt }) }))
    for (const c of [...(extras.get(e.properties.adm1_code) ?? [])].sort((a, b) => b.pop - a.pop)) if (cs.length < 50 && !cs.some((x) => chaveNome(x.nome) === chaveNome(c.nome) || colada(x, c))) cs.push(c)
    cs.sort((a, b) => b.pop - a.pop)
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
  // Com uma unidade só não há quiz de estados, mas há o de cidades se houver o que escolher.
  if (lista.length < 2 && !(lista[0]?.cidades.length >= 2)) continue
  saida.paises[p.alpha2] = { nome: p.nome, estados: lista.sort((a, b) => a.nome.localeCompare(b.nome)) }
}
// Um arquivo por país: o app só carrega o país aberto.
mkdirSync('src/data/estadosAmerica', { recursive: true })
for (const p of Object.values(saida.paises)) costurarNaLinhaDeData(p.estados.map((e) => e.geo.geometry))
for (const [alpha2, p] of Object.entries(saida.paises)) writeFileSync(`src/data/estadosAmerica/${alpha2}.json`, JSON.stringify({ estados: p.estados }) + '\n')
writeFileSync('src/data/estadosAmericaPaises.json', JSON.stringify(Object.fromEntries(Object.entries(saida.paises).map(([a, p]) => [a, p.nome]))) + '\n')
const todos = Object.values(saida.paises).flatMap((p) => p.estados)
// Só os nomes (pt, es, en), em arquivo pequeno: a revisão do dia não precisa carregar o grande.
writeFileSync('src/data/estadosAmericaNomes.json', JSON.stringify(Object.fromEntries(todos.map((e) => [e.id, nomes.get(e.id)]))) + '\n')
const abaixo = todos.filter((e) => e.cidades.length < 50)
console.log('estados:', todos.length, '| com 50 cidades:', todos.length - abaixo.length, '| abaixo de 50:', abaixo.length)
console.log(abaixo.map((e) => `${e.nome} ${e.cidades.length}`).join(', '))
