// Página temporária para teste visual dos quizzes. Não é o jogo.
import { useEffect, useState } from 'react'
import { GeoMap } from '../components/GeoMap'
import { carregarEstados, carregarPaises, type Item } from '../data/geo'
import { QUIZZES } from '../data/quizzes'

export default function PaginaDev() {
  const [dados, setDados] = useState<{ paises: Item[]; estados: Item[] } | null>(null)
  const [ultimo, setUltimo] = useState('nenhum')

  useEffect(() => {
    Promise.all([carregarPaises(), carregarEstados()]).then(([paises, estados]) =>
      setDados({ paises, estados }),
    )
  }, [])

  if (!dados) return <p>Carregando dados…</p>

  return (
    <main style={{ padding: 16, fontFamily: 'system-ui, sans-serif' }}>
      <h1>Página de teste (dev)</h1>
      <p>Último clique: {ultimo}</p>
      {QUIZZES.map((q) => {
        const base = q.id === 'estados-eua' ? dados.estados : dados.paises
        const features = base.filter((f) => q.itens.includes(f.id))
        return (
          <section key={q.id}>
            <h2>{q.titulo}</h2>
            <GeoMap
              features={features}
              enquadramento={q.id === 'estados-eua' ? 'identidade' : 'mundo'}
              onClique={(id) => setUltimo(`${q.id}: ${id}`)}
            />
          </section>
        )
      })}
    </main>
  )
}
