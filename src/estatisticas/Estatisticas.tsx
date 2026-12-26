import { useState } from 'react'
import { lerEstatisticas, precisao, tempoJogado, todasAsConquistas, type ItemConquista, type Meta } from '../game/estatisticas'
import { CATALOGO, CATEGORIAS, feitosDe, quizzesFeitos, TOTAL_QUIZZES, type Categoria } from '../game/catalogo'
import { diasFeitos } from '../game/diario'
import { formatarDuracao, formatarTempo } from '../game/tempo'
import { IDIOMA, LOCALE_NUMEROS, TEXTOS } from '../textos'
import { AosPoucos } from '../components/AosPoucos'
import { Abas } from '../components/Abas'
import { Medalha, nomeDoNivel } from '../components/Nivel'
import { DEGRAUS, degrauDe, medalhaDe, pontosDeNivel } from '../game/nivel'
import { CabecalhoTela } from '../components/Cabecalho'
import { IconeInicio, type NomeIcone } from '../components/IconesInicio'
import { iconeQuiz } from '../components/icones'
import './Estatisticas.css'

// Faixa pelo percentual. A porcentagem aparece escrita, então a cor não é o único sinal.
const faixa = (p: number) => (p >= 90 ? 'alta' : p >= 60 ? 'media' : 'baixa')
const numero = (n: number) => n.toLocaleString(LOCALE_NUMEROS)
const ICONES: Record<Categoria, NomeIcone> = { mapas: 'globo', estados: 'mapa', capitais: 'predio', cidades: 'marcador', bandeiras: 'bandeira', extras: 'quebraCabeca' }
const nomesCategorias = (): Record<Categoria, string> => ({
  mapas: TEXTOS.modoPaises,
  estados: TEXTOS.modoEstados,
  capitais: TEXTOS.treinoCapitais,
  cidades: TEXTOS.quizCidades,
  bandeiras: TEXTOS.treinoBandeiras,
  extras: TEXTOS.extras.titulo,
})

function nomeMeta(id: Meta, meta: number): string {
  const n = numero(meta)
  if (id === 'horas') return `${TEXTOS.tempoJogado}: ${n} h`
  const rotulo = { partidas: TEXTOS.partidasTotal, quizzes: TEXTOS.quizzesFeitos, perfeitas: TEXTOS.partidasPerfeitas, acertos: TEXTOS.acertos, dias: TEXTOS.diasSeguidos }
  return `${id in rotulo ? rotulo[id as keyof typeof rotulo] : `${TEXTOS.quizzesFeitos} · ${nomesCategorias()[id as Categoria]}`}: ${n}`
}

function Barra({ nome, parte }: { nome: string; parte: number }) {
  return (
    <div className="barra" role="progressbar" aria-label={nome} aria-valuemin={0} aria-valuemax={100} aria-valuenow={Math.floor(parte * 100)}>
      <span className="faixa-alta" style={{ width: `${parte * 100}%` }} />
    </div>
  )
}

function LinhaConquista({ c, tituloDe }: { c: ItemConquista; tituloDe: (quizId: string) => string }) {
  const nome = c.tipo === 'classica' ? TEXTOS.conquistasNomes[c.id] : c.tipo === 'quiz' ? `${TEXTOS.completar}: ${tituloDe(c.id)}` : nomeMeta(c.id, c.meta)
  return (
    <li className={c.feita ? 'conquista ok' : 'conquista'}>
      <span className="selo" aria-hidden="true">{c.feita ? '✓' : '○'}</span>
      <div className="corpo">
        <strong>{nome}</strong>
        {c.tipo === 'classica' && <small>{TEXTOS.conquistasDicas[c.id]}</small>}
        {c.tipo === 'meta' && !c.feita && (
          <>
            <Barra nome={nome} parte={Math.min(1, c.valor / c.meta)} />
            <small>{TEXTOS.deTotal(numero(c.valor), numero(c.meta))}</small>
          </>
        )}
      </div>
    </li>
  )
}

// tituloDe: nome do quiz no idioma atual (vem do App, que conhece todos os quizzes).
export function Estatisticas({ tituloDe, onVoltar, onJogar }: { tituloDe: (quizId: string) => string; onVoltar: () => void; onJogar: () => void }) {
  const [aba, setAba] = useState<'resumo' | 'quizzes' | 'conquistas'>('resumo')
  const stats = lerEstatisticas()
  const lista = todasAsConquistas(stats, diasFeitos())
  const ganhas = lista.filter((c) => c.feita)
  // As mais perto de sair: primeiro as que já têm caminho andado.
  const perto = (c: ItemConquista) => (c.tipo === 'meta' ? c.valor / c.meta : 0)
  const proximas = lista.filter((c) => !c.feita).sort((a, b) => perto(b) - perto(a)).slice(0, 3)
  const feitos = quizzesFeitos(stats)
  const totalFeitos = CATEGORIAS.reduce((n, c) => n + feitosDe(c, feitos), 0)
  const pontos = pontosDeNivel(stats)
  const degrau = degrauDe(pontos)
  const nomes = nomesCategorias()
  const linhas = Object.entries(stats).filter(([, e]) => e.partidas > 0)
  // Em ordem alfabética, para achar um quiz sem ler a lista toda. Só com a aba aberta: centenas de quizzes atrasavam o toque nas outras.
  const { compare } = new Intl.Collator(IDIOMA)
  const quizzes = (aba === 'quizzes' ? linhas : [])
    .map(([chave, e]) => {
      const corte = chave.lastIndexOf(':')
      const quizId = chave.slice(0, corte)
      // Quizzes de perguntas têm um jeito só de jogar.
      const modo = /^(extra|perg|bandeiras):/.test(quizId) ? '' : ` · ${chave.slice(corte + 1) === 'clicar' ? TEXTOS.modoClicar : TEXTOS.modoDigitar}`
      return { chave, e, quizId, titulo: tituloDe(quizId) + modo }
    })
    .sort((a, b) => compare(a.titulo, b.titulo))
  const partidas = linhas.reduce((soma, [, e]) => soma + e.partidas, 0)
  const acertos = linhas.reduce((soma, [, e]) => soma + e.acertos, 0)
  const total = linhas.reduce((soma, [, e]) => soma + e.total, 0)
  const precisaoMedia = total === 0 ? 0 : Math.floor((acertos / total) * 100 + 1e-9)

  return (
    <section className="estatisticas">
      <CabecalhoTela titulo={TEXTOS.estatisticas} icone={<IconeInicio nome="grafico" />} onVoltar={onVoltar} />
      <Abas
        ativa={aba}
        onMudar={setAba}
        abas={[
          { id: 'resumo', nome: TEXTOS.resumo, icone: 'grafico' },
          { id: 'quizzes', nome: TEXTOS.seusQuizzes, icone: 'treino' },
          { id: 'conquistas', nome: TEXTOS.conquistas, icone: 'trofeu' },
        ]}
      />

      {linhas.length === 0 && aba !== 'conquistas' && (
        <div className="lista-botoes convite">
          <p className="vazio">{TEXTOS.semEstatisticas}</p>
          <button type="button" className="botao-comecar" onClick={onJogar}>{TEXTOS.comecar}</button>
        </div>
      )}

      {aba === 'resumo' && (
        <>
          <div className="resumo">
            <div className="cartao-numero largo cartao-nivel">
              {degrau >= 0 && <Medalha degrau={degrau} />}
              <div>
                {degrau >= 0 && <span className="rotulo">{TEXTOS.nivelSeu}</span>}
                {degrau >= 0 && <span className="numero">{nomeDoNivel(degrau)}</span>}
                {degrau + 1 < DEGRAUS.length && (
                  <>
                    <Barra nome={TEXTOS.nivelProximo} parte={pontos / DEGRAUS[degrau + 1]} />
                    <span className="rotulo">{TEXTOS.nivelProximo}: {nomeDoNivel(degrau + 1)} · {TEXTOS.deTotal(numero(pontos), numero(DEGRAUS[degrau + 1]))}</span>
                  </>
                )}
              </div>
            </div>
            <div className="cartao-numero largo">
              <span className="rotulo">{TEXTOS.quizzesFeitos}</span>
              <span className="numero">{TEXTOS.deTotal(numero(totalFeitos), numero(TOTAL_QUIZZES))}</span>
              <Barra nome={TEXTOS.quizzesFeitos} parte={totalFeitos / TOTAL_QUIZZES} />
            </div>
            <div className="cartao-numero">
              <span className="numero">{precisaoMedia}%</span>
              <span className="rotulo">{TEXTOS.mediaPrecisao}</span>
            </div>
            <div className="cartao-numero">
              <span className="numero">{formatarDuracao(tempoJogado(stats))}</span>
              <span className="rotulo">{TEXTOS.tempoJogado}</span>
            </div>
            <div className="cartao-numero">
              <span className="numero">{numero(partidas)}</span>
              <span className="rotulo">{TEXTOS.partidasTotal}</span>
            </div>
            <div className="cartao-numero">
              <span className="numero">{numero(acertos)}</span>
              <span className="rotulo">{TEXTOS.acertos}</span>
            </div>
          </div>
          <section className="painel painel-niveis">
            <p>{TEXTOS.nivelRegra}</p>
            <ul className="degraus">
              {TEXTOS.niveis.map((nome, i) => (
                <li key={nome} className={i <= medalhaDe(degrau) ? undefined : 'falta'}>
                  <Medalha degrau={i * 3 + 2} />
                  <span>{nome}</span>
                  <small>{numero(DEGRAUS[i * 3])}+</small>
                </li>
              ))}
            </ul>
          </section>
          <div className="colunas">
            <section className="painel">
              <h2>{TEXTOS.quizzesFeitos}</h2>
              <ul className="categorias">
                {CATEGORIAS.map((c) => {
                  const n = feitosDe(c, feitos)
                  return (
                    <li key={c}>
                      <IconeInicio nome={ICONES[c]} />
                      <span>{nomes[c]}</span>
                      <b>{numero(n)}/{numero(CATALOGO[c].length)}</b>
                      <Barra nome={nomes[c]} parte={n / CATALOGO[c].length} />
                    </li>
                  )
                })}
              </ul>
            </section>
            <section className="painel">
              <h2>{TEXTOS.conquistas} <small>{ganhas.length}/{lista.length}</small></h2>
              <ul className="conquistas">
                {proximas.map((c) => <LinhaConquista key={`${c.id}${c.tipo === 'meta' ? c.meta : ''}`} c={c} tituloDe={tituloDe} />)}
              </ul>
              <button type="button" className="ver-todas" onClick={() => { setAba('conquistas'); scrollTo(0, 0) }}>{TEXTOS.verLista}</button>
            </section>
          </div>
        </>
      )}

      {aba === 'quizzes' && linhas.length > 0 && (
        <ul className="lista-quizzes">
          <AosPoucos>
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
          </AosPoucos>
        </ul>
      )}

      {aba === 'conquistas' && (
        <>
          <div className="conquistas-topo">
            <span className="numero">{TEXTOS.deTotal(numero(ganhas.length), numero(lista.length))}</span>
            <Barra nome={TEXTOS.conquistas} parte={ganhas.length / lista.length} />
          </div>
          <ul className="conquistas todas">
            <AosPoucos>{[...ganhas, ...lista.filter((c) => !c.feita)].map((c) => <LinhaConquista key={`${c.id}${c.tipo === 'meta' ? c.meta : ''}`} c={c} tituloDe={tituloDe} />)}</AosPoucos>
          </ul>
        </>
      )}
    </section>
  )
}
