import { startTransition, useEffect, useMemo, useState, type ReactNode } from 'react'
import { divisao } from '../dominio/divisoes'
import { CabecalhoTela } from '../components/Cabecalho'
import { IconeInicio } from '../components/IconesInicio'
import { buscar, type ResultadoBusca } from './buscar'
import type { Dificuldade } from '../components/GeoMap'
import { IDIOMA, TEXTOS } from '../textos'

export const MODOS = ['mapa', 'capital-pais', 'pais-capital', 'bandeira-pais', 'pais-bandeira', 'contorno'] as const
export type ModoBusca = (typeof MODOS)[number]
export type Lugar = 'pais' | 'estado' | 'cidade'
export type Resposta = 'clicar' | 'digitar'
export interface Filtros {
  texto: string
  modo: ModoBusca
  lugar: Lugar
  resposta: Resposta
}
export const FILTROS_INICIAIS: Filtros = { texto: '', modo: 'mapa', lugar: 'pais', resposta: 'clicar' }

interface Props {
  filtros: Filtros
  onFiltros: (f: Filtros) => void
  dificuldade: Dificuldade
  onDificuldade: (d: Dificuldade) => void
  // Quizzes possíveis com os filtros atuais.
  resultados: ResultadoBusca[]
  // Aparece quando só quizzes do Modo complexo têm o texto.
  chaveComplexo: ReactNode
  // Prepara os mapas dos resultados mais prováveis enquanto a pessoa lê a lista. Devolve como cancelar.
  adiantar?: (ids: string[]) => () => void
  onVoltar: () => void
}

function Escolha<T extends string>({ titulo, opcoes, valor, onEscolher }: { titulo: string; opcoes: { v: T; rotulo: string; desligada?: boolean }[]; valor: T; onEscolher: (v: T) => void }) {
  return (
    <fieldset className="busca-grupo">
      <legend>{titulo}</legend>
      {opcoes.map((o) => (
        <button key={o.v} type="button" aria-pressed={o.v === valor} className={o.v === valor ? 'ativo' : ''} disabled={o.desligada} onClick={() => onEscolher(o.v)}>
          {o.rotulo}
        </button>
      ))}
    </fieldset>
  )
}

export function Pesquisa({ filtros: aplicados, onFiltros, dificuldade, onDificuldade, resultados, chaveComplexo, adiantar, onVoltar }: Props) {
  const { modo, lugar, resposta, texto } = aplicados
  // A letra aparece na hora; a procura, que pode demorar em celular lento, vem logo depois.
  const [digitado, setDigitado] = useState(texto)
  const filtros = { ...aplicados, texto: digitado }
  const T = TEXTOS.busca
  const todos = useMemo(() => buscar(resultados, texto), [resultados, texto])
  const achados = todos.filter((r) => !r.complexo)
  const ids = achados.map((r) => r.id).join()
  useEffect(() => {
    let parar: (() => void) | undefined
    // Espera a pessoa parar de escrever: preparar um mapa segura a tela por um instante.
    const timer = window.setTimeout(() => { parar = adiantar?.(ids.split(',')) }, 600)
    return () => { clearTimeout(timer); parar?.() }
  }, [adiantar, ids])
  // Capitais, bandeiras e contorno só existem para países; bandeira não se digita.
  const mudarModo = (m: ModoBusca) => onFiltros({ ...filtros, modo: m, lugar: m === 'mapa' ? lugar : 'pais', resposta: m === 'pais-bandeira' ? 'clicar' : resposta })
  const escolhas = (
    <>
      <Escolha titulo={T.tipo} valor={modo} onEscolher={mudarModo} opcoes={MODOS.map((v) => ({ v, rotulo: T.modos[v] }))} />
      <Escolha titulo={T.lugar} valor={lugar} onEscolher={(v) => onFiltros({ ...filtros, lugar: v })} opcoes={(['pais', 'estado', 'cidade'] as const).map((v) => ({ v, rotulo: T.lugares[v], desligada: v !== 'pais' && modo !== 'mapa' }))} />
      <Escolha titulo={T.resposta} valor={resposta} onEscolher={(v) => onFiltros({ ...filtros, resposta: v })} opcoes={[{ v: 'clicar', rotulo: TEXTOS.modoClicar }, { v: 'digitar', rotulo: TEXTOS.modoDigitar, desligada: modo === 'pais-bandeira' }]} />
      {modo === 'mapa' && <Escolha titulo={TEXTOS.dificuldade} valor={dificuldade} onEscolher={onDificuldade} opcoes={(['fronteiras', 'sem-fronteiras', 'sem-pistas'] as const).map((v) => ({ v, rotulo: TEXTOS.dificuldades[v] }))} />}
    </>
  )
  const lista = (
    <>
      <h2>{T.resultados(achados.length)}</h2>
      {lugar !== 'pais' && <p className="dominio-aviso">{lugar === 'cidade' ? TEXTOS.desbloqueioCidades(divisao('US', IDIOMA)) : T.escolhaPais}</p>}
      <div className="grade-opcoes">
        {achados.map((r) => (
          <button key={r.id} type="button" onClick={r.abrir}>
            {r.nome}
            {!!r.achou?.length && <small className="busca-achou">{r.achou.slice(0, 3).join(', ')}{r.achou.length > 3 && '…'}</small>}
          </button>
        ))}
      </div>
      {achados.length === 0 && todos.length > 0 && chaveComplexo}
    </>
  )
  return (
    <section className="busca">
      <CabecalhoTela titulo={T.titulo} icone={<IconeInicio nome="lupa" />} onVoltar={onVoltar} />
      <input type="search" maxLength={60} value={digitado} placeholder={T.campo} aria-label={T.campo} onChange={(e) => {
        const texto = e.target.value
        setDigitado(texto)
        startTransition(() => onFiltros({ ...filtros, texto }))
      }} />
      {/* Com texto, os resultados vêm antes: no celular, os filtros enchiam a tela e pareciam não achar nada. */}
      {texto.trim() ? <>{lista}{escolhas}</> : <>{escolhas}{lista}</>}
    </section>
  )
}
