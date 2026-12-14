// Países que o world-atlas (50m) não traz: Gibraltar, Ilhas Menores Distantes dos EUA e Tuvalu.
// Fonte: ne_10m_admin_0_countries (Natural Earth 10m, v5.1.2). Gera src/data/paisesFaltantes.json.
import { readFileSync, writeFileSync } from 'node:fs'
import { geoArea } from 'd3-geo'

const FALTANTES = ['GI', 'UM', 'TV']
const g = JSON.parse(readFileSync('src/data/source/ne_10m_admin_0_countries.geojson', 'utf8'))
const arredonda = (anel) => anel.map((p) => p.map((v) => +v.toFixed(3))).filter((p, i, a) => !i || p[0] !== a[i - 1][0] || p[1] !== a[i - 1][1])
const saida = {}
for (const f of g.features) {
  if (!FALTANTES.includes(f.properties.ISO_A2)) continue
  const polys = f.geometry.type === 'Polygon' ? [f.geometry.coordinates] : f.geometry.coordinates
  const coordinates = polys
    .map((p) => p.map(arredonda).filter((r) => r.length >= 4))
    .filter((p) => p.length)
    // O d3 quer o anel no outro sentido: invertido, a área seria o resto do globo.
    .map((p) => (geoArea({ type: 'Polygon', coordinates: p }) > 2 * Math.PI ? p.map((r) => [...r].reverse()) : p))
  saida[f.properties.ISO_A2] = { type: 'MultiPolygon', coordinates }
}
if (Object.keys(saida).length !== FALTANTES.length) throw new Error('faltou algum país: ' + Object.keys(saida))
writeFileSync('src/data/paisesFaltantes.json', JSON.stringify(saida) + '\n')
console.log('ok', Object.keys(saida).join(','))
