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

// Estados/províncias dos países da América (sem o Caribe e sem os EUA), com as cidades mais populosas de cada um.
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

// Um item por estado, com o nome e o país. Os ids são únicos entre países.
const ESTADOS: { pais: string; estado: EstadoAm; item: Item }[] = Object.entries(PAISES).flatMap(([alpha2, p]) =>
  p.estados.map((estado) => ({
    pais: alpha2,
    estado,
    item: { type: 'Feature', id: estado.id, properties: { name: estado.nome }, geometry: estado.geo.geometry } as Item,
  })),
)
const POR_ID = new Map(ESTADOS.map((e) => [e.estado.id, e]))
const ITENS = ESTADOS.map((e) => e.item)

type Tela = { t: 'estados' } | { t: 'niveis'; id: string } | { t: 'modo'; id: string; pedido: number } | { t: 'jogo'; id: string; pedido: number; modo: Modo }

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
  const [tela, setTela] = useState<Tela>({ t: 'estados' })
  // Muda a cada partida para reler o progresso gravado.
  const [, setVersao] = useState(0)

  const ordenados = [...ESTADOS].sort((a, b) => a.estado.nome.localeCompare(b.estado.nome, 'pt'))
  const nomeDoPais = (alpha2: string) => PAISES[alpha2].nome
  const cores: Record<string, string> = {}
  for (const e of ESTADOS) cores[e.estado.id] = corDominio(dominioEstado(e.estado.id))
  const rodape = <p className="dominio-rodape">{TEXTOS.fonteCidadesGeoNames}</p>

  if (tela.t === 'estados') {
    return (
      <section className="dominio">
        <CabecalhoTela titulo={TEXTOS.dominioAmerica} icone="🌎" onVoltar={onVoltar} />
        <p>{TEXTOS.dominioInstrucao}</p>
        <GeoMap features={ITENS} enquadramento="continente" cores={cores} onClique={(id) => setTela({ t: 'niveis', id })} />
        <div className="lista-botoes">
          {ordenados.map((e) => (
            <button key={e.estado.id} type="button" onClick={() => setTela({ t: 'niveis', id: e.estado.id })}>
              {e.estado.nome} <small>({nomeDoPais(e.pais)}) — {Math.round(dominioEstado(e.estado.id) * 100)}%</small>
            </button>
          ))}
        </div>
        {rodape}
      </section>
    )
  }

  if (tela.t === 'niveis') {
    const { pais, estado } = POR_ID.get(tela.id)!
    const disponiveis = estado.cidades.length
    // Níveis acima do total do estado viram o mesmo quiz: mostra só o primeiro deles.
    const opcoes = opcoesNivel(disponiveis).filter((o, i, a) => i === 0 || o.efetivo !== a[i - 1].efetivo)
    const ajustado = opcoes.some((o) => o.ajustado)
    return (
      <section className="dominio">
        <VoltarTopo onClick={() => setTela({ t: 'estados' })} />
        <h2>
          {estado.nome} ({nomeDoPais(pais)})
        </h2>
        <p>{TEXTOS.cidadesDisponiveis(disponiveis)}</p>
        {ajustado && <p className="dominio-aviso">{TEXTOS.avisoAjuste(disponiveis)}</p>}
        <div className="lista-botoes">
          {opcoes.map((o) => (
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
    const { estado } = POR_ID.get(tela.id)!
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
  const { pais, estado, item } = POR_ID.get(id)!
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
