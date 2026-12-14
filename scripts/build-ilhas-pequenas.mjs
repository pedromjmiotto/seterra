// Ilhas pequenas que o world-atlas (50m) não traz, de países pequenos (área total do Natural Earth 10m abaixo de 50 mil km²).
// Fonte: ne_10m_admin_0_countries (Natural Earth 10m, v5.1.2). Gera src/data/ilhasPequenas.json.
import { readFileSync, writeFileSync } from 'node:fs'
import { geoArea, geoCentroid, geoContains } from 'd3-geo'
import { feature } from 'topojson-client'

const LIMITE_KM2 = 50_000
const R2 = 6371 ** 2
const topo = JSON.parse(readFileSync('node_modules/world-atlas/countries-50m.json', 'utf8'))
const cobertos = feature(topo, topo.objects.countries).features
const g = JSON.parse(readFileSync('src/data/source/ne_10m_admin_0_countries.geojson', 'utf8'))
const arredonda = (anel) => anel.map((p) => p.map((v) => +v.toFixed(3))).filter((p, i, a) => !i || p[0] !== a[i - 1][0] || p[1] !== a[i - 1][1])
const area = (p) => geoArea({ type: 'Polygon', coordinates: p }) * R2

const porPais = new Map()
for (const f of g.features) {
  const c = f.properties.ISO_A2
  if (!c || c === '-99') continue
  const ps = f.geometry.type === 'Polygon' ? [f.geometry.coordinates] : f.geometry.coordinates
  porPais.set(c, [...(porPais.get(c) ?? []), ...ps])
}
const saida = {}
for (const [c, partes] of porPais) {
  if (partes.reduce((s, p) => s + area(p), 0) >= LIMITE_KM2) continue
  const extras = partes
    .filter((p) => !cobertos.some((x) => geoContains(x, geoCentroid({ type: 'Polygon', coordinates: p }))))
    .map((p) => p.map(arredonda).filter((r) => r.length >= 4))
    .filter((p) => p.length)
    // O d3 quer o anel no outro sentido: invertido, a área seria o resto do globo.
    .map((p) => (geoArea({ type: 'Polygon', coordinates: p }) > 2 * Math.PI ? p.map((r) => [...r].reverse()) : p))
  if (extras.length) saida[c] = { type: 'MultiPolygon', coordinates: extras }
}
writeFileSync('src/data/ilhasPequenas.json', JSON.stringify(saida) + '\n')
console.log('ok', Object.keys(saida).length, 'países,', Object.values(saida).reduce((s, m) => s + m.coordinates.length, 0), 'partes')
