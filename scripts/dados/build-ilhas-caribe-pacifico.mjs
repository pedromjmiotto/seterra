// Ilhas conhecidas do Caribe e do Pacífico: contorno da Natural Earth 10m (domínio público) e nomes da Wikidata (CC0).
// Gera src/data/ilhasCaribe.json e src/data/ilhasPacifico.json. As consultas ficam em data/fontes/wikidata-ilhas-*.json:
// ilhas (P31/P279* Q23442) de cada região, mais as que a Wikidata cadastra como território (Porto Rico, Martinica, Bonaire, Anguilla) ou atol (Bora Bora).
// Vira pergunta a que tem artigo em 45 ou mais Wikipédias; as outras ficam só no mapa (raro), para as vizinhas não sumirem do fundo.
import { readFileSync, writeFileSync } from 'node:fs'
import { geoArea, geoContains } from 'd3-geo'
import { nomeWikidata } from './nome-wikidata.mjs'

const ler = (f) => JSON.parse(readFileSync(`data/fontes/${f}.geojson`, 'utf8')).features.map((f) => f.geometry)
// Costa fechada = ilha. No sentido errado, o d3 entende o mundo menos a ilha.
const costas = ler('ne_10m_coastline').map((g) => g.coordinates).filter((c) => String(c[0]) === String(c.at(-1)))
  .map((c) => { const g = { type: 'Polygon', coordinates: [c] }; return geoArea(g) < 2 * Math.PI ? g : { type: 'Polygon', coordinates: [[...c].reverse()] } })
// A costa das ilhas cortadas pela linha de 180° (Vanua Levu) não fecha: ali vale o polígono do país.
const paises = ler('ne_10m_admin_0_countries').flatMap((g) => (g.type === 'Polygon' ? [g.coordinates] : g.coordinates).map((coordinates) => ({ type: 'Polygon', coordinates })))
const distancia = (g, [lon, lat]) => Math.min(...g.coordinates[0].map(([a, b]) => Math.hypot(a - lon, b - lat)))
function contorno(ponto) {
  const forma = costas.find((g) => geoContains(g, ponto)) ?? paises.find((g) => geoContains(g, ponto))
  if (forma) return forma
  // Num atol, a coordenada cai na lagoa: valem os pedaços de costa em volta, até 0,16° (~18 km).
  const perto = costas.filter((g) => distancia(g, ponto) < 0.16)
  return perto.length ? { type: 'MultiPolygon', coordinates: perto.map((g) => g.coordinates) } : null
}

// Nome da fonte trocado pelo que o jogo já usa ("Trinidad e Tobago", Tarawa) ou sem o acento que falta ("Ilha Havai").
const NOME_PT = { Trindade: 'Trinidad', Taraua: 'Tarawa', 'Ilha Havai': 'Ilha do Havaí' }
// "Andros, Bahamas" vira "Andros", e "île Margarita" vira "Île Margarita".
const limpo = (n) => n?.replace(/ \(.*\)$|, .*$/, '').replace(/^\p{Ll}/u, (c) => c.toUpperCase())

function gera(regiao, prefixo, FORA, SO_NO_MAPA, PERGUNTA) {
  const saida = JSON.parse(readFileSync(`data/fontes/wikidata-ilhas-${regiao.toLowerCase()}.json`, 'utf8')).ilhas.filter((x) => !FORA.includes(x.rotulos.en)).flatMap((x) => {
    const n = (l) => limpo(nomeWikidata(x.rotulos, l))
    const en = n('en')
    const raro = SO_NO_MAPA.includes(en) || (x.wikipedias < 45 && !PERGUNTA.includes(en))
    const forma = contorno(x.ponto)
    if (!forma && raro) return []
    if (!forma) throw new Error('Sem contorno: ' + en)
    const pt = limpo(x.rotulos['pt-br']) ?? n('pt') ?? en
    // Sem nome no idioma, o app usa o inglês; por isso só entra o que difere dele. O indonésio fica em nomeId: id é o código do lugar.
    const outros = ['fr', 'de', 'it', 'nl', 'pl', 'ro', 'cs', 'sv', 'hu', 'id', 'sw', 'ha', 'yo', 'az', 'uz', 'fil'].map((l) => [l === 'id' ? 'nomeId' : l, n(l)])
    return [{
      id: `${prefixo}-${x.id}`, pt: NOME_PT[pt] ?? pt, en, es: n('es') ?? en, ...Object.fromEntries(outros.filter(([, v]) => v && v !== en)), ...(raro && { raro: true }),
      geometry: JSON.parse(JSON.stringify(forma), (k, v) => (typeof v === 'number' ? +v.toFixed(3) : v)),
    }]
  })
  writeFileSync(`src/data/ilhas${regiao}.json`, JSON.stringify(saida) + '\n')
  const lista = (r) => saida.filter((x) => !!x.raro === r).map((x) => x.pt).join(', ')
  console.log(`${regiao}: ${lista(false)}\n  só no mapa: ${lista(true)}`)
}

// Fora: países formados por várias ilhas (vale a ilha principal, que tem item próprio), recifes, ruínas e ilhas desabitadas pouco conhecidas.
gera('Caribe', 'caribe',
  ['Haiti', 'Dominican Republic', 'The Bahamas', 'Antigua and Barbuda', 'Trinidad and Tobago', 'Saint Kitts and Nevis', 'Saint Vincent and the Grenadines', 'Sint Maarten', 'Navassa Island', 'Redonda'],
  ['Guadeloupe'], ['Andros', 'Grand Bahama'])
gera('Pacifico', 'pac',
  ['Papua New Guinea', 'Fiji', 'Vanuatu', 'Palau', 'Tuvalu', 'Kiribati', 'Solomon Islands', 'Marshall Islands', 'Federated States of Micronesia', 'Samoa', 'Tonga', 'Cook Islands', 'Great Barrier Reef', 'Nan Madol', 'Kingman Reef', 'East Rennell', 'Chuuk Lagoon',
    'Baker Island', 'Howland Island', 'Jarvis Island', 'Johnston Atoll', 'Palmyra Atoll', 'Clipperton Island', 'Henderson Island'],
  ["K'gari", 'Kahoolawe'], ['Pitcairn Island'])
