// TEMPORÁRIO: mede o FPS de 10 quizzes com o mesmo roteiro (zoom, arraste, zoom de volta). Ativado com ?bench na URL. Remover depois dos testes.
import { useState } from 'react'
import { carregarEstados, carregarPaises, type Item } from '../data/geo'
import { CONTINENTES, QUIZ_MUNDO, pontosDe, type QuizMundo } from '../data/quizzesMundo'
import { GeoMap, type Enquadramento, type Ponto } from '../components/GeoMap'

interface Cenario {
  nome: string
  quiz: QuizMundo | 'estados'
  enquadramento: Enquadramento
}

interface Resultado {
  nome: string
  itens: number
  fps: number
  quadrosLentos: number
  piorQuadroMs: number
}

const esperar = (ms: number) => new Promise((r) => setTimeout(r, ms))
const proximoQuadro = () => new Promise<number>((r) => requestAnimationFrame(r))

// Dez quizzes de complexidades diferentes: mundo inteiro, continentes (um com muitas ilhas), sub-regiões e estados.
function cenarios(): Cenario[] {
  const sub = (cont: string, pedaco: string) => {
    const c = CONTINENTES.find((x) => x.nome === cont)!
    return c.subregioes.find((s) => s.titulo.includes(pedaco)) ?? c.subregioes[0]
  }
  const europa = CONTINENTES.find((c) => c.nome === 'Europa')!
  return [
    { nome: 'Mundo inteiro', quiz: QUIZ_MUNDO, enquadramento: 'mundo' },
    { nome: 'Europa', quiz: europa.quiz, enquadramento: 'continente' },
    { nome: 'Américas', quiz: CONTINENTES.find((c) => c.nome === 'Américas')!.quiz, enquadramento: 'continente' },
    { nome: 'África', quiz: CONTINENTES.find((c) => c.nome === 'África')!.quiz, enquadramento: 'continente' },
    { nome: 'Ásia', quiz: CONTINENTES.find((c) => c.nome === 'Ásia')!.quiz, enquadramento: 'continente' },
    { nome: 'Oceania (ilhas)', quiz: CONTINENTES.find((c) => c.nome === 'Oceania')!.quiz, enquadramento: 'continente' },
    { nome: 'Caribe (ilhas)', quiz: sub('Américas', 'Caribe'), enquadramento: 'continente' },
    { nome: 'Europa Ocidental (dense)', quiz: sub('Europa', 'Ocidental'), enquadramento: 'continente' },
    { nome: 'Sub-região da África', quiz: CONTINENTES.find((c) => c.nome === 'África')!.subregioes[0], enquadramento: 'continente' },
    { nome: 'Estados dos EUA', quiz: 'estados', enquadramento: 'identidade' },
  ]
}

// Roteiro igual para todos: zoom para dentro, arraste, zoom para fora.
async function roteiro(svg: SVGSVGElement) {
  const r = svg.getBoundingClientRect()
  const cx = r.left + r.width / 2
  const cy = r.top + r.height / 2
  for (let i = 0; i < 30; i++) {
    svg.dispatchEvent(new WheelEvent('wheel', { deltaY: -120, clientX: cx, clientY: cy, bubbles: true, cancelable: true }))
    await esperar(50)
  }
  svg.dispatchEvent(new MouseEvent('mousedown', { clientX: cx, clientY: cy, bubbles: true }))
  for (let i = 0; i < 40; i++) {
    window.dispatchEvent(new MouseEvent('mousemove', { clientX: cx - i * 8, clientY: cy, bubbles: true }))
    await proximoQuadro()
  }
  window.dispatchEvent(new MouseEvent('mouseup', { clientX: cx - 320, clientY: cy, bubbles: true }))
  for (let i = 0; i < 30; i++) {
    svg.dispatchEvent(new WheelEvent('wheel', { deltaY: 120, clientX: cx, clientY: cy, bubbles: true, cancelable: true }))
    await esperar(50)
  }
  await esperar(500)
}

export function Benchmark() {
  const [atual, setAtual] = useState(-1)
  const [features, setFeatures] = useState<Item[]>([])
  const [contexto, setContexto] = useState<Item[]>([])
  const [pontos, setPontos] = useState<Ponto[]>([])
  const [resultados, setResultados] = useState<Resultado[]>([])
  const [rodando, setRodando] = useState(false)
  const lista = cenarios()

  async function rodar() {
    setRodando(true)
    setResultados([])
    const paises = await carregarPaises('pt')
    const estados = await carregarEstados('pt')
    const todos: Resultado[] = []
    for (let i = 0; i < lista.length; i++) {
      const c = lista[i]
      const itens = c.quiz === 'estados' ? estados : paises.filter((f) => (c.quiz as QuizMundo).itens.includes(f.id))
      setAtual(i)
      setFeatures(itens)
      setContexto(c.quiz === 'estados' ? [] : paises.filter((f) => !(c.quiz as QuizMundo).itens.includes(f.id)))
      setPontos(c.quiz === 'estados' ? [] : pontosDe(c.quiz as QuizMundo))
      await esperar(1200)
      const svg = document.querySelector<SVGSVGElement>('.geomap-svg')
      const quadros: number[] = []
      let ativo = true
      const medir = (t: number) => {
        quadros.push(t)
        if (ativo) requestAnimationFrame(medir)
      }
      requestAnimationFrame(medir)
      if (svg) await roteiro(svg)
      ativo = false
      const dts = quadros.slice(1).map((t, k) => t - quadros[k])
      const duracao = (quadros[quadros.length - 1] - quadros[0]) / 1000
      const res: Resultado = {
        nome: c.nome,
        itens: itens.length,
        fps: Math.round((quadros.length - 1) / duracao),
        quadrosLentos: dts.filter((d) => d > 50).length,
        piorQuadroMs: Math.round(Math.max(0, ...dts)),
      }
      todos.push(res)
      setResultados([...todos])
    }
    setAtual(-1)
    setRodando(false)
    localStorage.setItem('seterra:bench:ultimo', JSON.stringify({ quando: new Date().toISOString(), aparelho: navigator.userAgent, tela: `${innerWidth}x${innerHeight}`, resultados: todos }))
  }

  return (
    <div style={{ padding: 12, font: '14px system-ui, sans-serif', background: '#fff', color: '#000', minHeight: '100dvh' }}>
      <h2 style={{ margin: '0 0 8px' }}>Benchmark de FPS</h2>
      <p style={{ margin: '0 0 8px', fontSize: 12 }}>{navigator.userAgent.slice(0, 120)} · {innerWidth}x{innerHeight} · DPR {devicePixelRatio}</p>
      <button type="button" disabled={rodando} onClick={rodar} style={{ padding: '10px 16px', fontWeight: 700 }}>
        {rodando ? `Rodando ${atual + 1}/${lista.length}: ${lista[atual]?.nome ?? ''}` : 'Rodar os 10 quizzes'}
      </button>
      {atual >= 0 && (
        <div style={{ height: '45dvh', marginTop: 8, position: 'relative' }}>
          <GeoMap
            key={atual}
            telaCheia
            features={features}
            contexto={contexto}
            pontos={pontos}
            enquadramento={lista[atual].enquadramento}
            centro={lista[atual].quiz === 'estados' ? undefined : lista[atual].quiz.centro}
          />
        </div>
      )}
      <table style={{ marginTop: 12, borderCollapse: 'collapse', width: '100%', fontSize: 13 }}>
        <thead>
          <tr>
            <th align="left">Quiz</th>
            <th>Itens</th>
            <th>FPS médio</th>
            <th>Quadros &gt;50 ms</th>
            <th>Pior quadro (ms)</th>
          </tr>
        </thead>
        <tbody>
          {resultados.map((r) => (
            <tr key={r.nome} style={{ borderTop: '1px solid #ccc' }}>
              <td>{r.nome}</td>
              <td align="center">{r.itens}</td>
              <td align="center">{r.fps}</td>
              <td align="center">{r.quadrosLentos}</td>
              <td align="center">{r.piorQuadroMs}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
