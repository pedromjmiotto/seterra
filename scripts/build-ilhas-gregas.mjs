// Ilhas gregas: formas do Natural Earth 10m (minor islands, sem nome) + nomes e coordenadas do Wikidata (CC0).
// Liga cada forma ao nome mais próximo (até ~0,03°). Gera src/data/ilhasGregas.json.
import { readFileSync, writeFileSync } from 'node:fs'
import { geoCentroid } from 'd3-geo'

const w = JSON.parse(readFileSync('scripts/_gregas_raw.json', 'utf8')).results.bindings
const pontos = w.map((b) => {
  const [lon, lat] = b.c.value.match(/Point\(([-\d.]+) ([-\d.]+)\)/).slice(1).map(Number)
  return { lon, lat, pt: b.pt?.value, en: b.en?.value ?? b.pt?.value, es: b.es?.value ?? b.en?.value ?? b.pt?.value }
}).filter((p) => p.pt && !/^(Ilhas|Cíclades)/.test(p.pt)) // grupos, não ilhas
const formas = JSON.parse(readFileSync('src/data/source/ne_10m_minor_islands.geojson', 'utf8')).features
const grecia = formas.filter((f) => { const b = f.bbox ?? []; return b.length && b[0] >= 19 && b[2] <= 30 && b[1] >= 34 && b[3] <= 42 })
const saida = []
// As três maiores (Creta, Rodes, Lesbos) já vêm nomeadas no Natural Earth 10m (regiões).
const regioes = JSON.parse(readFileSync('src/data/source/ne_10m_geography_regions_polys.geojson', 'utf8')).features
for (const f of regioes.filter((f) => f.properties.SUBREGION === 'Mediterranean Sea' && /Island/.test(f.properties.FEATURECLA) && f.bbox[0] >= 19 && f.bbox[2] <= 30 && f.bbox[1] >= 34 && f.bbox[3] <= 42 && !/^(Ilhas|Cíclades)/.test(f.properties.NAME_PT))) saida.push({ id: 'grecia-r-' + saida.length, pt: f.properties.NAME_PT, en: f.properties.NAME_EN, es: f.properties.NAME_ES, geometry: f.geometry })
for (const f of grecia) {
  const [lon, lat] = geoCentroid(f)
  let melhor = null, dist = 0.03
  for (const p of pontos) { const d = Math.hypot(p.lon - lon, p.lat - lat); if (d < dist) { dist = d; melhor = p } }
  if (melhor) saida.push({ id: `grecia-${saida.length}`, pt: melhor.pt, en: melhor.en, es: melhor.es, geometry: f.geometry })
}
writeFileSync('src/data/ilhasGregas.json', JSON.stringify(saida) + '\n')
console.log('formas na Grécia:', grecia.length, 'com nome:', saida.length, saida.map((x) => x.pt).join(', '))
