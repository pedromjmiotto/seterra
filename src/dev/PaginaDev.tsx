// Página temporária para teste visual dos quizzes e do modo clicar. Não é o jogo.
import { useEffect, useState } from 'react'
import { GeoMap, type Enquadramento } from '../components/GeoMap'
import { carregarEstados, carregarPaises, type Item } from '../data/geo'
import { QUIZZES } from '../data/quizzes'
import { ClickGame } from '../game/ClickGame'

export default function PaginaDev() {
  const [dados, setDados] = useState<{ paises: Item[]; estados: Item[] } | null>(null)
  const [ultimo, setUltimo] = useState('nenhum')
  const [jogando, setJogando] = useState<string | null>(null)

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
      <p>
        Modo clicar:{' '}
        {QUIZZES.map((q) => (
          <button key={q.id} type="button" onClick={() => setJogando(q.id)} style={{ marginRight: 8 }}>
            {q.titulo}
          </button>
        ))}
        <button type="button" onClick={() => setJogando(null)}>
          Fechar
        </button>
      </p>
      {jogando && (
        <ClickGame key={jogando} features={featuresDe(jogando)} enquadramento={enquadramentoDe(jogando)} />
      )}
      {QUIZZES.map((q) => (
        <section key={q.id}>
          <h2>{q.titulo}</h2>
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
