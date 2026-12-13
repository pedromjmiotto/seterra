import { useState } from 'react'
import { CabecalhoTela } from '../components/Cabecalho'
import type { Ponto } from '../components/GeoMap'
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

// Estados/províncias dos países da América (sem o Caribe e sem os EUA), com as 50 cidades mais populosas de cada um.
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
  geo: Item
}
interface PaisAm {
  nome: string
  estados: EstadoAm[]
}
const PAISES = (estadosJson as unknown as { paises: Record<string, PaisAm> }).paises
// Índice por id do estado, com o país de cada um.
const ESTADO_POR_ID = new Map<string, { pais: string; estado: EstadoAm }>()
for (const [alpha2, p] of Object.entries(PAISES)) for (const e of p.estados) ESTADO_POR_ID.set(e.id, { pais: alpha2, estado: e })

type Tela =
  | { t: 'paises' }
  | { t: 'estados'; pais: string }
  | { t: 'niveis'; id: string }
  | { t: 'modo'; id: string; pedido: number }
  | { t: 'jogo'; id: string; pedido: number; modo: Modo }

interface DominioAmericaProps {
  onVoltar: () => void
}

// Domínio de um país: média dos estados dele.
function dominioPais(alpha2: string): number {
  const estados = PAISES[alpha2].estados
  return estados.reduce((soma, e) => soma + dominioEstado(e.id), 0) / estados.length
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
  const rodape = <p className="dominio-rodape">{TEXTOS.fonteCidadesNE}</p>

  if (tela.t === 'paises') {
    return (
      <section className="dominio">
        <CabecalhoTela titulo={TEXTOS.dominioAmerica} icone="🌎" onVoltar={onVoltar} />
        <p>{TEXTOS.dominioInstrucao}</p>
        <div className="lista-botoes">
          {paisesOrdenados.map((a) => (
            <button key={a} type="button" onClick={() => setTela({ t: 'estados', pais: a })}>
              {PAISES[a].nome} <small>— {Math.round(dominioPais(a) * 100)}%</small>
            </button>
          ))}
        </div>
        {rodape}
      </section>
    )
  }

  if (tela.t === 'estados') {
    const p = PAISES[tela.pais]
    return (
      <section className="dominio">
        <VoltarTopo onClick={() => setTela({ t: 'paises' })} />
        <h2>{p.nome}</h2>
        <div className="lista-botoes">
          {p.estados.map((e) => (
            <button key={e.id} type="button" onClick={() => setTela({ t: 'niveis', id: e.id })}>
              {e.nome} <small>— {Math.round(dominioEstado(e.id) * 100)}%</small>
            </button>
          ))}
        </div>
        {rodape}
      </section>
    )
  }

  if (tela.t === 'niveis') {
    const { pais, estado } = ESTADO_POR_ID.get(tela.id)!
    return (
      <section className="dominio">
        <VoltarTopo onClick={() => setTela({ t: 'estados', pais })} />
        <h2>{estado.nome}</h2>
        <div className="lista-botoes">
          {opcoesNivel(estado.cidades.length).filter((o, i, lista) => !o.ajustado || i === lista.findIndex((x) => x.ajustado)).map((o) => (
            <button key={o.pedido} type="button" onClick={() => setTela({ t: 'modo', id: tela.id, pedido: o.pedido })}>
              {TEXTOS.nivelCidades(o.efetivo)} <small>— {progressoTexto(tela.id, o.pedido)}</small>
            </button>
          ))}
        </div>
        {rodape}
      </section>
    )
  }

  if (tela.t === 'modo') {
    const { estado } = ESTADO_POR_ID.get(tela.id)!
    return (
      <section className="dominio">
        <VoltarTopo onClick={() => setTela({ t: 'niveis', id: tela.id })} />
        <h2>
          {estado.nome} · {TEXTOS.nivelCidades(Math.min(tela.pedido, estado.cidades.length))}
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
  const { id, pedido, modo } = tela
  const { pais, estado } = ESTADO_POR_ID.get(id)!
  const cidades = estado.cidades.slice(0, pedido)
  const pontos: Ponto[] = cidades.map((c) => ({ id: c.nome, nome: c.nome, lon: c.lon, lat: c.lat }))
  const contorno = [estado.geo as Item]
  const vizinhos = PAISES[pais].estados.filter((e) => e.id !== id).map((e) => e.geo as Item)
  const aoCidade = (nome: string, acertou: boolean) => registrarResposta(`cidade:${id}:${nome}`, acertou)
  const aoFim = (tempoMs: number, acertos: number, completo: boolean) => {
    registrarProgresso(id, pedido, { acertos, total: cidades.length, tempoMs, completo })
    setVersao((v) => v + 1)
  }

  return (
    <section className="dominio">
      <div className="cabecalho-jogo">
        <VoltarTopo onClick={() => setTela({ t: 'modo', id, pedido })} />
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
