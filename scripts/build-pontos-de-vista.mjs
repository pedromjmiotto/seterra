// Fronteiras do ponto de vista "ONU" (Saara Ocidental inteiro, Crimeia na Ucrânia), do Natural Earth.
// Fonte: feições de ne_10m_admin_0_countries_bra (v5.1.2); esp e usa trazem as mesmas três.
import { readFileSync, writeFileSync } from 'node:fs'
import { geoArea } from 'd3-geo'

const ID = { MAR: 'MA', SAH: 'EH', UKR: 'UA' }
const g = JSON.parse(readFileSync('src/data/source/ne_10m_pontos_de_vista.geojson', 'utf8'))
const arredonda = (anel) => anel.map((p) => p.map((v) => +v.toFixed(3))).filter((p, i, a) => !i || p[0] !== a[i - 1][0] || p[1] !== a[i - 1][1])
const saida = {}
for (const f of g.features) {
  const polys = f.geometry.type === 'Polygon' ? [f.geometry.coordinates] : f.geometry.coordinates
  const coordinates = polys
    .map((p) => p.map(arredonda).filter((r) => r.length >= 4))
    .filter((p) => p.length)
    // O d3 quer o anel no outro sentido: invertido, a área seria o resto do globo.
    .map((p) => (geoArea({ type: 'Polygon', coordinates: p }) > 2 * Math.PI ? p.map((r) => [...r].reverse()) : p))
  saida[ID[f.properties.ADM0_A3]] = { type: 'MultiPolygon', coordinates }
}
writeFileSync('src/data/pontosDeVista.json', JSON.stringify(saida) + '\n')
