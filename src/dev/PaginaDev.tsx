// Página temporária para teste visual: sub-regiões do mundo e modos de jogo. Não é o jogo.
import { useEffect, useState } from 'react'
import { GeoMap, type Ponto } from '../components/GeoMap'
import { carregarEstadosLonLat, carregarPaises, type Item } from '../data/geo'
import mundo from '../data/world.json'
import enquadramentos from '../data/enquadramentos.json'
import semGeometria from '../data/semGeometria.json'
import { QUIZZES } from '../data/quizzes'
import { ClickGame } from '../game/ClickGame'
import { TypeGame } from '../game/TypeGame'
import { TEXTOS } from '../textos'

type Modo = 'clicar' | 'digitar'
type Subregiao = { nome: string; paises: { alpha2: string; nome: string }[] }
const subregioes = (mundo as { subregioes: Subregiao[] }[]).flatMap((c) => c.subregioes)

export default function PaginaDev() {
  const [dados, setDados] = useState<{ paises: Item[]; estados: Item[] } | null>(null)
  const [ultimo, setUltimo] = useState('nenhum')
  const [jogando, setJogando] = useState<{ modo: Modo; quizId: string } | null>(null)

  useEffect(() => {
    Promise.all([carregarPaises('pt'), carregarEstadosLonLat('pt')]).then(([paises, estados]) => setDados({ paises, estados }))
  }, [])

  if (!dados) return <p>Carregando dados…</p>

  const featuresDe = (quizId: string) => {
    const quiz = QUIZZES.find((q) => q.id === quizId)!
    const base = quizId === 'estados-eua' ? dados.estados : dados.paises
    return base.filter((f) => quiz.itens.includes(f.id))
  }

  return (
    <main style={{ padding: 16, fontFamily: 'system-ui, sans-serif' }}>
      <h1>Página de teste (dev)</h1>
      <p>Último clique: {ultimo}</p>
      {QUIZZES.map((q) => (
        <p key={q.id}>
          {TEXTOS.quizzes[q.id]}:{' '}
          <button type="button" onClick={() => setJogando({ modo: 'clicar', quizId: q.id })}>
            {TEXTOS.modoClicar}
          </button>{' '}
          <button type="button" onClick={() => setJogando({ modo: 'digitar', quizId: q.id })}>
            {TEXTOS.modoDigitar}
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
          onSair={() => setJogando(null)}
          features={featuresDe(jogando.quizId)}
          enquadramento={jogando.quizId === 'estados-eua' ? 'eua' : 'mundo'}
        />
      )}
      {jogando?.modo === 'digitar' && (
        <TypeGame
          key={`d-${jogando.quizId}`}
          onSair={() => setJogando(null)}
          features={featuresDe(jogando.quizId)}
          enquadramento={jogando.quizId === 'estados-eua' ? 'eua' : 'mundo'}
        />
      )}

      <h2>Sub-regiões</h2>
      {subregioes.map((s) => {
        const ids = new Set(s.paises.map((p) => p.alpha2))
        const features = dados.paises.filter((f) => ids.has(f.id))
        const pontos: Ponto[] = semGeometria
          .filter((p) => p.subregiao === s.nome && p.capital)
          .map((p) => ({ id: p.alpha2, nome: `${p.nome} (capital: ${p.capital!.nomePt})`, lon: p.capital!.lon, lat: p.capital!.lat }))
        const centro = (enquadramentos as Record<string, { centro: number[] }>)[s.nome].centro as [number, number]
        return (
          <section key={s.nome}>
            <h3>
              {s.nome} ({s.paises.length})
            </h3>
            <GeoMap features={features} enquadramento="mundo" centro={centro} pontos={pontos} onClique={(id) => setUltimo(`${s.nome}: ${id}`)} />
          </section>
        )
      })}

      <h2>Sem forma no mapa (marcador na capital)</h2>
      <ul>
        {semGeometria.map((p) => (
          <li key={p.alpha3}>
            {p.nome} — {p.subregiao} — capital: {p.capital ? p.capital.nomePt : 'inexistente'}
          </li>
        ))}
      </ul>
    </main>
  )
}
