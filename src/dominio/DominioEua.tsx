import { CabecalhoTela } from '../components/Cabecalho'
import { useState } from 'react'
import { GeoMap, type Ponto } from '../components/GeoMap'
import { ANO_CIDADES, CIDADES_POR_FIPS } from '../data/cidadesEua'
import type { Item } from '../data/geo'
import { ClickGame } from '../game/ClickGame'
import { aliasesCidades, dominioEstado, lerProgresso, opcoesNivel, registrarProgresso } from '../game/dominio'
import type { Modo } from '../game/recordes'
import { formatarTempo } from '../game/tempo'
import { TypeGame } from '../game/TypeGame'
import { TEXTOS } from '../textos'
import { VoltarTopo } from '../components/VoltarTopo'
import { podeSair, useVoltaAndroid } from '../components/voltaAndroid'
import { registrarResposta } from '../game/leitner'

type Tela =
  | { t: 'estados' }
  | { t: 'niveis'; fips: string }
  | { t: 'modo'; fips: string; pedido: number }
  | { t: 'jogo'; fips: string; pedido: number; modo: Modo }

interface DominioEuaProps {
  estados: Item[]
  // Países do mundo: Canadá e México aparecem em volta.
  paises: Item[]
  onVoltar: () => void
}

// Cor do estado pelo domínio: cinza sem progresso, amarelo parcial, verde completo.
function corDominio(fracao: number): string {
  if (fracao <= 0) return '#cbd5e1'
  return fracao >= 1 ? '#86efac' : '#fde68a'
}

function progressoTexto(fips: string, nivel: number): string {
  const p = lerProgresso(fips, nivel)
  if (!p) return TEXTOS.semProgresso
  const melhor = p.melhorTempoMs === null ? '' : ` · ${TEXTOS.melhorTempo}: ${formatarTempo(p.melhorTempoMs)}`
  return `${p.acertos}/${p.total}${melhor}`
}

export function DominioEua({ estados, paises, onVoltar }: DominioEuaProps) {
  const [tela, setTela] = useState<Tela>({ t: 'estados' })
  useVoltaAndroid(tela, setTela)
  // Muda a cada partida para reler o progresso gravado.
  const [, setVersao] = useState(0)

  const vizinhosEua = paises.filter((f) => f.id === 'CA' || f.id === 'MX')
  const ordenados = [...estados].sort((a, b) => a.properties.name.localeCompare(b.properties.name, 'pt'))
  const nomeDe = (fips: string) => estados.find((e) => e.id === fips)?.properties.name ?? ''
  const cores: Record<string, string> = {}
  for (const e of estados) {
    cores[e.id] = corDominio(dominioEstado(e.id))
  }
  const rodape = <p className="dominio-rodape">{TEXTOS.fonteCidades(ANO_CIDADES)}</p>

  if (tela.t === 'estados') {
    return (
      <section className="dominio">
        <CabecalhoTela titulo={TEXTOS.dominioEua} icone="🗺️" onVoltar={onVoltar} />
        <p>{TEXTOS.dominioInstrucao}</p>
        <GeoMap features={estados} terraEua={vizinhosEua} enquadramento="eua" cores={cores} onClique={(fips) => setTela({ t: 'niveis', fips })} />
        <div className="lista-botoes">
          {ordenados.map((e) => (
            <button key={e.id} type="button" onClick={() => setTela({ t: 'niveis', fips: e.id })}>
              {e.properties.name} <small>— {Math.round(dominioEstado(e.id) * 100)}%</small>
            </button>
          ))}
        </div>
        {rodape}
      </section>
    )
  }

  if (tela.t === 'niveis') {
    const disponiveis = CIDADES_POR_FIPS.get(tela.fips)?.cidades.length ?? 0
    // Níveis acima do total da região viram o mesmo quiz: mostra só o primeiro deles.
    const opcoes = opcoesNivel(disponiveis).filter((o, i, a) => i === 0 || o.efetivo !== a[i - 1].efetivo)
    const ajustado = opcoes.some((o) => o.ajustado)
    return (
      <section className="dominio">
        <VoltarTopo onClick={() => setTela({ t: 'estados' })} />
        <h2>{nomeDe(tela.fips)}</h2>
        <p>{TEXTOS.cidadesDisponiveis(disponiveis)}</p>
        {ajustado && <p className="dominio-aviso">{TEXTOS.avisoAjuste(disponiveis)}</p>}
        <div className="lista-botoes">
          {opcoes.map((o) => (
            <button key={o.pedido} type="button" onClick={() => setTela({ t: 'modo', fips: tela.fips, pedido: o.pedido })}>
              {TEXTOS.nivelCidades(o.efetivo)} <small>— {progressoTexto(tela.fips, o.pedido)}</small>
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
        <VoltarTopo onClick={() => setTela({ t: 'niveis', fips: tela.fips })} />
        <h2>
          {nomeDe(tela.fips)} · {TEXTOS.nivelCidades(Math.min(tela.pedido, CIDADES_POR_FIPS.get(tela.fips)?.cidades.length ?? 0))}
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

  // Jogo: as cidades são as N mais populosas, e o contorno do estado enquadra o mapa.
  const { fips, pedido, modo } = tela
  const cidades = CIDADES_POR_FIPS.get(fips)?.cidades.slice(0, pedido) ?? []
  const pontos: Ponto[] = cidades.map((c) => ({ id: c.nome, nome: c.nome, lon: c.lon, lat: c.lat }))
  const contorno = estados.filter((e) => e.id === fips)
  // Outros estados ficam como vizinhos (verde escuro, sem clique) para o contorno do estado ter referência.
  const vizinhos = estados.filter((e) => e.id !== fips)
  // Alasca e Havaí ficam em quadros deslocados: ali o Canadá e o México cairiam no lugar errado.
  const terra = fips === '02' || fips === '15' ? [] : vizinhosEua
  const aoCidade = (nome: string, acertou: boolean) => registrarResposta(`cidade:${fips}:${nome}`, acertou)
  const aoFim = (tempoMs: number, acertos: number, completo: boolean, valeTempo = true) => {
    registrarProgresso(fips, pedido, { acertos, total: cidades.length, tempoMs, completo: completo && valeTempo })
    setVersao((v) => v + 1)
  }

  return (
    <section className="dominio">
      <div className="cabecalho-jogo">
        <VoltarTopo onClick={() => podeSair() && setTela({ t: 'modo', fips, pedido })} />
        <strong>
          {nomeDe(fips)} · {TEXTOS.nivelCidades(cidades.length)}
        </strong>
      </div>
      {modo === 'clicar' ? (
        <ClickGame key={`c-${fips}-${pedido}`} features={[]} enquadramento="eua" pontos={pontos} contorno={contorno} contexto={vizinhos} terraEua={terra} aoItem={aoCidade} onFim={aoFim} />
      ) : (
        <TypeGame
          key={`d-${fips}-${pedido}`}
          features={[]}
          enquadramento="eua"
          pontos={pontos}
          contorno={contorno} contexto={vizinhos} terraEua={terra}
          aliases={aliasesCidades(pontos)}
          aoItem={aoCidade}
          onFim={aoFim}
        />
      )}
      {rodape}
    </section>
  )
}
