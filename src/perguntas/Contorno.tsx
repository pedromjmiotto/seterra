import { geoArea, geoCentroid, geoMercator, geoPath } from 'd3-geo'
import type { Item } from '../data/geo'

// Desenha só o formato do país. Territórios distantes pequenos (ex.: Guiana Francesa) ficam de fora,
// senão o país principal viraria um ponto.
export function Contorno({ forma }: { forma: Item }) {
  const g = forma.geometry
  let geometria = g
  if (g.type === 'MultiPolygon') {
    const partes = g.coordinates.map((coordinates) => ({ coordinates, area: geoArea({ type: 'Polygon', coordinates }) }))
    const maior = Math.max(...partes.map((p) => p.area))
    geometria = { type: 'MultiPolygon', coordinates: partes.filter((p) => p.area >= maior * 0.1).map((p) => p.coordinates) }
  }
  const f = { ...forma, geometry: geometria }
  const [lon, lat] = geoCentroid(f)
  const projecao = geoMercator().rotate([-lon, 0]).center([0, lat]).fitExtent([[8, 8], [292, 212]], f)
  return (
    <svg className="perg-contorno" viewBox="0 0 300 220" style={{ width: '100%', maxWidth: 320 }} aria-hidden="true">
      <path d={geoPath(projecao)(f) ?? ''} fill="currentColor" />
    </svg>
  )
}
