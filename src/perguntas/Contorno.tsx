import { geoArea, geoCentroid, geoDistance, geoMercator, geoPath } from 'd3-geo'
import { partePrincipal } from '../components/mapaGeometria'
import { memo } from 'react'
import type { Item } from '../data/geo'

function enquadrar(forma: Item, geometry: Item['geometry']) {
  const f = { ...forma, geometry }
  const [lon, lat] = geoCentroid(f)
  return geoMercator().rotate([-lon, 0]).center([0, lat]).fitExtent([[8, 8], [292, 212]], f)
}

// Desenha só o formato do país. Territórios distantes pequenos (ex.: Guiana Francesa) ficam de fora,
// senão o país principal viraria um ponto.
// memo: tocar na resposta não desenha de novo.
export const Contorno = memo(function Contorno({ forma }: { forma: Item }) {
  const g = forma.geometry
  let geometria = g
  let projecao = enquadrar(forma, g)
  if (g.type === 'MultiPolygon') {
    const partes = g.coordinates.map((coordinates) => ({ coordinates, area: geoArea({ type: 'Polygon', coordinates }), centro: geoCentroid({ type: 'Polygon', coordinates }) }))
    const juntas = (l: typeof partes) => ({ type: 'MultiPolygon' as const, coordinates: l.map((p) => p.coordinates) })
    const maior = partes.reduce((a, b) => (b.area > a.area ? b : a))
    // País de uma parte só: a mais de 1.300 km dela, 10% não basta. A Guiana Francesa tem 16% da França e Svalbard, 12% da Noruega.
    const domina = partePrincipal(forma) !== forma
    const base = new Set(partes.filter((p) => p.area >= maior.area * (domina && geoDistance(p.centro, maior.centro) > 0.2 ? 0.2 : 0.1)))
    const quadro = enquadrar(forma, juntas([...base]))
    // Ilha menor, mas perto, faz parte do desenho que se reconhece: Tasmânia, Creta, Sardenha, Shikoku.
    const perto = partes.filter((p) => {
      const [x, y] = quadro(p.centro)!
      return base.has(p) || (x > -40 && x < 340 && y > -40 && y < 260)
    })
    geometria = juntas(perto)
    // Ilhota não encolhe o país: só as que têm 0,5% da maior parte contam para o tamanho.
    projecao = enquadrar(forma, juntas(perto.filter((p) => base.has(p) || p.area >= maior.area * 0.005)))
  }
  const f = { ...forma, geometry: geometria }
  const caminho = geoPath(projecao)
  const maiorIlha = Math.max(...(geometria.type === 'MultiPolygon' ? geometria.coordinates : []).map((coordinates) => caminho.area({ type: 'Polygon', coordinates })))
  return (
    <svg className="perg-contorno" viewBox="0 0 300 220" style={{ width: '100%', maxWidth: 320 }} aria-hidden="true">
      {/* Atóis (Kiribati, Tuvalu) são pontos de 2 ou 3 pixels: a borda engrossa para eles aparecerem. */}
      <path d={caminho(f) ?? ''} fill="currentColor" stroke={maiorIlha > 0 && maiorIlha < 60 ? 'currentColor' : undefined} strokeWidth="5" strokeLinejoin="round" />
    </svg>
  )
})
