import { useState } from 'react'
import { CabecalhoTela } from '../components/Cabecalho'
import type { Ponto } from '../components/GeoMap'
import { VoltarTopo } from '../components/VoltarTopo'
import cidadesJson from '../data/cidadesAmerica.json'
import type { Item } from '../data/geo'
import { ClickGame } from '../game/ClickGame'
import { aliasesCidades, dominioEstado, lerProgresso, opcoesNivel, registrarProgresso } from '../game/dominio'
import { registrarResposta } from '../game/leitner'
import type { Modo } from '../game/recordes'
import { formatarTempo } from '../game/tempo'
import { TypeGame } from '../game/TypeGame'
import { TEXTOS } from '../textos'

// Cidades: as N mais populosas de cada país (Natural Earth). Países com menos de 50 mostram só as que existem.
interface CidadeAm {
  nome: string
  lat: number
  lon: number
  pop: number
}
const PAISES_CIDADES = (cidadesJson as { paises: Record<string, { nome: string; cidades: CidadeAm[] }> }).paises

type Tela = { t: 'paises' } | { t: 'niveis'; id: string } | { t: 'modo'; id: string; pedido: number } | { t: 'jogo'; id: string; pedido: number; modo: Modo }

interface DominioAmericaProps {
  paises: Item[]
  onVoltar: () => void
}

// Cor do país pelo domínio: cinza sem progresso, amarelo parcial, verde completo.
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

export function DominioAmerica({ paises, onVoltar }: DominioAmericaProps) {
  const [tela, setTela] = useState<Tela>({ t: 'paises' })
  // Muda a cada partida para reler o progresso gravado.
  const [, setVersao] = useState(0)

  const ids = Object.keys(PAISES_CIDADES)
  const ordenados = ids.map((id) => ({ id, nome: PAISES_CIDADES[id].nome })).sort((a, b) => a.nome.localeCompare(b.nome, 'pt'))
  const nomeDe = (id: string) => PAISES_CIDADES[id]?.nome ?? ''
  const cidadesDe = (id: string) => PAISES_CIDADES[id]?.cidades ?? []
  const rodape = <p className="dominio-rodape">{TEXTOS.fonteCidadesNE}</p>

  if (tela.t === 'paises') {
    const cores: Record<string, string> = {}
    for (const id of ids) cores[id] = corDominio(dominioEstado(id))
    return (
      <section className="dominio">
        <CabecalhoTela titulo={TEXTOS.dominioAmerica} icone="🌎" onVoltar={onVoltar} />
        <p>{TEXTOS.dominioInstrucao}</p>
        <div className="lista-botoes">
          {ordenados.map((p) => (
            <button key={p.id} type="button" onClick={() => setTela({ t: 'niveis', id: p.id })}>
              {p.nome} <small>— {Math.round(dominioEstado(p.id) * 100)}%</small>
            </button>
          ))}
        </div>
        {rodape}
      </section>
    )
  }

  if (tela.t === 'niveis') {
    const disponiveis = cidadesDe(tela.id).length
    return (
      <section className="dominio">
        <VoltarTopo onClick={() => setTela({ t: 'paises' })} />
        <h2>{nomeDe(tela.id)}</h2>
        <div className="lista-botoes">
          {opcoesNivel(disponiveis).map((o) => (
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
    return (
      <section className="dominio">
        <VoltarTopo onClick={() => setTela({ t: 'niveis', id: tela.id })} />
        <h2>
          {nomeDe(tela.id)} · {TEXTOS.nivelCidades(Math.min(tela.pedido, cidadesDe(tela.id).length))}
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

  // Jogo: as cidades são as N mais populosas; o contorno do país enquadra o mapa e os outros países aparecem em volta.
  const { id, pedido, modo } = tela
  const cidades = cidadesDe(id).slice(0, pedido)
  const pontos: Ponto[] = cidades.map((c) => ({ id: c.nome, nome: c.nome, lon: c.lon, lat: c.lat }))
  const contorno = paises.filter((f) => f.id === id)
  const vizinhos = paises.filter((f) => f.id !== id && ids.includes(f.id))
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
          {nomeDe(id)} · {TEXTOS.nivelCidades(cidades.length)}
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

