import { memo, useEffect, useRef, useState } from 'react'
import { geoNaturalEarth1, geoPath } from 'd3-geo'
import type { Item } from '../data/geo'
import { maiorParte } from './mapaGeometria'
import './MiniMapa.css'

const caminho = geoPath(geoNaturalEarth1().fitSize([120, 62], { type: 'Sphere' })).digits(1)

// O mundo é o mesmo em todo quiz e levava um terço do tempo de abrir cada um. Agora sai em fatias curtas, depois que o quiz já está na tela, e fica guardado.
const TERRA = new WeakMap<Item[], string>()
export function desenharTerra(paises: Item[], pronto: (d: string) => void) {
  let d = ''
  let i = 0
  const fatia = () => {
    const fim = performance.now() + 8
    while (i < paises.length && performance.now() < fim) {
      const f = paises[i++]
      d += caminho(f.leve ?? f) ?? ''
    }
    if (i < paises.length) return void setTimeout(fatia)
    TERRA.set(paises, d)
    pronto(d)
  }
  setTimeout(fatia, 300)
}

// Quantos pontos do retângulo caem em cima de uma região do quiz.
function regioesEmbaixo({ left, top, width, height }: DOMRect): number {
  let n = 0
  for (let i = 0; i <= 6; i++)
    for (let j = 0; j <= 4; j++) if (document.elementFromPoint?.(left + (width * i) / 6, top + (height * j) / 4)?.closest('.regiao, .quadro')) n++
  return n
}

// País pequeno demais para se ver no mini-mapa (Portugal tem 2 px): o centro do anel que mostra onde ele fica.
export function anelDoPais(pais: Item): [number, number] | undefined {
  const [[x0, y0], [x1, y1]] = caminho.bounds(maiorParte(pais))
  // Perto da borda (Fiji, Noruega), o anel fica inteiro dentro do quadro.
  return Math.max(x1 - x0, y1 - y0) < 7 ? [Math.min(112.5, Math.max(7.5, (x0 + x1) / 2)), Math.max(7.5, (y0 + y1) / 2)] : undefined
}

// Mundo em miniatura com o país do quiz em destaque. Só nos quizzes de dentro de um país: não entrega resposta.
export const MiniMapa = memo(function MiniMapa({ paises, pais }: { paises: Item[]; pais: string }) {
  const ref = useRef<SVGSVGElement>(null)
  const [, setTerra] = useState('')
  useEffect(() => {
    if (!TERRA.has(paises)) desenharTerra(paises, setTerra)
  }, [paises])
  // O país do quiz tem a vez: se o canto de cima cobre uma região e o de baixo cobre menos, o mini-mapa desce.
  useEffect(() => {
    const conferir = () => {
      const mini = ref.current
      if (!mini) return
      const emCima = regioesEmbaixo(mini.getBoundingClientRect())
      if (emCima === 0) return
      mini.classList.add('embaixo')
      if (regioesEmbaixo(mini.getBoundingClientRect()) >= emCima) mini.classList.remove('embaixo')
    }
    // O mapa entra depois da tela (GeoMap): antes disso não há região para medir. Com ele na tela, mais um quadro para o zoom inicial.
    const esperar = () => {
      const quiz = ref.current?.closest('.ajustada')?.querySelector('.clicar')
      if (quiz) quadro = requestAnimationFrame(quiz.querySelector('.regiao') ? conferir : esperar)
    }
    let quadro = requestAnimationFrame(esperar)
    return () => cancelAnimationFrame(quadro)
  }, [pais])
  const alvo = paises.find((f) => f.id === pais)
  if (!alvo) return null
  const anel = anelDoPais(alvo)
  return (
    <svg ref={ref} className="mini-mapa" viewBox="0 0 120 62" aria-hidden="true">
      <path className="mini-terra" d={TERRA.get(paises)} />
      <path className="mini-pais" d={caminho(alvo.leve ?? alvo) ?? ''} />
      {anel && <circle className="mini-anel" cx={anel[0]} cy={anel[1]} r={6} />}
    </svg>
  )
})
