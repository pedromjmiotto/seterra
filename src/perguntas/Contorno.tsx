import { geoArea, geoCentroid, geoDistance, geoMercator, geoPath } from 'd3-geo'
import { partePrincipal } from '../components/mapaGeometria'
import type { Item } from '../data/geo'

// Desenha só o formato do país. Territórios distantes pequenos (ex.: Guiana Francesa) ficam de fora,
// senão o país principal viraria um ponto.
export function Contorno({ forma }: { forma: Item }) {
  const g = forma.geometry
  let geometria = g
  if (g.type === 'MultiPolygon') {
    const partes = g.coordinates.map((coordinates) => ({ coordinates, area: geoArea({ type: 'Polygon', coordinates }), centro: geoCentroid({ type: 'Polygon', coordinates }) }))
    const maior = partes.reduce((a, b) => (b.area > a.area ? b : a))
    // País de uma parte só: a mais de 1.300 km dela, 10% não basta. A Guiana Francesa tem 16% da França e Svalbard, 12% da Noruega.
    const domina = partePrincipal(forma) !== forma
    geometria = { type: 'MultiPolygon', coordinates: partes.filter((p) => p.area >= maior.area * (domina && geoDistance(p.centro, maior.centro) > 0.2 ? 0.2 : 0.1)).map((p) => p.coordinates) }
  }
  const f = { ...forma, geometry: geometria }
  const [lon, lat] = geoCentroid(f)
  const projecao = geoMercator().rotate([-lon, 0]).center([0, lat]).fitExtent([[8, 8], [292, 212]], f)
  const caminho = geoPath(projecao)
  const maiorIlha = Math.max(...(geometria.type === 'MultiPolygon' ? geometria.coordinates : []).map((coordinates) => caminho.area({ type: 'Polygon', coordinates })))
  return (
    <svg className="perg-contorno" viewBox="0 0 300 220" style={{ width: '100%', maxWidth: 320 }} aria-hidden="true">
      {/* Atóis (Kiribati, Tuvalu) são pontos de 2 ou 3 pixels: a borda engrossa para eles aparecerem. */}
      <path d={caminho(f) ?? ''} fill="currentColor" stroke={maiorIlha > 0 && maiorIlha < 60 ? 'currentColor' : undefined} strokeWidth="5" strokeLinejoin="round" />
    </svg>
  )
}
