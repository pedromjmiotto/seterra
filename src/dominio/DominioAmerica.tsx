import { useState } from 'react'
import { CabecalhoTela } from '../components/Cabecalho'
import { GeoMap, type Ponto } from '../components/GeoMap'
import { VoltarTopo } from '../components/VoltarTopo'
import estadosJson from '../data/estadosAmerica.json'
import type { Item } from '../data/geo'
import { ClickGame } from '../game/ClickGame'
import { aliasesCidades, dominioEstado, lerProgresso, opcoesNivel, registrarProgresso } from '../game/dominio'
import { registrarResposta } from '../game/leitner'
import type { Modo } from '../game/recordes'
import { formatarTempo } from '../game/tempo'
import { TypeGame } from '../game/TypeGame'
import { TEXTOS } from '../textos'

// Estados e províncias dos países da América (sem o Caribe e sem os EUA). Cidades: as mais populosas de cada estado.
interface CidadeAm {
  nome: string
  lat: number
  lon: number
  pop: number
}
interface EstadoAm {
  id: string
  nome: string
  cidades: CidadeAm[]
  geo: { type: 'Feature'; geometry: Item['geometry'] }
}
interface PaisAm {
  nome: string
  estados: EstadoAm[]
}
const PAISES = (estadosJson as unknown as { paises: Record<string, PaisAm> }).paises

// Desbloqueio do quiz das cidades: fração de acertos no quiz dos estados do país.
const LIMITE_DESBLOQUEIO = 0.8

// Um item por estado, com o nome e o país. Os ids são únicos entre países.
const ESTADOS: { pais: string; estado: EstadoAm; item: Item }[] = Object.entries(PAISES).flatMap(([alpha2, p]) =>
  p.estados.map((estado) => ({
    pais: alpha2,
    estado,
    item: { type: 'Feature', id: estado.id, properties: { name: estado.nome }, geometry: estado.geo.geometry } as Item,
  })),
)
const POR_ID = new Map(ESTADOS.map((e) => [e.estado.id, e]))

// Progresso do quiz dos estados de um país, guardado como nível 0 da chave "estados:<país>".
const chavePais = (alpha2: string) => `estados:${alpha2}`
function fracaoEstados(alpha2: string): number {
  const p = lerProgresso(chavePais(alpha2), 0)
  return p && p.total > 0 ? p.acertos / p.total : 0
}
const desbloqueado = (alpha2: string) => fracaoEstados(alpha2) >= LIMITE_DESBLOQUEIO

type Tela =
  | { t: 'paises' }
  | { t: 'pais'; pais: string }
  | { t: 'quizEstados'; pais: string }
  | { t: 'cidades'; pais: string }
  | { t: 'niveis'; pais: string; id: string }
  | { t: 'modo'; pais: string; id: string; pedido: number }
  | { t: 'jogo'; pais: string; id: string; pedido: number; modo: Modo }

interface DominioAmericaProps {
  onVoltar: () => void
}

// Cor pelo domínio: cinza sem progresso, amarelo parcial, verde completo.
function corDominio(fracao: number): string {
  if (fracao <= 0) return '#cbd5e1'
  return fracao >= 1 ? '#86efac' : '#fde68a'
}

function progressoTexto(id: string, nivel: number): string {
  const p = lerProgresso(id, nivel)
  if (!p) return TEXTOS.semProgresso
  const melhor = p.melhorTempoMs === null ? '' : ` · ${TEXTOS.melhorTempo}: ${formatarTempo(p.melhorTempoMs)}`
  return `${p.acertos}/${p.total}${melhor}`
}

export function DominioAmerica({ onVoltar }: DominioAmericaProps) {
  const [tela, setTela] = useState<Tela>({ t: 'paises' })
  // Muda a cada partida para reler o progresso gravado.
  const [, setVersao] = useState(0)

  const paisesOrdenados = Object.keys(PAISES).sort((a, b) => PAISES[a].nome.localeCompare(PAISES[b].nome, 'pt'))
  const rodape = <p className="dominio-rodape">{TEXTOS.fonteCidadesGeoNames}</p>

  if (tela.t === 'paises') {
    return (
      <section className="dominio">
        <CabecalhoTela titulo={TEXTOS.dominioAmerica} icone="🌎" onVoltar={onVoltar} />
        <p>{TEXTOS.dominioInstrucao}</p>
        <div className="lista-botoes">
          {paisesOrdenados.map((a) => (
            <button key={a} type="button" onClick={() => setTela({ t: 'pais', pais: a })}>
              {PAISES[a].nome} <small>— {Math.round(fracaoEstados(a) * 100)}%</small>
            </button>
          ))}
        </div>
        {rodape}
      </section>
    )
  }

  if (tela.t === 'pais') {
    const { pais } = tela
    const libera = desbloqueado(pais)
    return (
      <section className="dominio">
        <VoltarTopo onClick={() => setTela({ t: 'paises' })} />
        <h2>{PAISES[pais].nome}</h2>
        <div className="lista-botoes">
          <button type="button" onClick={() => setTela({ t: 'quizEstados', pais })}>
            {TEXTOS.quizEstados} <small>— {Math.round(fracaoEstados(pais) * 100)}%</small>
          </button>
          <button type="button" disabled={!libera} onClick={() => setTela({ t: 'cidades', pais })}>
            {libera ? '' : '🔒 '}
            {TEXTOS.quizCidades}
          </button>
        </div>
        {!libera && <p className="dominio-aviso">{TEXTOS.desbloqueioCidades}</p>}
        {rodape}
      </section>
    )
  }

  if (tela.t === 'quizEstados') {
    const { pais } = tela
    const itens = ESTADOS.filter((e) => e.pais === pais).map((e) => e.item)
    return (
      <section className="dominio">
        <div className="cabecalho-jogo">
          <VoltarTopo onClick={() => setTela({ t: 'pais', pais })} />
          <strong>{TEXTOS.quizEstados}</strong>
        </div>
        <ClickGame
          key={`e-${pais}`}
          features={itens}
          enquadramento="identidade"
          onFim={(tempoMs, acertos, completo) => {
            registrarProgresso(chavePais(pais), 0, { acertos, total: itens.length, tempoMs, completo })
            setVersao((v) => v + 1)
          }}
        />
        {rodape}
      </section>
    )
  }

  if (tela.t === 'cidades') {
    const { pais } = tela
    const comCidades = PAISES[pais].estados.filter((e) => e.cidades.length > 0)
    const cores: Record<string, string> = {}
    for (const e of comCidades) cores[e.id] = corDominio(dominioEstado(e.id))
    const itens = ESTADOS.filter((e) => e.pais === pais && e.estado.cidades.length > 0).map((e) => e.item)
    return (
      <section className="dominio">
        <VoltarTopo onClick={() => setTela({ t: 'pais', pais })} />
        <h2>{TEXTOS.quizCidades}</h2>
        <GeoMap features={itens} enquadramento="identidade" cores={cores} onClique={(id) => setTela({ t: 'niveis', pais, id })} />
        <div className="lista-botoes">
          {comCidades.map((e) => (
            <button key={e.id} type="button" onClick={() => setTela({ t: 'niveis', pais, id: e.id })}>
              {e.nome} <small>— {Math.round(dominioEstado(e.id) * 100)}%</small>
            </button>
          ))}
        </div>
        {rodape}
      </section>
    )
  }

  if (tela.t === 'niveis') {
    const { pais, id } = tela
    const { estado } = POR_ID.get(id)!
    const disponiveis = estado.cidades.length
    // Níveis acima do total do estado viram o mesmo quiz: mostra só o primeiro deles.
    const opcoes = opcoesNivel(disponiveis).filter((o, i, a) => i === 0 || o.efetivo !== a[i - 1].efetivo)
    const ajustado = opcoes.some((o) => o.ajustado)
    return (
      <section className="dominio">
        <VoltarTopo onClick={() => setTela({ t: 'cidades', pais })} />
        <h2>
          {estado.nome} ({PAISES[pais].nome})
        </h2>
        <p>{TEXTOS.cidadesDisponiveis(disponiveis)}</p>
        {ajustado && <p className="dominio-aviso">{TEXTOS.avisoAjuste(disponiveis)}</p>}
        <div className="lista-botoes">
          {opcoes.map((o) => (
            <button key={o.pedido} type="button" onClick={() => setTela({ t: 'modo', pais, id, pedido: o.pedido })}>
              {TEXTOS.nivelCidades(o.efetivo)} <small>— {progressoTexto(id, o.pedido)}</small>
            </button>
          ))}
        </div>
        {rodape}
      </section>
    )
  }

  if (tela.t === 'modo') {
    const { pais, id, pedido } = tela
    const { estado } = POR_ID.get(id)!
    return (
      <section className="dominio">
        <VoltarTopo onClick={() => setTela({ t: 'niveis', pais, id })} />
        <h2>
          {estado.nome} · {TEXTOS.nivelCidades(Math.min(pedido, estado.cidades.length))}
        </h2>
        <p>{TEXTOS.escolhaModo}</p>
        <div className="lista-botoes">
          <button type="button" onClick={() => setTela({ ...tela, t: 'jogo', modo: 'clicar' })}>
            {TEXTOS.modoClicar}
          </button>
          <button type="button" onClick={() => setTela({ ...tela, t: 'jogo', modo: 'digitar' })}>
            {TEXTOS.modoDigitar}
          </button>
        </div>
        {rodape}
      </section>
    )
  }

  // Jogo: as cidades são as N mais populosas do estado; o contorno dele enquadra o mapa e os outros estados do país aparecem em volta.
  const { pais, id, pedido, modo } = tela
  const { estado, item } = POR_ID.get(id)!
  const cidades = estado.cidades.slice(0, pedido)
  const pontos: Ponto[] = cidades.map((c) => ({ id: c.nome, nome: c.nome, lon: c.lon, lat: c.lat }))
  const contorno = [item]
  const vizinhos = ESTADOS.filter((e) => e.pais === pais && e.estado.id !== id).map((e) => e.item)
  const aoCidade = (nome: string, acertou: boolean) => registrarResposta(`cidade:${id}:${nome}`, acertou)
  const aoFim = (tempoMs: number, acertos: number, completo: boolean) => {
    registrarProgresso(id, pedido, { acertos, total: cidades.length, tempoMs, completo })
    setVersao((v) => v + 1)
  }

  return (
    <section className="dominio">
      <div className="cabecalho-jogo">
        <VoltarTopo onClick={() => setTela({ t: 'modo', pais, id, pedido })} />
        <strong>
          {estado.nome} · {TEXTOS.nivelCidades(cidades.length)}
        </strong>
      </div>
      {modo === 'clicar' ? (
        <ClickGame key={`c-${id}-${pedido}`} features={[]} enquadramento="identidade" pontos={pontos} contorno={contorno} contexto={vizinhos} aoItem={aoCidade} onFim={aoFim} />
      ) : (
        <TypeGame
          key={`d-${id}-${pedido}`}
          features={[]}
          enquadramento="identidade"
          pontos={pontos}
          contorno={contorno}
          contexto={vizinhos}
          aliases={aliasesCidades(pontos)}
          aoItem={aoCidade}
          onFim={aoFim}
        />
      )}
      {rodape}
    </section>
  )
}
