import { memo, useEffect, useRef, useState } from 'react'
import { geoPath } from 'd3-geo'
import type { Item } from '../data/geo'
import { maiorParte, projecaoDoMundo } from './mapaGeometria'
import './MiniMapa.css'

const [LARGO, ALTO] = [109, 62]
const caminho = geoPath(projecaoDoMundo().fitSize([LARGO, ALTO], { type: 'Sphere' })).digits(1)

// O mundo é o mesmo em todo quiz e levava um terço do tempo de abrir cada um. Agora sai em fatias curtas, depois que o quiz já está na tela, e fica guardado.
const TERRA = new WeakMap<Item[], string>()
export function desenharTerra(paises: Item[], pronto: (d: string) => void) {
  // O join junta tudo num texto só; somando, eram 280 mil pedaços na memória.
  const partes: string[] = []
  let i = 0
  const fatia = () => {
    const fim = performance.now() + 8
    while (i < paises.length && performance.now() < fim) {
      const f = paises[i++]
      partes.push(caminho(f.leve ?? f) ?? '')
    }
    if (i < paises.length) return void setTimeout(fatia)
    const d = partes.join('')
    TERRA.set(paises, d)
    pronto(d)
  }
  setTimeout(fatia, 300)
}

// Quantos pontos do retângulo caem em cima de uma região do quiz. Esconder o meio de uma região (um condado inteiro da Suécia) pesa mais que cobrir a beirada de várias.
function regioesEmbaixo({ left, top, width, height }: DOMRect): number {
  let n = 0
  for (let i = 0; i <= 6; i++)
    for (let j = 0; j <= 4; j++) {
      const regiao = document.elementFromPoint?.(left + (width * i) / 6, top + (height * j) / 4)?.closest('.regiao, .quadro')
      if (regiao) n++
    }
  // As pequenas passam entre os pontos da grade (Ponta Negra, no Congo): entram todas na conta do meio.
  for (const regiao of document.querySelectorAll('.clicar .regiao, .clicar .quadro')) {
    const r = regiao.getBoundingClientRect()
    const [x, y] = [r.left + r.width / 2, r.top + r.height / 2]
    if (x > left && x < left + width && y > top && y < top + height) n += 100
  }
  return n
}

// País pequeno demais para se ver no mini-mapa (Portugal tem 2 px): o centro do anel que mostra onde ele fica.
export function anelDoPais(pais: Item): [number, number] | undefined {
  const maior = maiorParte(pais)
  const [[x0, y0], [x1, y1]] = caminho.bounds(maior)
  // Fino como o Chile ou a Noruega (na diagonal, a caixa é larga, mas a área é pouca) também some, mesmo comprido. Perto da borda (Fiji, Noruega), o anel fica inteiro dentro do quadro.
  return Math.max(x1 - x0, y1 - y0) < 7 || x1 - x0 < 4 || caminho.area(maior) < 12 ? [Math.min(LARGO - 7.5, Math.max(7.5, (x0 + x1) / 2)), Math.max(7.5, (y0 + y1) / 2)] : undefined
}

// Só aparece já no canto certo.
const ESCONDIDO = { visibility: 'hidden' } as const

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
      mini.style.visibility = ''
      // No toque, com a placa de vídeo, as formas que se medem não recebem o dedo (GeoMap.css) e somem no gesto: voltam só durante a conta.
      const escondidas = [...document.querySelectorAll<SVGElement>('.clicar .mapa-formas > *')].filter((g) => g.style.display === 'none')
      for (const g of escondidas) g.style.display = ''
      const mapa = document.querySelector('.clicar .geomap')
      mapa?.classList.add('medindo')
      escolherCanto(mini)
      mapa?.classList.remove('medindo')
      for (const g of escondidas) g.style.display = 'none'
    }
    const escolherCanto = (mini: SVGSVGElement) => {
      const emCima = regioesEmbaixo(mini.getBoundingClientRect())
      if (emCima === 0) return
      mini.classList.add('embaixo')
      const embaixo = regioesEmbaixo(mini.getBoundingClientRect())
      if (embaixo >= emCima) mini.classList.remove('embaixo')
      // Nos dois cantos há uma região inteira: melhor sem mini-mapa do que com ela escondida.
      if (Math.min(emCima, embaixo) >= 100) mini.style.visibility = 'hidden'
    }
    // O mapa entra depois da tela (GeoMap), e as formas que se medem só vão para o lugar com a tela parada: medido antes, o mini-mapa às vezes ficava em cima do país.
    const lugar = (quiz: Element, grupo: string) => quiz.querySelector(grupo)?.getAttribute('transform')
    const assentar = () => {
      const quiz = ref.current?.closest('.ajustada')?.querySelector('.clicar')
      if (!quiz || lugar(quiz, '.mapa-formas') === lugar(quiz, '.mapa-vista')) conferir()
      else quadro = requestAnimationFrame(assentar)
    }
    const esperar = () => {
      const quiz = ref.current?.closest('.ajustada')?.querySelector('.clicar')
      if (quiz) quadro = requestAnimationFrame(quiz.querySelector('.regiao') ? () => { quadro = requestAnimationFrame(assentar) } : esperar)
    }
    let quadro = requestAnimationFrame(esperar)
    return () => cancelAnimationFrame(quadro)
  }, [pais])
  const alvo = paises.find((f) => f.id === pais)
  if (!alvo) return null
  const anel = anelDoPais(alvo)
  return (
    <svg ref={ref} className="mini-mapa" style={ESCONDIDO} viewBox={`0 0 ${LARGO} ${ALTO}`} aria-hidden="true">
      <path className="mini-terra" d={TERRA.get(paises)} />
      <path className="mini-pais" d={caminho(alvo.leve ?? alvo) ?? ''} />
      {anel && <circle className="mini-anel" cx={anel[0]} cy={anel[1]} r={6} />}
    </svg>
  )
})
