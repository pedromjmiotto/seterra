import { lazy, Suspense, useEffect, useReducer, useState, type ReactNode } from 'react'
import FICHAS from '../data/fichasPaises.json'
import { nomeDoPais, nomesCapitais } from '../data/nomesPaises'
import { nomeRegiao } from '../data/nomesRegioes'
import { BANDEIRAS, PAISES } from '../data/paises'
import { diasDaSemana } from '../diario/semana'
import { chaveDia, completoNoDia, lerDiario } from '../game/diario'
import { lerEstatisticas } from '../game/estatisticas'
import { lerFavoritos } from '../game/favoritos'
import { DEGRAUS, degrauDe, pontosDeNivel } from '../game/nivel'
import { indiceDoDia } from '../game/paisDoDia'
import { lerRecentes } from '../game/recentes'
import { SALVOU } from '../game/salvar'
import { LOCALE_NUMEROS, TEXTOS } from '../textos'
import { IconeInicio } from './IconesInicio'
import { Medalha, nomeDoNivel } from './Nivel'
import './PainelLado.css'

const FichaDoPais = lazy(() => import('../estudo/Estudo').then((m) => ({ default: m.FichaDoPais })))

interface Props {
  existe: (id: string) => boolean
  semFavoritos: boolean
  titulo: (id: string) => string
  icone: (id: string) => ReactNode
  onQuiz: (id: string) => void
  onNivel: () => void
  onDiario: () => void
}

// Computador: ocupa o lado direito dos menus com o que já existe em outras telas, mais o país do dia e os últimos quizzes.
export function PainelLado({ existe, semFavoritos, titulo, icone, onQuiz, onNivel, onDiario }: Props) {
  const [, reler] = useReducer((n: number) => n + 1, 0)
  const [ficha, setFicha] = useState(false)
  useEffect(() => {
    window.addEventListener(SALVOU, reler)
    return () => window.removeEventListener(SALVOU, reler)
  }, [])

  const pontos = pontosDeNivel(lerEstatisticas())
  const degrau = degrauDe(pontos)
  const proximo = DEGRAUS[degrau + 1]

  const hoje = new Date()
  const diario = lerDiario()
  const feito = (d: Date) => !!diario[chaveDia(d)] && completoNoDia(diario[chaveDia(d)])
  const deHoje = diario[chaveDia(hoje)]
  const semana = diasDaSemana().map((nome, i) => ({ nome, data: new Date(hoje.getFullYear(), hoje.getMonth(), hoje.getDate() - hoje.getDay() + i) }))

  const pais = PAISES[indiceDoDia(hoje, PAISES.length)]
  const populacao = (FICHAS as unknown as Record<string, { populacao: number | null }>)[pais.alpha2]?.populacao

  const recentes = lerRecentes().filter(existe).slice(0, 3)
  const favoritos = lerFavoritos().filter((id) => existe(id) && !recentes.includes(id)).slice(0, 3)
  const quizzes = (nome: string, ids: string[]) =>
    ids.length > 0 && (
      <section className="painel-cartao">
        <h2>{nome}</h2>
        {ids.map((id) => (
          <button key={id} type="button" className="painel-quiz" onClick={() => onQuiz(id)}>
            <span className="icone-tile" aria-hidden="true">{icone(id)}</span>
            {titulo(id)}
          </button>
        ))}
      </section>
    )

  return (
    <aside className="painel-lado">
      <button type="button" className="painel-cartao painel-linha" onClick={onNivel}>
        <Medalha degrau={Math.max(degrau, 0)} />
        <span>
          <b>{degrau >= 0 ? nomeDoNivel(degrau) : TEXTOS.nivelSeu}</b>
          {proximo !== undefined && (
            <>
              <i className="painel-barra"><i style={{ width: `${(pontos / proximo) * 100}%` }} /></i>
              <small>{TEXTOS.nivelProximo}: {nomeDoNivel(degrau + 1)} · {TEXTOS.deTotal(String(pontos), String(proximo))}</small>
            </>
          )}
        </span>
      </button>

      <button type="button" className="painel-cartao painel-dia" onClick={onDiario}>
        <h2><IconeInicio nome="diario" /> {TEXTOS.desafioDiario}</h2>
        <span className="painel-semana">
          {semana.map(({ nome, data }) => (
            <span key={nome} className={`${feito(data) ? 'feito' : ''}${chaveDia(data) === chaveDia(hoje) ? ' hoje' : ''}`}>
              <small>{nome.slice(0, 3)}</small>
              <b>{data.getDate()}</b>
            </span>
          ))}
        </span>
        <small className="painel-acao">{deHoje && completoNoDia(deHoje) ? TEXTOS.jaFezHoje(deHoje.acertos, deHoje.total) : deHoje ? TEXTOS.continuarDesafio : TEXTOS.comecarDesafio}</small>
      </button>

      <button type="button" className="painel-cartao" onClick={() => setFicha(true)}>
        <h2><IconeInicio nome="globo" /> {TEXTOS.paisDoDia}</h2>
        <span className="painel-linha">
          <img src={BANDEIRAS[pais.alpha2]} alt="" width="96" height="72" />
          <span>
            <b>{nomeDoPais(pais.alpha2, pais.nome)}</b>
            <small>{nomesCapitais(pais).join(', ')}</small>
            <small>{nomeRegiao(pais.subregiao)}</small>
            {populacao && <small>{TEXTOS.populacao}: {populacao.toLocaleString(LOCALE_NUMEROS)}</small>}
          </span>
        </span>
      </button>

      {quizzes(TEXTOS.jogadosPorUltimo, recentes)}
      {!semFavoritos && quizzes(TEXTOS.favoritos, favoritos)}
      {ficha && <Suspense fallback={null}><FichaDoPais alpha2={pais.alpha2} onFechar={() => setFicha(false)} /></Suspense>}
    </aside>
  )
}
