// Página temporária para teste visual dos quizzes e dos modos de jogo. Não é o jogo.
import { useEffect, useState } from 'react'
import { GeoMap, type Enquadramento } from '../components/GeoMap'
import { carregarEstados, carregarPaises, type Item } from '../data/geo'
import { QUIZZES } from '../data/quizzes'
import { TEXTOS } from '../textos'
import { ClickGame } from '../game/ClickGame'
import { TypeGame } from '../game/TypeGame'

type Modo = 'clicar' | 'digitar'

export default function PaginaDev() {
  const [dados, setDados] = useState<{ paises: Item[]; estados: Item[] } | null>(null)
  const [ultimo, setUltimo] = useState('nenhum')
  const [jogando, setJogando] = useState<{ modo: Modo; quizId: string } | null>(null)

  useEffect(() => {
    Promise.all([carregarPaises(), carregarEstados()]).then(([paises, estados]) =>
      setDados({ paises, estados }),
    )
  }, [])

  if (!dados) return <p>Carregando dados…</p>

  const featuresDe = (quizId: string) => {
    const quiz = QUIZZES.find((q) => q.id === quizId)!
    const base = quizId === 'estados-eua' ? dados.estados : dados.paises
    return base.filter((f) => quiz.itens.includes(f.id))
  }
  const enquadramentoDe = (quizId: string): Enquadramento => (quizId === 'estados-eua' ? 'identidade' : 'mundo')

  return (
    <main style={{ padding: 16, fontFamily: 'system-ui, sans-serif' }}>
      <h1>Página de teste (dev)</h1>
      <p>Último clique: {ultimo}</p>
      {QUIZZES.map((q) => (
        <p key={q.id}>
          {TEXTOS.quizzes[q.id]}:{' '}
          <button type="button" onClick={() => setJogando({ modo: 'clicar', quizId: q.id })}>
            Modo clicar
          </button>{' '}
          <button type="button" onClick={() => setJogando({ modo: 'digitar', quizId: q.id })}>
            Modo digitar
          </button>
        </p>
      ))}
      <p>
        <button type="button" onClick={() => setJogando(null)}>
          Fechar jogo
        </button>
      </p>
      {jogando?.modo === 'clicar' && (
        <ClickGame
          key={`c-${jogando.quizId}`}
          features={featuresDe(jogando.quizId)}
          enquadramento={enquadramentoDe(jogando.quizId)}
        />
      )}
      {jogando?.modo === 'digitar' && (
        <TypeGame
          key={`d-${jogando.quizId}`}
          features={featuresDe(jogando.quizId)}
          enquadramento={enquadramentoDe(jogando.quizId)}
        />
      )}
      {QUIZZES.map((q) => (
        <section key={q.id}>
          <h2>{TEXTOS.quizzes[q.id]}</h2>
          <GeoMap
            features={featuresDe(q.id)}
            enquadramento={enquadramentoDe(q.id)}
            onClique={(id) => setUltimo(`${q.id}: ${id}`)}
          />
        </section>
      ))}
    </main>
  )
}
