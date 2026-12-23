// Ilhas gregas conhecidas: contorno da Natural Earth 10m (domínio público) e nomes da Wikidata (CC0). Gera src/data/ilhasGregas.json.
// Cada ilha fica com o polígono da Grécia que contém a coordenada dela. A consulta fica salva em data/fontes/wikidata-ilhas-gregas.json:
// ilhas (P31/P279* Q23442) da Grécia (P17 Q41) com coordenada e artigo em 50 ou mais Wikipédias.
import { readFileSync, writeFileSync } from 'node:fs'
import { geoContains } from 'd3-geo'
import { nomeWikidata } from './nome-wikidata.mjs'

const { ilhas } = JSON.parse(readFileSync('data/fontes/wikidata-ilhas-gregas.json', 'utf8'))
const grecia = JSON.parse(readFileSync('data/fontes/ne_10m_admin_0_countries.geojson', 'utf8')).features.find((f) => f.properties.ADM0_A3 === 'GRC')
const livres = new Set(grecia.geometry.coordinates.map((c) => ({ type: 'Polygon', coordinates: c })))
const formas = new Map()
const liga = (x, g) => { if (g) { formas.set(x.id, g); livres.delete(g) } }
for (const x of ilhas) liga(x, [...livres].find((g) => geoContains(g, x.ponto)))
// A coordenada de Lemnos e a de Tinos caem no mar, a poucos quilômetros: vale o polígono livre mais próximo, até 0,1° (~10 km).
const distancia = (g, [lon, lat]) => Math.min(...g.coordinates[0].map(([a, b]) => Math.hypot(a - lon, b - lat)))
for (const x of ilhas.filter((i) => !formas.has(i.id))) liga(x, [...livres].filter((g) => distancia(g, x.ponto) < 0.1).sort((a, b) => distancia(a, x.ponto) - distancia(b, x.ponto))[0])

// Só algumas trazem a palavra "ilha" no nome ("Isla de Quíos", "Pulau Kos"): sai de todas, para nenhuma opção se destacar.
const limpo = (n) => n?.replace(/^(Isla de|Pulau) | (Island|oroli)$| \(.*\)$/, '')
const saida = ilhas.filter((x) => formas.has(x.id)).map((x) => {
  const n = (l) => limpo(nomeWikidata(x.rotulos, l))
  const en = n('en')
  // Sem nome no idioma, o app usa o inglês; por isso só entra o que difere dele. O indonésio fica em nomeId: id é o código do lugar.
  const outros = ['fr', 'de', 'it', 'nl', 'pl', 'ro', 'cs', 'sv', 'hu', 'id', 'sw', 'ha', 'yo', 'az', 'uz', 'fil'].map((l) => [l === 'id' ? 'nomeId' : l, n(l)])
  return {
    id: `grecia-${x.id}`, pt: limpo(x.rotulos['pt-br']) ?? n('pt') ?? en, en, es: n('es') ?? en, ...Object.fromEntries(outros.filter(([, v]) => v && v !== en)),
    geometry: JSON.parse(JSON.stringify(formas.get(x.id)), (k, v) => (typeof v === 'number' ? +v.toFixed(3) : v)),
  }
})
writeFileSync('src/data/ilhasGregas.json', JSON.stringify(saida) + '\n')
console.log(saida.length, 'ilhas:', saida.map((x) => x.pt).join(', '), '| sem contorno:', ilhas.filter((x) => !formas.has(x.id)).map((x) => x.rotulos.en).join(', '))
