import { geoCentroid, geoMercator, geoPath } from 'd3-geo'
import { useState } from 'react'
import { CabecalhoTela } from '../components/Cabecalho'
import { VoltarTopo } from '../components/VoltarTopo'
import FICHAS from '../data/fichasPaises.json'
import type { Item } from '../data/geo'
import { nomeDoPais } from '../data/nomesPaises'
import { PAISES, type Pais } from '../data/paises'
import { embaralhar } from '../game/perguntas'
import { tocar } from '../game/som'
import { IDIOMA, TEXTOS } from '../textos'
import '../perguntas/Perguntas.css'
import { distancias, perguntaVizinho, sortearRota, type Vizinhos } from './logica'

const RODADA = 10
const TIPOS = ['vizinhos', 'maior', 'nomear', 'rota'] as const
type Tipo = (typeof TIPOS)[number]

const POR_CODIGO = new Map(PAISES.map((p) => [p.alpha2, p]))
const ficha = FICHAS as unknown as Record<string, { vizinhos?: string[]; populacao?: number | null }>
// Só fronteiras entre países que o app tem.
const VIZINHOS: Vizinhos = Object.fromEntries(PAISES.map((p) => [p.alpha2, (ficha[p.alpha2]?.vizinhos ?? []).filter((a) => POR_CODIGO.has(a))]))
const nome = (a: string) => nomeDoPais(a, POR_CODIGO.get(a)!.nome)
const doContinente = (c: string) => PAISES.filter((p) => p.continente === c).map((p) => p.alpha2)

interface Pergunta {
  alvo: Pais
  texto: string
  opcoes: string[]
  certo: string
  detalhe?: string
}

function montar(tipo: Exclude<Tipo, 'rota'>, formas: Map<string, Item>): Pergunta[] {
  const elegiveis = PAISES.filter((p) => (tipo === 'vizinhos' ? VIZINHOS[p.alpha2].length : tipo === 'maior' ? ficha[p.alpha2]?.populacao : formas.has(p.alpha2)))
  return embaralhar(elegiveis)
    .slice(0, RODADA)
    .map((alvo) => {
      const a = alvo.alpha2
      if (tipo === 'vizinhos') return { alvo, texto: TEXTOS.extras.quemFaz(nome(a)), ...perguntaVizinho(VIZINHOS, a, doContinente(alvo.continente)) }
      if (tipo === 'maior') {
        const outro = embaralhar(elegiveis.filter((p) => p.continente === alvo.continente && p.alpha2 !== a))[0].alpha2
        const pop = (c: string) => ficha[c].populacao!
        return { alvo, texto: TEXTOS.extras.quemTemMais, opcoes: embaralhar([a, outro]), certo: pop(a) >= pop(outro) ? a : outro, detalhe: [a, outro].map((c) => `${nome(c)}: ${pop(c).toLocaleString(IDIOMA)}`).join(' · ') }
      }
      const outros = embaralhar(doContinente(alvo.continente).filter((c) => c !== a)).slice(0, 3)
      return { alvo, texto: TEXTOS.extras.qualMarcado, opcoes: embaralhar([a, ...outros]), certo: a }
    })
}

// Mapa em volta do país marcado: os demais ficam ao fundo.
function Localizador({ alvo, formas }: { alvo: string; formas: Map<string, Item> }) {
  const f = formas.get(alvo)!
  const [lon, lat] = geoCentroid(f)
  const projecao = geoMercator().rotate([-lon, 0]).center([0, lat]).fitExtent([[100, 70], [200, 150]], f)
  // Microestado não pode ser ampliado sem limite, senão some a vizinhança.
  projecao.scale(Math.min(projecao.scale(), 900)).translate([150, 110])
  projecao.center([0, lat])
  const caminho = geoPath(projecao)
  return (
    <svg viewBox="0 0 300 220" style={{ width: '100%', maxWidth: 420, background: 'var(--mar)' }} aria-hidden="true">
      {[...formas].map(([id, x]) => (
        <path key={id} d={caminho(x) ?? ''} fill={id === alvo ? '#dc2626' : 'var(--mapa-terra, #9bb59f)'} stroke="#fff" strokeWidth="0.5" />
      ))}
      {/* Anel para achar país minúsculo. */}
      <circle cx={projecao([lon, lat])![0]} cy={projecao([lon, lat])![1]} r="14" fill="none" stroke="#dc2626" strokeWidth="2" />
    </svg>
  )
}

function Escolhas({ tipo, formas, onSair }: { tipo: Exclude<Tipo, 'rota'>; formas: Map<string, Item>; onSair: () => void }) {
  const [rodada, setRodada] = useState(() => montar(tipo, formas))
  const [i, setI] = useState(0)
  const [acertos, setAcertos] = useState(0)
  const [escolhido, setEscolhido] = useState<string | null>(null)

  if (i >= rodada.length)
    return (
      <section className="perg">
        <VoltarTopo onClick={onSair} />
        <h2>{TEXTOS.fimDeJogo}</h2>
        <p>{TEXTOS.resultadoPerguntas(acertos, rodada.length)}</p>
        <button type="button" onClick={() => { setRodada(montar(tipo, formas)); setI(0); setAcertos(0) }}>
          {TEXTOS.jogarDeNovoPerguntas}
        </button>
      </section>
    )

  const p = rodada[i]
  return (
    <section className="perg">
      <VoltarTopo onClick={onSair} />
      <div className="perg-barra">
        <span>{i + 1}/{rodada.length}</span>
        <span>{TEXTOS.acertos}: {acertos}</span>
      </div>
      <h2>{p.texto}</h2>
      {tipo === 'nomear' && <Localizador alvo={p.alvo.alpha2} formas={formas} />}
      <div className="perg-opcoes">
        {p.opcoes.map((o) => (
          <button key={o} type="button" disabled={escolhido !== null} className={escolhido === null ? '' : o === p.certo ? 'certa' : o === escolhido ? 'errada' : ''} onClick={() => {
            setEscolhido(o)
            tocar(o === p.certo ? 'acerto' : 'erro')
            if (o === p.certo) setAcertos(acertos + 1)
          }}>
            {escolhido !== null && o === p.certo ? '✓ ' : escolhido === o ? '✗ ' : ''}
            {nome(o)}
          </button>
        ))}
      </div>
      {escolhido !== null && (
        <>
          {p.detalhe && <p>{p.detalhe}</p>}
          <button type="button" onClick={() => { setEscolhido(null); setI(i + 1) }}>
            {TEXTOS.proxima}
          </button>
        </>
      )}
    </section>
  )
}

function Rota({ onSair }: { onSair: () => void }) {
  const [rota, setRota] = useState(() => sortearRota(VIZINHOS))
  const [caminho, setCaminho] = useState<string[]>([])
  const atual = caminho.at(-1) ?? rota.origem
  const chegou = atual === rota.destino
  const passos = [...VIZINHOS[atual]].sort((a, b) => nome(a).localeCompare(nome(b), IDIOMA))
  // Sem caminho até o destino não acontece: fronteira vale nos dois sentidos.
  const faltam = distancias(VIZINHOS, rota.destino).get(atual)

  return (
    <section className="perg">
      <VoltarTopo onClick={onSair} />
      <h2>{TEXTOS.extras.va(nome(rota.origem), nome(rota.destino))}</h2>
      <p>{TEXTOS.extras.minimo(rota.minimo)}</p>
      <p>{[rota.origem, ...caminho].map(nome).join(' → ')}</p>
      {chegou ? (
        <>
          <p className="perg-msg certo">{TEXTOS.extras.chegou(caminho.length)}</p>
          <button type="button" onClick={() => { setRota(sortearRota(VIZINHOS)); setCaminho([]) }}>
            {TEXTOS.jogarDeNovoPerguntas}
          </button>
        </>
      ) : (
        <>
          <p>{TEXTOS.extras.faltam(faltam!)}</p>
          <div className="perg-opcoes">
            {passos.map((a) => (
              <button key={a} type="button" onClick={() => setCaminho([...caminho, a])}>
                {nome(a)}
              </button>
            ))}
          </div>
          {caminho.length > 0 && (
            <button type="button" onClick={() => setCaminho(caminho.slice(0, -1))}>
              {TEXTOS.extras.desfazer}
            </button>
          )}
        </>
      )}
    </section>
  )
}

export function Extras({ paises, onVoltar }: { paises: Item[]; onVoltar: () => void }) {
  const [tipo, setTipo] = useState<Tipo | null>(null)
  const [formas] = useState(() => new Map(paises.filter((f) => POR_CODIGO.has(f.id)).map((f) => [f.id, f])))
  const sair = () => setTipo(null)
  if (tipo === 'rota') return <Rota onSair={sair} />
  if (tipo) return <Escolhas key={tipo} tipo={tipo} formas={formas} onSair={sair} />
  return (
    <section>
      <CabecalhoTela titulo={TEXTOS.extras.titulo} icone="🧩" onVoltar={onVoltar} />
      <div className="lista-botoes">
        {TIPOS.map((t) => (
          <button key={t} type="button" onClick={() => setTipo(t)}>
            {TEXTOS.extras.tipos[t]}
          </button>
        ))}
      </div>
    </section>
  )
}
