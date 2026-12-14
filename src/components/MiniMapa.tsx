import { memo } from 'react'
import { geoNaturalEarth1, geoPath } from 'd3-geo'
import type { Item } from '../data/geo'
import './MiniMapa.css'

// Mundo em miniatura com o país do quiz em destaque. Só nos quizzes de dentro de um país: não entrega resposta.
export const MiniMapa = memo(function MiniMapa({ paises, pais }: { paises: Item[]; pais: string }) {
  const caminho = geoPath(geoNaturalEarth1().fitSize([120, 62], { type: 'Sphere' })).digits(1)
  const alvo = paises.find((f) => f.id === pais)
  if (!alvo) return null
  const [x, y] = caminho.centroid(alvo)
  return (
    <svg className="mini-mapa" viewBox="0 0 120 62" aria-hidden="true">
      <path className="mini-terra" d={paises.map((f) => caminho(f) ?? '').join('')} />
      <path className="mini-pais" d={caminho(alvo) ?? ''} />
      {/* Círculo em volta: país pequeno não se veria só pela cor. */}
      <circle className="mini-marca" cx={x} cy={y} r="5" />
    </svg>
  )
})
