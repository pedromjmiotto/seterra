// Ilhas conhecidas do Caribe: contorno da linha de costa Natural Earth 10m (domínio público) e nomes da Wikidata (CC0). Gera src/data/ilhasCaribe.json.
// data/fontes/wikidata-ilhas-caribe.json: ilhas (P31/P279* Q23442) da região com artigo em 45 ou mais Wikipédias,
// mais as que a Wikidata cadastra como território (Porto Rico, Martinica, Bonaire, Anguila) e as que o quiz já tinha (Andros, Grande Bahama).
import { readFileSync, writeFileSync } from 'node:fs'
import { geoArea, geoContains } from 'd3-geo'
import { nomeWikidata } from './nome-wikidata.mjs'

// Países formados por várias ilhas (vale a ilha principal, que tem item próprio) e as desabitadas Navassa e Redonda.
const FORA = new Set(['Haiti', 'Dominican Republic', 'The Bahamas', 'Antigua and Barbuda', 'Trinidad and Tobago', 'Saint Kitts and Nevis', 'Saint Vincent and the Grenadines', 'Sint Maarten', 'Navassa Island', 'Redonda'])
// Só no mapa, sem virar pergunta: são territórios, e sem elas faltariam vizinhas no desenho.
const SO_NO_MAPA = new Set(['Saint Thomas', 'Saint Croix', 'Tortola', 'Guadeloupe', 'Basse-Terre Island', 'Grand Cayman'])
const ilhas = JSON.parse(readFileSync('data/fontes/wikidata-ilhas-caribe.json', 'utf8')).ilhas.filter((x) => !FORA.has(x.rotulos.en))
// Costa fechada = ilha. No sentido errado, o d3 entende o mundo menos a ilha.
const costas = JSON.parse(readFileSync('data/fontes/ne_10m_coastline.geojson', 'utf8')).features.map((f) => f.geometry.coordinates)
  .filter((c) => String(c[0]) === String(c.at(-1)) && c[0][0] > -88 && c[0][0] < -58 && c[0][1] > 9 && c[0][1] < 28)
  .map((c) => { const g = { type: 'Polygon', coordinates: [c] }; return geoArea(g) < 2 * Math.PI ? g : { type: 'Polygon', coordinates: [[...c].reverse()] } })

// "Andros, Bahamas" vira "Andros", "île Margarita" vira "Île Margarita", e Trindade segue o nome do país no jogo (Trinidad e Tobago).
const limpo = (n) => n?.replace(/ \(.*\)$|, .*$/, '').replace(/^\p{Ll}/u, (c) => c.toUpperCase()).replace(/^Trindade$/, 'Trinidad')
const saida = ilhas.map((x) => {
  const forma = costas.find((g) => geoContains(g, x.ponto))
  if (!forma) throw new Error('Sem contorno: ' + x.rotulos.en)
  const n = (l) => limpo(nomeWikidata(x.rotulos, l))
  const en = n('en')
  // Sem nome no idioma, o app usa o inglês; por isso só entra o que difere dele. O indonésio fica em nomeId: id é o código do lugar.
  const outros = ['fr', 'de', 'it', 'nl', 'pl', 'ro', 'cs', 'sv', 'hu', 'id', 'sw', 'ha', 'yo', 'az', 'uz', 'fil'].map((l) => [l === 'id' ? 'nomeId' : l, n(l)])
  return {
    id: `caribe-${x.id}`, pt: limpo(x.rotulos['pt-br']) ?? n('pt') ?? en, en, es: n('es') ?? en, ...Object.fromEntries(outros.filter(([, v]) => v && v !== en)), ...(SO_NO_MAPA.has(en) && { raro: true }),
    geometry: JSON.parse(JSON.stringify(forma), (k, v) => (typeof v === 'number' ? +v.toFixed(3) : v)),
  }
})
writeFileSync('src/data/ilhasCaribe.json', JSON.stringify(saida) + '\n')
console.log(saida.length, 'ilhas:', saida.map((x) => x.pt).join(', '))
