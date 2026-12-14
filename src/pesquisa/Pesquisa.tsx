import { divisao } from '../dominio/divisoes'
import { CabecalhoTela } from '../components/Cabecalho'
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

const semAcento = (s: string) => s.normalize('NFD').replace(/\p{M}/gu, '').toLowerCase()

interface Props {
  filtros: Filtros
  onFiltros: (f: Filtros) => void
  dificuldade: Dificuldade
  onDificuldade: (d: Dificuldade) => void
  // Quizzes possíveis com os filtros atuais.
  resultados: { id: string; nome: string; abrir: () => void }[]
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

export function Pesquisa({ filtros, onFiltros, dificuldade, onDificuldade, resultados, onVoltar }: Props) {
  const { modo, lugar, resposta, texto } = filtros
  const T = TEXTOS.busca
  const achados = resultados.filter((r) => semAcento(r.nome).includes(semAcento(texto.trim())))
  // Capitais, bandeiras e contorno só existem para países; bandeira não se digita.
  const mudarModo = (m: ModoBusca) => onFiltros({ ...filtros, modo: m, lugar: m === 'mapa' ? lugar : 'pais', resposta: m === 'pais-bandeira' ? 'clicar' : resposta })
  return (
    <section className="busca">
      <CabecalhoTela titulo={T.titulo} icone="🔍" onVoltar={onVoltar} />
      <input type="search" maxLength={60} value={texto} placeholder={T.campo} aria-label={T.campo} onChange={(e) => onFiltros({ ...filtros, texto: e.target.value })} />
      <Escolha titulo={T.tipo} valor={modo} onEscolher={mudarModo} opcoes={MODOS.map((v) => ({ v, rotulo: T.modos[v] }))} />
      <Escolha titulo={T.lugar} valor={lugar} onEscolher={(v) => onFiltros({ ...filtros, lugar: v })} opcoes={(['pais', 'estado', 'cidade'] as const).map((v) => ({ v, rotulo: T.lugares[v], desligada: v !== 'pais' && modo !== 'mapa' }))} />
      <Escolha titulo={T.resposta} valor={resposta} onEscolher={(v) => onFiltros({ ...filtros, resposta: v })} opcoes={[{ v: 'clicar', rotulo: TEXTOS.modoClicar }, { v: 'digitar', rotulo: TEXTOS.modoDigitar, desligada: modo === 'pais-bandeira' }]} />
      {modo === 'mapa' && <Escolha titulo={TEXTOS.dificuldade} valor={dificuldade} onEscolher={onDificuldade} opcoes={(['fronteiras', 'sem-fronteiras', 'sem-pistas'] as const).map((v) => ({ v, rotulo: TEXTOS.dificuldades[v] }))} />}
      <h2>{T.resultados(achados.length)}</h2>
      {lugar !== 'pais' && <p className="dominio-aviso">{lugar === 'cidade' ? TEXTOS.desbloqueioCidades(divisao('US', IDIOMA)) : T.escolhaPais}</p>}
      <div className="grade-opcoes">
        {achados.map((r) => (
          <button key={r.id} type="button" onClick={r.abrir}>
            {r.nome}
          </button>
        ))}
      </div>
    </section>
  )
}
