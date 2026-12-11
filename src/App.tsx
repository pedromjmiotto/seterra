import { useEffect, useState } from 'react'
import { carregarEstados, carregarEstadosLonLat, carregarPaises, type Item } from './data/geo'
import { DominioEua } from './dominio/DominioEua'
import { Perguntas } from './perguntas/Perguntas'
import { Estudo } from './estudo/Estudo'
import { QUIZZES } from './data/quizzes'
import { CONTINENTES, QUIZ_MUNDO, pontosDe, type QuizMundo } from './data/quizzesMundo'
import PaginaDev from './dev/PaginaDev'
import { ClickGame } from './game/ClickGame'
import { TypeGame } from './game/TypeGame'
import { lerRecorde, registrarRecorde, type Modo } from './game/recordes'
import { formatarTempo } from './game/tempo'
import type { Dificuldade, Enquadramento, Ponto } from './components/GeoMap'
import { TEXTOS } from './textos'

type Tela =
  | { tipo: 'inicio' }
  | { tipo: 'mundo' }
  | { tipo: 'dominio' }
  | { tipo: 'perguntas' }
  | { tipo: 'estudo' }
  | { tipo: 'continente'; nome: string }
  | { tipo: 'modo'; quizId: string; pai: Tela }
  | { tipo: 'jogo'; quizId: string; modo: Modo; pai: Tela }

const DIFICULDADES: Dificuldade[] = ['fronteiras', 'sem-fronteiras', 'sem-pistas']

const MODOS: { modo: Modo; rotulo: string }[] = [
  { modo: 'clicar', rotulo: TEXTOS.modoClicar },
  { modo: 'digitar', rotulo: TEXTOS.modoDigitar },
]

const QUIZZES_MUNDO: QuizMundo[] = [QUIZ_MUNDO, ...CONTINENTES.flatMap((c) => [c.quiz, ...c.subregioes])]

// Dados de um quiz, do quiz base (estados/países da Parte 1) ou de um quiz do mundo.
function infoQuiz(quizId: string): { titulo: string; itens: string[]; estados: boolean; centro?: [number, number]; pontos: Ponto[] } {
  const base = QUIZZES.find((q) => q.id === quizId)
  if (base) return { titulo: TEXTOS.quizzes[quizId], itens: base.itens, estados: quizId === 'estados-eua', pontos: [] }
  const m = QUIZZES_MUNDO.find((q) => q.id === quizId)!
  return { titulo: m.titulo, itens: m.itens, estados: false, centro: m.centro, pontos: pontosDe(m) }
}

function textoRecorde(quizId: string, modo: Modo): string {
  const r = lerRecorde(quizId, modo)
  return `${TEXTOS.recorde}: ${r === null ? TEXTOS.semRecorde : formatarTempo(r)}`
}

export default function App() {
  if (window.location.pathname === '/dev') return <PaginaDev />
  return <Jogo />
}

function Jogo() {
  const [dados, setDados] = useState<{ paises: Item[]; estados: Item[]; estadosLonLat: Item[] } | null>(null)
  const [erro, setErro] = useState(false)
  const [tela, setTela] = useState<Tela>({ tipo: 'inicio' })
  const [dificuldade, setDificuldade] = useState<Dificuldade>('fronteiras')
  // Força nova leitura dos recordes depois de uma partida.
  const [, setVersaoRecordes] = useState(0)

  useEffect(() => {
    Promise.all([carregarPaises(), carregarEstados(), carregarEstadosLonLat()])
      .then(([paises, estados, estadosLonLat]) => setDados({ paises, estados, estadosLonLat }))
      .catch(() => setErro(true))
  }, [])

  if (erro) return <p className="app">{TEXTOS.erroDados}</p>
  if (!dados) return <p className="app">{TEXTOS.carregando}</p>

  const abrir = (quizId: string, pai: Tela) => setTela({ tipo: 'modo', quizId, pai })
  const botao = (rotulo: string, aoClicar: () => void) => (
    <button key={rotulo} type="button" onClick={aoClicar}>
      {rotulo}
    </button>
  )

  return (
    <main className="app">
      {tela.tipo === 'inicio' && (
        <>
          <h1>{TEXTOS.titulo}</h1>
          <h2>{TEXTOS.escolhaQuiz}</h2>
          <div className="lista-botoes">
            {QUIZZES.map((q) => botao(TEXTOS.quizzes[q.id], () => abrir(q.id, tela)))}
            {botao(TEXTOS.mundo, () => setTela({ tipo: 'mundo' }))}
            {botao(TEXTOS.dominioEua, () => setTela({ tipo: 'dominio' }))}
            {botao(TEXTOS.perguntasTitulo, () => setTela({ tipo: 'perguntas' }))}
            {botao(TEXTOS.modoEstudo, () => setTela({ tipo: 'estudo' }))}
          </div>
        </>
      )}

      {tela.tipo === 'dominio' && (
        <DominioEua estados={dados.estadosLonLat} onVoltar={() => setTela({ tipo: 'inicio' })} />
      )}

      {tela.tipo === 'perguntas' && <Perguntas onVoltar={() => setTela({ tipo: 'inicio' })} />}

      {tela.tipo === 'estudo' && <Estudo paises={dados.paises} onVoltar={() => setTela({ tipo: 'inicio' })} />}

      {tela.tipo === 'mundo' && (
        <>
          <h2>{TEXTOS.mundo}</h2>
          <p>{TEXTOS.escolhaContinente}</p>
          <div className="lista-botoes">
            {botao(TEXTOS.mundoInteiro, () => abrir(QUIZ_MUNDO.id, tela))}
            {CONTINENTES.map((c) => botao(c.nome, () => setTela({ tipo: 'continente', nome: c.nome })))}
            {botao(TEXTOS.voltar, () => setTela({ tipo: 'inicio' }))}
          </div>
        </>
      )}

      {tela.tipo === 'continente' && (() => {
        const c = CONTINENTES.find((x) => x.nome === tela.nome)!
        const eu: Tela = tela
        return (
          <>
            <h2>{c.nome}</h2>
            <p>{TEXTOS.escolhaSubregiao}</p>
            <div className="lista-botoes">
              {botao(c.quiz.titulo, () => abrir(c.quiz.id, eu))}
              {c.subregioes.map((s) => botao(s.titulo, () => abrir(s.id, eu)))}
              {botao(TEXTOS.voltar, () => setTela({ tipo: 'mundo' }))}
            </div>
          </>
        )
      })()}

      {tela.tipo === 'modo' && (
        <>
          <h2>{infoQuiz(tela.quizId).titulo}</h2>
          <p>{TEXTOS.dificuldade}</p>
          <div className="lista-botoes">
            {DIFICULDADES.map((d) => (
              <button key={d} type="button" className={d === dificuldade ? 'ativo' : ''} onClick={() => setDificuldade(d)}>
                {TEXTOS.dificuldades[d]}
              </button>
            ))}
          </div>
          <p>{TEXTOS.escolhaModo}</p>
          <div className="lista-botoes">
            {MODOS.map(({ modo, rotulo }) => (
              <button
                key={modo}
                type="button"
                onClick={() => setTela({ tipo: 'jogo', quizId: tela.quizId, modo, pai: tela.pai })}
              >
                {rotulo}
                <small> — {textoRecorde(tela.quizId, modo)}</small>
              </button>
            ))}
            <button type="button" onClick={() => setTela(tela.pai)}>
              {TEXTOS.voltar}
            </button>
          </div>
        </>
      )}

      {tela.tipo === 'jogo' && (() => {
        const info = infoQuiz(tela.quizId)
        const features = (info.estados ? dados.estados : dados.paises).filter((f) => info.itens.includes(f.id))
        const enquadramento: Enquadramento = info.estados ? 'identidade' : 'mundo'
        // Só partida concluída conta como recorde; desistir no modo digitar não grava tempo.
        const aoFim = (ms: number, _acertos: number, completo: boolean) => {
          if (completo) registrarRecorde(tela.quizId, tela.modo, ms)
          setVersaoRecordes((v) => v + 1)
        }
        return (
          <>
            <div className="cabecalho-jogo">
              <button type="button" onClick={() => setTela({ tipo: 'modo', quizId: tela.quizId, pai: tela.pai })}>
                {TEXTOS.voltar}
              </button>
              <strong>
                {info.titulo} · {textoRecorde(tela.quizId, tela.modo)}
              </strong>
            </div>
            {tela.modo === 'clicar' ? (
              <ClickGame
                key={`c-${tela.quizId}`}
                features={features}
                enquadramento={enquadramento}
                centro={info.centro}
                pontos={info.pontos}
                dificuldade={dificuldade}
                onFim={aoFim}
              />
            ) : (
              <TypeGame
                key={`d-${tela.quizId}`}
                features={features}
                enquadramento={enquadramento}
                centro={info.centro}
                pontos={info.pontos}
                dificuldade={dificuldade}
                onFim={aoFim}
              />
            )}
          </>
        )
      })()}
    </main>
  )
}
