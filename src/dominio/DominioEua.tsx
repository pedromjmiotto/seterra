import { divisao } from './divisoes'
import { MiniMapa } from '../components/MiniMapa'
import { CabecalhoTela } from '../components/Cabecalho'
import { useState } from 'react'
import { GeoMap, type Ponto } from '../components/GeoMap'
import { ANO_CIDADES, CIDADES_POR_FIPS } from '../data/cidadesEua'
import type { Item } from '../data/geo'
import { ClickGame } from '../game/ClickGame'
import { aliasesCidades, corDominio, dominioEstado, lerProgresso, fracao, opcoesNivel, porcento, placarTexto, registrarProgresso, chaveModo, progressoEstados, fracaoCidades, LIMITE_DESBLOQUEIO } from '../game/dominio'
import type { Modo } from '../game/recordes'
import { registrarPartida } from '../game/estatisticas'
import { formatarTempo } from '../game/tempo'
import { TypeGame } from '../game/TypeGame'
import { IDIOMA, TEXTOS } from '../textos'
import { SIGLAS_EUA } from '../data/siglasEua'
import { VoltarTopo } from '../components/VoltarTopo'
import { podeSair, useVoltaAndroid } from '../components/voltaAndroid'
import { registrarResposta } from '../game/leitner'
import { apagarDadosPais } from '../game/apagarPais'
import { ApagarDados } from './ApagarDados'
import { nomeDoPais } from '../data/nomesPaises'

// Como nos outros países: as cidades só abrem depois do quiz dos estados.
const CHAVE_ESTADOS = 'estados:US'

type Tela =
  | { t: 'pais' }
  | { t: 'quizEstados'; modo: Modo }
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

function progressoTexto(fips: string, nivel: number): string {
  const p = lerProgresso(fips, nivel)
  if (!p) return TEXTOS.semProgresso
  const melhor = p.melhorTempoMs === null ? '' : ` · ${TEXTOS.melhorTempo}: ${formatarTempo(p.melhorTempoMs)}`
  return `${porcento(fracao(p))}${melhor}`
}

export function DominioEua({ estados, paises, onVoltar, inicial }: DominioEuaProps & { inicial?: { t: 'estados' } | { t: 'quizEstados'; modo: Modo } }) {
  const [tela, setTela] = useState<Tela>(inicial ?? { t: 'pais' })
  useVoltaAndroid(tela, setTela)
  // Muda a cada partida para reler o progresso gravado.
  const [, setVersao] = useState(0)

  const vizinhosEua = paises.filter((f) => f.id === 'CA' || f.id === 'MX')
  const ordenados = [...estados].sort((a, b) => a.properties.name.localeCompare(b.properties.name, IDIOMA))
  const nomeDe = (fips: string) => estados.find((e) => e.id === fips)?.properties.name ?? ''
  const cores: Record<string, string> = {}
  for (const e of estados) {
    cores[e.id] = corDominio(dominioEstado(e.id))
  }
  // As cidades do Havaí vêm do GeoNames.
  const rodape = <p className="dominio-rodape">{'fips' in tela && tela.fips === '15' ? TEXTOS.fonteCidadesGeoNames : TEXTOS.fonteCidades(ANO_CIDADES)}</p>

  const liberado = () => fracao(progressoEstados('US') ?? { acertos: 0, total: 0 }) >= LIMITE_DESBLOQUEIO
  if (tela.t === 'pais' || (tela.t === 'estados' && !liberado())) {
    const libera = liberado()
    return (
      <section className="dominio">
        <CabecalhoTela titulo={TEXTOS.dominioEua} icone="🗺️" onVoltar={onVoltar} />
        <div className="lista-botoes">
          {(['clicar', 'digitar'] as const).map((modo) => (
            <button key={modo} type="button" onClick={() => setTela({ t: 'quizEstados', modo })}>
              {TEXTOS.quizEstados(divisao('US', IDIOMA))} · {modo === 'clicar' ? TEXTOS.modoClicar : TEXTOS.modoDigitar} <small>{placarTexto(chaveModo(CHAVE_ESTADOS, modo))}</small>
            </button>
          ))}
          <button type="button" disabled={!libera} onClick={() => setTela({ t: 'estados' })}>
            {libera ? '' : '🔒 '}
            {TEXTOS.quizCidades} <small>— {porcento(fracaoCidades('US'))}</small>
          </button>
        </div>
        {!libera && <p className="dominio-aviso">{TEXTOS.desbloqueioCidades(divisao('US', IDIOMA))}</p>}
        <ApagarDados
          nome={nomeDoPais('US', 'Estados Unidos')}
          onApagar={() => {
            apagarDadosPais('US', estados.map((e) => e.id), 'dom:eua')
            setVersao((v) => v + 1)
          }}
        />
      </section>
    )
  }

  if (tela.t === 'quizEstados') {
    const { modo } = tela
    const Jogo = modo === 'clicar' ? ClickGame : TypeGame
    return (
      <div className="jogo-tela ajustada">
        <button type="button" className="jogo-voltar" aria-label={TEXTOS.voltar} onClick={() => podeSair() && setTela({ t: 'pais' })}>
          ←
        </button>
        <MiniMapa paises={paises} pais="US" />
        <Jogo
          key={`e-${modo}`}
          features={estados}
          contexto={vizinhosEua}
          enquadramento="eua"
          aliases={SIGLAS_EUA}
          onFim={(tempoMs: number, acertos: number, completo: boolean, valeTempo: boolean = true, depois: number = 0) => {
            registrarProgresso(chaveModo(CHAVE_ESTADOS, modo), 0, { acertos, depois, total: estados.length, tempoMs, completo: completo && valeTempo })
            registrarPartida('dom:estados:US', modo, { tempoMs, acertos, total: estados.length, completo, valeTempo })
            setVersao((v) => v + 1)
          }}
        />
      </div>
    )
  }

  if (tela.t === 'estados') {
    return (
      <section className="dominio">
        <VoltarTopo onClick={() => setTela({ t: 'pais' })} />
        <h2>{TEXTOS.quizCidades}</h2>
        <p>{TEXTOS.dominioInstrucao}</p>
        <GeoMap features={estados} contexto={vizinhosEua} enquadramento="eua" cores={cores} onClique={(fips) => setTela({ t: 'niveis', fips })} />
        <div className="grade-opcoes grade-paises">
          {ordenados.map((e) => (
            <button key={e.id} type="button" onClick={() => setTela({ t: 'niveis', fips: e.id })}>
              {e.properties.name} <small>— {porcento(dominioEstado(e.id))}</small>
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
        <p>{TEXTOS.cidadesDisponiveis(disponiveis, divisao('US', IDIOMA))}</p>
        {ajustado && <p className="dominio-aviso">{TEXTOS.avisoAjuste(disponiveis, divisao('US', IDIOMA))}</p>}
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
  // Canadá, México e os outros estados ficam em verde escuro. O Havaí aparece sozinho no quadro dele.
  const vizinhos = fips === '15' ? [] : [...vizinhosEua, ...estados.filter((e) => e.id !== fips && e.id !== '15')]
  const aoCidade = (nome: string, acertou: boolean) => registrarResposta(`cidade:${fips}:${nome}`, acertou)
  const aoFim = (tempoMs: number, acertos: number, completo: boolean, valeTempo = true, depois: number = 0) => {
    registrarProgresso(fips, pedido, { acertos, depois, total: cidades.length, tempoMs, completo: completo && valeTempo })
    registrarPartida(`dom:eua:${fips}`, modo, { tempoMs, acertos, total: cidades.length, completo, valeTempo })
    setVersao((v) => v + 1)
  }

  return (
    <div className="jogo-tela ajustada">
      <button type="button" className="jogo-voltar" aria-label={TEXTOS.voltar} onClick={() => podeSair() && setTela({ t: 'modo', fips, pedido })}>
        ←
      </button>
        <MiniMapa paises={paises} pais="US" />
      {modo === 'clicar' ? (
        <ClickGame key={`c-${fips}-${pedido}`} features={[]} enquadramento="eua" pontos={pontos} contorno={contorno} contexto={vizinhos} aoItem={aoCidade} onFim={aoFim} />
      ) : (
        <TypeGame
          key={`d-${fips}-${pedido}`}
          features={[]}
          enquadramento="eua"
          pontos={pontos}
          contorno={contorno} contexto={vizinhos}
          aliases={aliasesCidades(pontos)}
          aoItem={aoCidade}
          onFim={aoFim}
        />
      )}
    </div>
  )
}
