// TEMPORÁRIO: roteiro completo de desempenho só no quiz do mundo inteiro (zoom, arraste, cliques, combinações).
// Ativado com ?bench na URL. Remover depois dos testes.
import { useState } from 'react'
import pacote from '../../package.json'
import { ClickGame } from '../game/ClickGame'
import { carregarPaises, type Item } from '../data/geo'
import { QUIZ_MUNDO } from '../data/quizzesMundo'

const VERSAO = pacote.version

interface Resultado {
  cenario: string
  fps: number
  quadros: number
  mediaMs: number
  p95Ms: number
  piorMs: number
  acimaDe50: number
  acimaDe100: number
  tarefasLongas: number
  tempoTarefasLongasMs: number
}

const esperar = (ms: number) => new Promise((r) => setTimeout(r, ms))
const quadro = () => new Promise<number>((r) => requestAnimationFrame(r))
const svgEl = () => document.querySelector<SVGSVGElement>('.geomap-svg')

// Centro da tela de um país pelo id (ilhas pequenas ficam no lugar certo do mapa).
function pontoDe(id: string): { x: number; y: number } | null {
  const el = document.querySelector<SVGPathElement>(`.geomap-svg path[data-id="${id}"]`)
  if (!el) return null
  const r = el.getBoundingClientRect()
  if (r.width === 0 && r.height === 0) return null
  return { x: r.left + r.width / 2, y: r.top + r.height / 2 }
}

function centroTela(): { x: number; y: number } {
  const r = svgEl()!.getBoundingClientRect()
  return { x: r.left + r.width / 2, y: r.top + r.height / 2 }
}

async function zoom(x: number, y: number, passos: number, dy = -120, pausa = 40) {
  const svg = svgEl()!
  for (let i = 0; i < passos; i++) {
    svg.dispatchEvent(new WheelEvent('wheel', { deltaY: dy, clientX: x, clientY: y, bubbles: true, cancelable: true }))
    await esperar(pausa)
  }
}

async function arrastar(x: number, y: number, dx: number, dy: number, passos: number) {
  const svg = svgEl()!
  svg.dispatchEvent(new MouseEvent('mousedown', { clientX: x, clientY: y, bubbles: true }))
  for (let i = 1; i <= passos; i++) {
    window.dispatchEvent(new MouseEvent('mousemove', { clientX: x + (dx * i) / passos, clientY: y + (dy * i) / passos, bubbles: true }))
    await quadro()
  }
  window.dispatchEvent(new MouseEvent('mouseup', { clientX: x + dx, clientY: y + dy, bubbles: true }))
}

async function clicar(id: string) {
  const el = document.querySelector<SVGPathElement>(`.geomap-svg path[data-id="${id}"]`)
  el?.dispatchEvent(new MouseEvent('click', { bubbles: true }))
  await esperar(70)
}

interface Contexto {
  ids: string[]
  pequenas: string[]
}

interface Cenario {
  nome: string
  passos: (c: Contexto) => Promise<void>
}

const CENTRO = () => centroTela()

function cenarios(): Cenario[] {
  const rodadaCliques = async (c: Contexto, inicio: number, quantos: number) => {
    for (let i = 0; i < quantos; i++) await clicar(c.ids[(inicio + i * 7) % c.ids.length])
  }
  return [
    { nome: '01 Parado (3 s, sem toque)', passos: async () => { await esperar(3000) } },
    { nome: '02 Zoom para dentro (30 passos)', passos: async () => { const p = CENTRO(); await zoom(p.x, p.y, 30) } },
    { nome: '03 Zoom para dentro e para fora (60 passos)', passos: async () => { const p = CENTRO(); await zoom(p.x, p.y, 30); await zoom(p.x, p.y, 30, 120) } },
    { nome: '04 Zoom rápido e seguido (60 passos, sem pausa)', passos: async () => { const p = CENTRO(); for (let i = 0; i < 60; i++) { svgEl()!.dispatchEvent(new WheelEvent('wheel', { deltaY: i % 2 ? 120 : -120, clientX: p.x, clientY: p.y, bubbles: true, cancelable: true })); await quadro() } } },
    { nome: '05 Zoom até o máximo (60 passos)', passos: async () => { const p = CENTRO(); await zoom(p.x, p.y, 60) } },
    { nome: '06 Zoom nas ilhas do Pacífico (Fiji)', passos: async () => { const p = pontoDe('FJ') ?? CENTRO(); await zoom(p.x, p.y, 40) } },
    { nome: '07 Zoom nas ilhas do Caribe (Bahamas)', passos: async () => { const p = pontoDe('BS') ?? CENTRO(); await zoom(p.x, p.y, 40) } },
    { nome: '08 Zoom nas ilhas da Indonésia', passos: async () => { const p = pontoDe('ID') ?? CENTRO(); await zoom(p.x, p.y, 40) } },
    { nome: '09 Zoom nas ilhas + arraste lento (60 quadros)', passos: async () => { const p = pontoDe('FJ') ?? CENTRO(); await zoom(p.x, p.y, 40); await arrastar(p.x, p.y, 500, 120, 60) } },
    { nome: '10 Arraste lento (60 quadros, zoom 3x)', passos: async () => { const p = CENTRO(); await zoom(p.x, p.y, 12); await arrastar(p.x, p.y, 600, 0, 60) } },
    { nome: '11 Arraste rápido (10 passos grandes)', passos: async () => { const p = CENTRO(); await zoom(p.x, p.y, 12); await arrastar(p.x, p.y, 900, 0, 10) } },
    { nome: '12 Atravessar a linha de data (arraste longo)', passos: async () => { const p = CENTRO(); await zoom(p.x, p.y, 12); await arrastar(p.x, p.y, 1500, 0, 150) } },
    { nome: '13 Clicar em 20 países (sem zoom)', passos: async (c) => { await rodadaCliques(c, 0, 20) } },
    { nome: '14 Clicar em 20 países (zoom 4x)', passos: async (c) => { const p = CENTRO(); await zoom(p.x, p.y, 16); await rodadaCliques(c, 3, 20) } },
    { nome: '15 Clicar em ilhas pequenas (zoom no Pacífico)', passos: async (c) => { const p = pontoDe('FJ') ?? CENTRO(); await zoom(p.x, p.y, 40); for (const id of c.pequenas) await clicar(id) } },
    { nome: '16 Ciclo misto: zoom, arraste e 5 cliques (3 vezes)', passos: async (c) => { for (let k = 0; k < 3; k++) { const p = CENTRO(); await zoom(p.x, p.y, 12); await arrastar(p.x, p.y, 400, 80, 30); await rodadaCliques(c, k * 5, 5) } } },
  ]
}

function calcular(nome: string, quadros: number[], longas: number[]): Resultado {
  const dts = quadros.slice(1).map((t, i) => t - quadros[i]).sort((a, b) => a - b)
  const duracao = (quadros[quadros.length - 1] - quadros[0]) / 1000
  const soma = dts.reduce((s, d) => s + d, 0)
  return {
    cenario: nome,
    fps: Math.round((quadros.length - 1) / Math.max(duracao, 0.001)),
    quadros: quadros.length - 1,
    mediaMs: Math.round((soma / Math.max(dts.length, 1)) * 10) / 10,
    p95Ms: Math.round(dts[Math.floor(dts.length * 0.95)] ?? 0),
    piorMs: Math.round(dts[dts.length - 1] ?? 0),
    acimaDe50: dts.filter((d) => d > 50).length,
    acimaDe100: dts.filter((d) => d > 100).length,
    tarefasLongas: longas.length,
    tempoTarefasLongasMs: Math.round(longas.reduce((s, d) => s + d, 0)),
  }
}

export function Benchmark() {
  const [chave, setChave] = useState(-1)
  const [features, setFeatures] = useState<Item[]>([])
  const [resultados, setResultados] = useState<Resultado[]>([])
  const [rodando, setRodando] = useState(false)
  const [atual, setAtual] = useState('')
  const [relatorio, setRelatorio] = useState('')
  const lista = cenarios()

  async function rodar() {
    setRodando(true)
    setResultados([])
    setRelatorio('')
    const paises = await carregarPaises('pt')
    const mundo = paises.filter((p) => QUIZ_MUNDO.itens.includes(p.id))
    setFeatures(mundo)
    const ids = mundo.map((p) => p.id)
    const pequenas = ['FJ', 'TO', 'WS', 'VU', 'KI', 'BS', 'JM', 'HT', 'DO', 'CU', 'MV', 'MT', 'SC', 'MU', 'CV', 'ST', 'KM'].filter((id) => ids.includes(id))
    const ctx: Contexto = { ids, pequenas }
    const todos: Resultado[] = []
    for (let i = 0; i < lista.length; i++) {
      const c = lista[i]
      setAtual(c.nome)
      setChave(i)
      await esperar(1800)
      const quadros: number[] = []
      let ativo = true
      const medir = (t: number) => {
        quadros.push(t)
        if (ativo) requestAnimationFrame(medir)
      }
      requestAnimationFrame(medir)
      const longas: number[] = []
      let obs: PerformanceObserver | undefined
      try {
        obs = new PerformanceObserver((l) => l.getEntries().forEach((e) => longas.push(e.duration)))
        obs.observe({ entryTypes: ['longtask'] })
      } catch {
        obs = undefined
      }
      await c.passos(ctx)
      await esperar(300)
      ativo = false
      obs?.disconnect()
      todos.push(calcular(c.nome, quadros, longas))
      setResultados([...todos])
    }
    setAtual('')
    setChave(-1)
    setRodando(false)
    const memoria = (performance as unknown as { memory?: { usedJSHeapSize: number } }).memory
    const texto = JSON.stringify(
      {
        versao: VERSAO,
        quando: new Date().toISOString(),
        aparelho: navigator.userAgent,
        tela: `${innerWidth}x${innerHeight}`,
        dpr: devicePixelRatio,
        nucleos: navigator.hardwareConcurrency,
        memoriaJsMb: memoria ? Math.round(memoria.usedJSHeapSize / 1048576) : null,
        quiz: 'Mundo inteiro',
        itens: mundo.length,
        cenarios: todos,
      },
      null,
      1,
    )
    setRelatorio(texto)
    localStorage.setItem('seterra:bench:relatorio', texto)
  }

  return (
    <div style={{ padding: 12, font: '14px system-ui, sans-serif', background: '#fff', color: '#000' }}>
      <h2 style={{ margin: '0 0 6px' }}>Benchmark — mundo inteiro</h2>
      <p style={{ margin: '0 0 8px', fontSize: 12 }}>
        Versão {VERSAO} · {innerWidth}x{innerHeight} · DPR {devicePixelRatio} · {navigator.hardwareConcurrency} núcleos
      </p>
      <button type="button" disabled={rodando} onClick={rodar} style={{ padding: '10px 16px', fontWeight: 700 }}>
        {rodando ? `Rodando: ${atual}` : 'Rodar os 16 cenários'}
      </button>
      {chave >= 0 && features.length > 0 && (
        <div style={{ height: '40dvh', marginTop: 8, position: 'relative' }}>
          <ClickGame
            key={chave}
            features={features}
            enquadramento="mundo"
            centro={QUIZ_MUNDO.centro}
            dificuldade="fronteiras"
            tituloQuiz="Mundo inteiro"
          />
        </div>
      )}
      <table style={{ marginTop: 12, borderCollapse: 'collapse', width: '100%', fontSize: 12 }}>
        <thead>
          <tr>
            <th align="left">Cenário</th>
            <th>FPS</th>
            <th>Média ms</th>
            <th>p95 ms</th>
            <th>Pior ms</th>
            <th>&gt;50 ms</th>
            <th>&gt;100 ms</th>
            <th>Tarefas longas</th>
          </tr>
        </thead>
        <tbody>
          {resultados.map((r) => (
            <tr key={r.cenario} style={{ borderTop: '1px solid #ccc' }}>
              <td>{r.cenario}</td>
              <td align="center">{r.fps}</td>
              <td align="center">{r.mediaMs}</td>
              <td align="center">{r.p95Ms}</td>
              <td align="center">{r.piorMs}</td>
              <td align="center">{r.acimaDe50}</td>
              <td align="center">{r.acimaDe100}</td>
              <td align="center">{r.tarefasLongas}</td>
            </tr>
          ))}
        </tbody>
      </table>
      {relatorio && (
        <>
          <p style={{ fontSize: 12 }}>Relatório completo (copie este texto e me envie):</p>
          <textarea readOnly value={relatorio} style={{ width: '100%', height: 220, fontSize: 11 }} onFocus={(e) => e.currentTarget.select()} />
        </>
      )}
    </div>
  )
}
