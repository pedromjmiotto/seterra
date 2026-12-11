import { lerEstatisticas, conquistas, CONQUISTAS, precisao } from '../game/estatisticas'
import { lerDiario } from '../game/diario'
import { formatarTempo } from '../game/tempo'
import { TEXTOS } from '../textos'

// tituloDe: nome do quiz no idioma atual (vem do App, que conhece todos os quizzes).
export function Estatisticas({ tituloDe, onVoltar }: { tituloDe: (quizId: string) => string; onVoltar: () => void }) {
  const stats = lerEstatisticas()
  const ok = conquistas(stats, Object.keys(lerDiario()).length > 0)
  const linhas = Object.entries(stats).filter(([, e]) => e.partidas > 0)
  return (
    <section className="lista-botoes">
      <h2>{TEXTOS.estatisticas}</h2>
      {linhas.length === 0 && <p>{TEXTOS.semEstatisticas}</p>}
      {linhas.map(([chave, e]) => {
        const corte = chave.lastIndexOf(':')
        const quizId = chave.slice(0, corte)
        const modo = chave.slice(corte + 1)
        return (
          <article key={chave}>
            <h3>
              {tituloDe(quizId)} · {modo === 'clicar' ? TEXTOS.modoClicar : TEXTOS.modoDigitar}
            </h3>
            <p>
              {TEXTOS.partidas(e.partidas)} · {TEXTOS.precisao} {Math.round(precisao(e) * 100)}%
              {e.melhorTempo !== null && (
                <>
                  {' '}
                  · {TEXTOS.melhorTempo} {formatarTempo(e.melhorTempo)}
                </>
              )}
            </p>
          </article>
        )
      })}
      <h2>{TEXTOS.conquistas}</h2>
      <ul>
        {CONQUISTAS.map((c) => (
          <li key={c}>
            <span className="sinal" aria-hidden="true">
              {ok.has(c) ? '✓' : '○'}
            </span>
            {TEXTOS.conquistasNomes[c]}
          </li>
        ))}
      </ul>
      <button type="button" onClick={onVoltar}>
        {TEXTOS.voltar}
      </button>
    </section>
  )
}
