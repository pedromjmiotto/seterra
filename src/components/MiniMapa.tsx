import { memo, useEffect, useRef } from 'react'
import { geoNaturalEarth1, geoPath } from 'd3-geo'
import type { Item } from '../data/geo'
import './MiniMapa.css'

// Quantos pontos do retângulo caem em cima de uma região do quiz.
function regioesEmbaixo({ left, top, width, height }: DOMRect): number {
  let n = 0
  for (let i = 0; i <= 6; i++)
    for (let j = 0; j <= 4; j++) if (document.elementFromPoint?.(left + (width * i) / 6, top + (height * j) / 4)?.closest('.regiao, .quadro')) n++
  return n
}

// Mundo em miniatura com o país do quiz em destaque. Só nos quizzes de dentro de um país: não entrega resposta.
export const MiniMapa = memo(function MiniMapa({ paises, pais }: { paises: Item[]; pais: string }) {
  const ref = useRef<SVGSVGElement>(null)
  // O país do quiz tem a vez: se o canto de cima cobre uma região e o de baixo cobre menos, o mini-mapa desce.
  useEffect(() => {
    const quadro = requestAnimationFrame(() => {
      const mini = ref.current
      if (!mini?.closest('.ajustada')?.querySelector('.clicar')) return
      const emCima = regioesEmbaixo(mini.getBoundingClientRect())
      if (emCima === 0) return
      mini.classList.add('embaixo')
      if (regioesEmbaixo(mini.getBoundingClientRect()) >= emCima) mini.classList.remove('embaixo')
    })
    return () => cancelAnimationFrame(quadro)
  }, [pais])
  const caminho = geoPath(geoNaturalEarth1().fitSize([120, 62], { type: 'Sphere' })).digits(1)
  const alvo = paises.find((f) => f.id === pais)
  if (!alvo) return null
  return (
    <svg ref={ref} className="mini-mapa" viewBox="0 0 120 62" aria-hidden="true">
      <path className="mini-terra" d={paises.map((f) => caminho(f.leve ?? f) ?? '').join('')} />
      <path className="mini-pais" d={caminho(alvo.leve ?? alvo) ?? ''} />
    </svg>
  )
})
