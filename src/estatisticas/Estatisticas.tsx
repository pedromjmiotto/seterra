import { useState } from 'react'
import { lerEstatisticas, conquistas, CONQUISTAS, precisao } from '../game/estatisticas'
import { diasFeitos } from '../game/diario'
import { formatarTempo } from '../game/tempo'
import { IDIOMA, LOCALE_NUMEROS, TEXTOS } from '../textos'
import { CabecalhoTela } from '../components/Cabecalho'
import { IconeInicio } from '../components/IconesInicio'
import { iconeQuiz } from '../components/icones'
import './Estatisticas.css'
import { useEsc } from '../components/useEsc'

// Faixa pelo percentual. A porcentagem aparece escrita, então a cor não é o único sinal.
const faixa = (p: number) => (p >= 90 ? 'alta' : p >= 60 ? 'media' : 'baixa')

// tituloDe: nome do quiz no idioma atual (vem do App, que conhece todos os quizzes).
export function Estatisticas({ tituloDe, onVoltar }: { tituloDe: (quizId: string) => string; onVoltar: () => void }) {
  const [aberta, setAberta] = useState<(typeof CONQUISTAS)[number] | null>(null)
  useEsc(aberta !== null, () => setAberta(null))
  const stats = lerEstatisticas()
  const ok = conquistas(stats, diasFeitos())
  const linhas = Object.entries(stats).filter(([, e]) => e.partidas > 0)
  // Em ordem alfabética, para achar um quiz sem ler a lista toda.
  const quizzes = linhas
    .map(([chave, e]) => {
      const corte = chave.lastIndexOf(':')
      const quizId = chave.slice(0, corte)
      return { chave, e, quizId, titulo: `${tituloDe(quizId)} · ${chave.slice(corte + 1) === 'clicar' ? TEXTOS.modoClicar : TEXTOS.modoDigitar}` }
    })
    .sort((a, b) => a.titulo.localeCompare(b.titulo, IDIOMA))
  const partidas = linhas.reduce((soma, [, e]) => soma + e.partidas, 0)
  const acertos = linhas.reduce((soma, [, e]) => soma + e.acertos, 0)
  const total = linhas.reduce((soma, [, e]) => soma + e.total, 0)
  const precisaoMedia = total === 0 ? 0 : Math.floor((acertos / total) * 100 + 1e-9)

  return (
    <section className="estatisticas">
      <CabecalhoTela titulo={TEXTOS.estatisticas} icone={<IconeInicio nome="grafico" />} onVoltar={onVoltar} />

      {linhas.length === 0 ? (
        <p className="vazio">{TEXTOS.semEstatisticas}</p>
      ) : (
        <>
          <div className="resumo">
            <div className="cartao-numero">
              <span className="numero">{partidas.toLocaleString(LOCALE_NUMEROS)}</span>
              <span className="rotulo">{TEXTOS.partidasTotal}</span>
            </div>
            <div className="cartao-numero">
              <span className="numero">{precisaoMedia}%</span>
              <span className="rotulo">{TEXTOS.mediaPrecisao}</span>
            </div>
            <div className="cartao-numero">
              <span className="numero">{ok.size}/{CONQUISTAS.length}</span>
              <span className="rotulo">{TEXTOS.conquistas}</span>
            </div>
          </div>

          <div className="colunas">
            <section className="painel">
              <h2>{TEXTOS.seusQuizzes}</h2>
              <ul className="lista-quizzes">
                {quizzes.map(({ chave, e, quizId, titulo }) => {
                  const pct = Math.floor(precisao(e) * 100 + 1e-9)
                  return (
                    <li key={chave} className="linha-quiz">
                      <span className="icone" aria-hidden="true">
                        {iconeQuiz(quizId)}
                      </span>
                      <div className="corpo">
                        <p className="titulo">
                          {titulo}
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
                  <li key={c}>
                    <button type="button" className={ok.has(c) ? 'conquista ok' : 'conquista'} onClick={() => setAberta(c)}>
                      <span className="selo" aria-hidden="true">
                        {ok.has(c) ? '✓' : '○'}
                      </span>
                      <strong>{TEXTOS.conquistasNomes[c]}</strong>
                    </button>
                  </li>
                ))}
              </ul>
              {aberta && (
                <div className="conquista-fundo" onClick={() => setAberta(null)}>
                  <div className={ok.has(aberta) ? 'conquista-caixa conquista ok' : 'conquista-caixa conquista'} role="dialog" aria-modal="true" onClick={(e) => e.stopPropagation()}>
                    <span className="selo" aria-hidden="true">
                      {ok.has(aberta) ? '✓' : '○'}
                    </span>
                    <strong>{TEXTOS.conquistasNomes[aberta]}</strong>
                    <small>{TEXTOS.conquistasDicas[aberta]}</small>
                  </div>
                </div>
              )}
            </section>
          </div>
        </>
      )}
    </section>
  )
}
