import { useEffect, useState } from 'react'
import { carregarEstados, carregarPaises, type Item } from './data/geo'
import { QUIZZES } from './data/quizzes'
import PaginaDev from './dev/PaginaDev'
import { ClickGame } from './game/ClickGame'
import { TypeGame } from './game/TypeGame'
import { lerRecorde, registrarRecorde, type Modo } from './game/recordes'
import { formatarTempo } from './game/tempo'
import type { Enquadramento } from './components/GeoMap'
import { TEXTOS } from './textos'

type Tela = { tipo: 'inicio' } | { tipo: 'modo'; quizId: string } | { tipo: 'jogo'; quizId: string; modo: Modo }

const MODOS: { modo: Modo; rotulo: string }[] = [
  { modo: 'clicar', rotulo: TEXTOS.modoClicar },
  { modo: 'digitar', rotulo: TEXTOS.modoDigitar },
]

function textoRecorde(quizId: string, modo: Modo): string {
  const r = lerRecorde(quizId, modo)
  return `${TEXTOS.recorde}: ${r === null ? TEXTOS.semRecorde : formatarTempo(r)}`
}

export default function App() {
  if (window.location.pathname === '/dev') return <PaginaDev />
  return <Jogo />
}

function Jogo() {
  const [dados, setDados] = useState<{ paises: Item[]; estados: Item[] } | null>(null)
  const [erro, setErro] = useState(false)
  const [tela, setTela] = useState<Tela>({ tipo: 'inicio' })
  // Força nova leitura dos recordes depois de uma partida.
  const [, setVersaoRecordes] = useState(0)

  useEffect(() => {
    Promise.all([carregarPaises(), carregarEstados()])
      .then(([paises, estados]) => setDados({ paises, estados }))
      .catch(() => setErro(true))
  }, [])

  if (erro) return <p className="app">{TEXTOS.erroDados}</p>
  if (!dados) return <p className="app">{TEXTOS.carregando}</p>

  const featuresDe = (quizId: string) => {
    const quiz = QUIZZES.find((q) => q.id === quizId)!
    const base = quizId === 'estados-eua' ? dados.estados : dados.paises
    return base.filter((f) => quiz.itens.includes(f.id))
  }
  const enquadramentoDe = (quizId: string): Enquadramento => (quizId === 'estados-eua' ? 'identidade' : 'mundo')

  return (
    <main className="app">
      {tela.tipo === 'inicio' && (
        <>
          <h1>{TEXTOS.titulo}</h1>
          <h2>{TEXTOS.escolhaQuiz}</h2>
          <div className="lista-botoes">
            {QUIZZES.map((q) => (
              <button key={q.id} type="button" onClick={() => setTela({ tipo: 'modo', quizId: q.id })}>
                {TEXTOS.quizzes[q.id]}
              </button>
            ))}
          </div>
        </>
      )}

      {tela.tipo === 'modo' && (
        <>
          <h2>{TEXTOS.quizzes[tela.quizId]}</h2>
          <p>{TEXTOS.escolhaModo}</p>
          <div className="lista-botoes">
            {MODOS.map(({ modo, rotulo }) => (
              <button key={modo} type="button" onClick={() => setTela({ tipo: 'jogo', quizId: tela.quizId, modo })}>
                {rotulo}
                <small> — {textoRecorde(tela.quizId, modo)}</small>
              </button>
            ))}
            <button type="button" onClick={() => setTela({ tipo: 'inicio' })}>
              {TEXTOS.voltar}
            </button>
          </div>
        </>
      )}

      {tela.tipo === 'jogo' && (
        <>
          <div className="cabecalho-jogo">
            <button type="button" onClick={() => setTela({ tipo: 'modo', quizId: tela.quizId })}>
              {TEXTOS.voltar}
            </button>
            <strong>
              {TEXTOS.quizzes[tela.quizId]} · {textoRecorde(tela.quizId, tela.modo)}
            </strong>
          </div>
          {tela.modo === 'clicar' ? (
            <ClickGame
              key={`c-${tela.quizId}`}
              features={featuresDe(tela.quizId)}
              enquadramento={enquadramentoDe(tela.quizId)}
              onFim={(ms) => {
                registrarRecorde(tela.quizId, tela.modo, ms)
                setVersaoRecordes((v) => v + 1)
              }}
            />
          ) : (
            <TypeGame
              key={`d-${tela.quizId}`}
              features={featuresDe(tela.quizId)}
              enquadramento={enquadramentoDe(tela.quizId)}
              onFim={(ms) => {
                registrarRecorde(tela.quizId, tela.modo, ms)
                setVersaoRecordes((v) => v + 1)
              }}
            />
          )}
        </>
      )}
    </main>
  )
}
