import { lerEstatisticas, conquistas, CONQUISTAS, precisao } from '../game/estatisticas'
import { lerDiario } from '../game/diario'
import { formatarTempo } from '../game/tempo'
import { TEXTOS } from '../textos'
import './Estatisticas.css'

// Ícone de globo, o mesmo para todos os quizzes: a cor e a barra dizem o desempenho.
function Globo() {
  return (
    <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.8">
      <circle cx="12" cy="12" r="9" />
      <ellipse cx="12" cy="12" rx="4" ry="9" />
      <path d="M3 12h18" />
    </svg>
  )
}

// Faixa pelo percentual. A porcentagem aparece escrita, então a cor não é o único sinal.
const faixa = (p: number) => (p >= 90 ? 'alta' : p >= 60 ? 'media' : 'baixa')

// tituloDe: nome do quiz no idioma atual (vem do App, que conhece todos os quizzes).
export function Estatisticas({ tituloDe, onVoltar }: { tituloDe: (quizId: string) => string; onVoltar: () => void }) {
  const stats = lerEstatisticas()
  const ok = conquistas(stats, Object.keys(lerDiario()).length > 0)
  const linhas = Object.entries(stats).filter(([, e]) => e.partidas > 0)
  const partidas = linhas.reduce((soma, [, e]) => soma + e.partidas, 0)
  const acertos = linhas.reduce((soma, [, e]) => soma + e.acertos, 0)
  const total = linhas.reduce((soma, [, e]) => soma + e.total, 0)
  const precisaoMedia = total === 0 ? 0 : Math.round((acertos / total) * 100)

  return (
    <section className="estatisticas">
      <header className="hero hero-compacto">
        <button type="button" className="botao-voltar" onClick={onVoltar} aria-label={TEXTOS.voltar}>
          ←
        </button>
        <h1>{TEXTOS.estatisticas}</h1>
      </header>

      {linhas.length === 0 ? (
        <p className="vazio">{TEXTOS.semEstatisticas}</p>
      ) : (
        <>
          <div className="resumo">
            <div className="cartao-numero">
              <span className="numero">{partidas}</span>
              <span className="rotulo">{TEXTOS.partidasTotal}</span>
            </div>
            <div className="cartao-numero">
              <span className="numero">{precisaoMedia}%</span>
              <span className="rotulo">{TEXTOS.mediaPrecisao}</span>
            </div>
            <div className="cartao-numero">
              <span className="numero">{ok.size}</span>
              <span className="rotulo">{TEXTOS.conquistasDe(ok.size, CONQUISTAS.length)}</span>
            </div>
          </div>

          <div className="colunas">
            <section className="painel">
              <h2>{TEXTOS.seusQuizzes}</h2>
              <ul className="lista-quizzes">
                {linhas.map(([chave, e]) => {
                  const corte = chave.lastIndexOf(':')
                  const quizId = chave.slice(0, corte)
                  const modo = chave.slice(corte + 1)
                  const pct = Math.round(precisao(e) * 100)
                  return (
                    <li key={chave} className="linha-quiz">
                      <span className="icone">
                        <Globo />
                      </span>
                      <div className="corpo">
                        <p className="titulo">
                          {tituloDe(quizId)} · {modo === 'clicar' ? TEXTOS.modoClicar : TEXTOS.modoDigitar}
                        </p>
                        <div className="barra" role="progressbar" aria-label={TEXTOS.precisao} aria-valuemin={0} aria-valuemax={100} aria-valuenow={pct}>
                          <span className={`faixa-${faixa(pct)}`} style={{ width: `${pct}%` }} />
                        </div>
                        <p className="meta">
                          {TEXTOS.partidas(e.partidas)}
                          {e.melhorTempo !== null && <> · {TEXTOS.melhorTempo} {formatarTempo(e.melhorTempo)}</>}
                        </p>
                      </div>
                      <span className="percentual">{pct}%</span>
                    </li>
                  )
                })}
              </ul>
            </section>

            <section className="painel">
              <h2>{TEXTOS.conquistas}</h2>
              <ul className="conquistas">
                {CONQUISTAS.map((c) => (
                  <li key={c} className={ok.has(c) ? 'conquista ok' : 'conquista'}>
                    <span className="selo" aria-hidden="true">
                      {ok.has(c) ? '✓' : '○'}
                    </span>
                    {TEXTOS.conquistasNomes[c]}
                  </li>
                ))}
              </ul>
            </section>
          </div>
        </>
      )}
    </section>
  )
}
