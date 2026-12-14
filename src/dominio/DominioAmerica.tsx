import { salvar } from '../game/salvar'
import { geoCentroid } from 'd3-geo'
import { useEffect, useState } from 'react'
import { CabecalhoTela } from '../components/Cabecalho'
import { GeoMap, type Ponto } from '../components/GeoMap'
import { VoltarTopo } from '../components/VoltarTopo'
import { podeSair, useVoltaAndroid } from '../components/voltaAndroid'
import NOMES_CIDADES from '../data/nomesCidades.json'
import NOMES_PAISES from '../data/estadosAmericaPaises.json'
import MUNDO from '../data/world.json'
import type { Item } from '../data/geo'
import { nomeDoPais } from '../data/nomesPaises'
import { nomeEstadoAmerica } from '../data/nomesEstadosAmerica'
import { ClickGame } from '../game/ClickGame'
import { aliasesCidades, aliasesSemTipo, corDominio, dominioEstado, lerProgresso, fracao, opcoesNivel, porcento, placarTexto, registrarProgresso, faltamParaLiberar, medalha, LIMITE_DESBLOQUEIO } from '../game/dominio'
import { esquecerRevisao, registrarResposta } from '../game/leitner'
import { zerarQuiz } from '../game/zerar'
import { MiniMapa } from '../components/MiniMapa'
import CAPITAIS from '../data/capitaisEstados.json'
import { divisao } from './divisoes'
import { juntarPequenas } from '../game/pequenas'
import type { Modo } from '../game/recordes'
import { registrarPartida } from '../game/estatisticas'
import { formatarTempo } from '../game/tempo'
import { TypeGame } from '../game/TypeGame'
import { IDIOMA, TEXTOS } from '../textos'

// Estados e províncias dos países do mundo (os EUA têm o modo próprio). Cidades: as mais populosas de cada estado.
interface CidadeAm {
  nome: string
  lat: number
  lon: number
  pop: number
  // Grafia alternativa (GeoNames) e origem OpenStreetMap.
  a?: string
  o?: 1
  // Unidade de origem, no quiz das regiões pequenas.
  u?: string
}
interface EstadoAm {
  id: string
  nome: string
  cidades: CidadeAm[]
  geo: { type: 'Feature'; geometry: Item['geometry'] }
}
const PAISES = NOMES_PAISES as Record<string, string>
// Um arquivo por país, carregado só quando o país é aberto.
const ARQUIVOS = import.meta.glob<{ estados: EstadoAm[] }>('../data/estadosAmerica/*.json', { import: 'default' })

// O mapa 'continente' abre com zoom; com a faixa de latitude inteira ele abre mostrando tudo.
// Constante de módulo: um array novo a cada render reposicionaria o mapa.
const MAPA_INTEIRO: [number, number] = [-90, 90]
// Europa: abre no continente, sem a Sibéria e as ilhas árticas esticarem o mapa.
const FAIXA_EUROPA: [number, number] = [34, 71]
const CONTINENTE = new Map(MUNDO.flatMap((c) => c.subregioes.flatMap((s) => s.paises.map((p) => [p.alpha2, c.continente] as const))))

interface Carregado {
  estado: EstadoAm
  item: Item
}
// Países já abertos. Os ids de estado são únicos entre países.
const POR_PAIS = new Map<string, Carregado[]>()
const POR_ID = new Map<string, Carregado>()

// Países com o quiz das regiões pequenas: ids das unidades juntadas.
const PEQUENAS = new Map<string, string[]>()
const idPequenas = (alpha2: string) => `${alpha2}-pequenas`

async function carregarPais(alpha2: string): Promise<void> {
  const { estados } = await ARQUIVOS[`../data/estadosAmerica/${alpha2}.json`]()
  const lista = estados.map((estado) => ({ estado, item: { type: 'Feature', id: estado.id, properties: { name: estado.nome }, geometry: estado.geo.geometry } as Item }))
  POR_PAIS.set(alpha2, lista)
  for (const e of lista) POR_ID.set(e.estado.id, e)
  const juntas = juntarPequenas(estados)
  if (!juntas) return
  PEQUENAS.set(alpha2, juntas.ids)
  // Unidade de faz de conta: só as cidades e o id são usados; o contorno vem das unidades juntadas.
  const id = idPequenas(alpha2)
  const primeira = POR_ID.get(juntas.ids[0])!
  POR_ID.set(id, { estado: { ...primeira.estado, id, cidades: juntas.cidades }, item: primeira.item })
}

// Funções, não constantes: o idioma pode mudar depois que este arquivo carrega.
const nomePais = (alpha2: string) => nomeDoPais(alpha2, PAISES[alpha2])
const nomeDe = (id: string) => (id.endsWith('-pequenas') ? TEXTOS.regioesPequenas : nomeEstadoAmerica(id, IDIOMA))
const comNome = (item: Item): Item => ({ ...item, properties: { name: nomeDe(item.id) } })
const porNome = (a: EstadoAm, b: EstadoAm) => nomeDe(a.id).localeCompare(nomeDe(b.id), IDIOMA)

const capitalDe = (id: string) => (CAPITAIS as Record<string, Record<typeof IDIOMA, string>>)[id]?.[IDIOMA]
// Só entram capitais com nome que não se repete no país: digitar um nome repetido seria ambíguo.
function comCapital(lista: Carregado[]): Item[] {
  const nomes = lista.map((e) => capitalDe(e.estado.id))
  return lista.flatMap((e, i) => (nomes[i] && nomes.indexOf(nomes[i]) === nomes.lastIndexOf(nomes[i]) ? [{ ...e.item, properties: { name: nomes[i]! } }] : []))
}

// Progresso do quiz dos estados de um país, guardado como nível 0 da chave "estados:<país>".
const chavePais = (alpha2: string) => `estados:${alpha2}`
function fracaoEstados(alpha2: string): number {
  const p = lerProgresso(chavePais(alpha2), 0)
  return p ? fracao(p) : 0
}
// País de uma unidade só não tem quiz dos estados: as cidades já vêm abertas.
const desbloqueado = (alpha2: string) => POR_PAIS.get(alpha2)!.length < 2 || fracaoEstados(alpha2) >= LIMITE_DESBLOQUEIO

type Tela =
  | { t: 'paises' }
  | { t: 'pais'; pais: string }
  | { t: 'quizEstados'; pais: string; modo: Modo; capitais?: boolean }
  | { t: 'cidades'; pais: string }
  | { t: 'niveis'; pais: string; id: string }
  | { t: 'modo'; pais: string; id: string; pedido: number }
  | { t: 'jogo'; pais: string; id: string; pedido: number; modo: Modo }

// Progresso, estatísticas e revisão de todos os quizzes do país.
function apagarDadosPais(pais: string, doPais: Carregado[]) {
  const unidades = [idPequenas(pais), ...doPais.map((e) => e.estado.id)]
  const progresso = [chavePais(pais), `capitais:${pais}`, ...unidades]
  for (const k of Object.keys(localStorage)) if (progresso.some((i) => k.startsWith(`seterra:dominio:${i}:`))) localStorage.removeItem(k)
  localStorage.removeItem(`seterra:cidadesCompletas:${pais}`)
  for (const q of [`dom:estados:${pais}`, `dom:capitais:${pais}`, ...unidades.map((i) => `dom:am:${i}`)]) zerarQuiz(q)
  esquecerRevisao(unidades.map((i) => `cidade:${i}:`))
}

// Continentes como em world.json.
export type Regiao = 'Américas' | 'Europa' | 'Ásia' | 'África' | 'Oceania'
const TELAS = {
  Américas: { titulo: () => TEXTOS.dominioAmerica, icone: '🌎' },
  Europa: { titulo: () => TEXTOS.dominioEuropa, icone: '🌍' },
  Ásia: { titulo: () => TEXTOS.dominioAsia, icone: '🌏' },
  África: { titulo: () => TEXTOS.dominioAfrica, icone: '🌍' },
  Oceania: { titulo: () => TEXTOS.dominioOceania, icone: '🌏' },
}

interface DominioAmericaProps {
  regiao: Regiao
  // Países do mundo (geometria): os da América são clicáveis; os demais aparecem em verde escuro.
  paises: Item[]
  onVoltar: () => void
  // Os EUA têm o modo Domínio próprio.
  onEua: () => void
  // Vindo da pesquisa: abre direto numa tela do país.
  inicial?: { t: 'pais' | 'cidades'; pais: string } | { t: 'quizEstados'; pais: string; modo: Modo }
}

// "Maiores" só quando todas as do nível têm população na fonte.
function rotuloNivel(cidades: CidadeAm[], n: number): string {
  if (n < 50 && n === cidades.length) return TEXTOS.todasCidades(n)
  return cidades.slice(0, n).every((c) => c.pop > 0) ? TEXTOS.nivelCidades(n) : TEXTOS.nCidades(n)
}

function progressoTexto(id: string, nivel: number): string {
  const p = lerProgresso(id, nivel)
  if (!p) return TEXTOS.semProgresso
  const melhor = p.melhorTempoMs === null ? '' : ` · ${TEXTOS.melhorTempo}: ${formatarTempo(p.melhorTempoMs)}`
  return `${porcento(fracao(p))}${melhor}`
}

export function DominioAmerica({ regiao, paises, onVoltar, onEua, inicial }: DominioAmericaProps) {
  const comEua = regiao === 'Américas'
  const daRegiao = Object.keys(PAISES).filter((a) => CONTINENTE.get(a) === regiao)
  const [tela, setTela] = useState<Tela>(inicial ?? { t: 'paises' })
  useVoltaAndroid(tela, setTela)
  // Muda a cada partida para reler o progresso gravado.
  const [, setVersao] = useState(0)
  const paisAberto = tela.t === 'paises' ? null : tela.pais
  const [falhou, setFalhou] = useState(false)
  const [soFalta, setSoFalta] = useState(false)
  const chaveUltimo = `seterra:ultimoPais:${regiao}`
  useEffect(() => {
    if (paisAberto) salvar(chaveUltimo, paisAberto)
  }, [paisAberto, chaveUltimo])
  const filtro = (
    <label className="filtro-falta">
      <input type="checkbox" className="chave" checked={soFalta} onChange={(e) => setSoFalta(e.target.checked)} /> {TEXTOS.soFalta}
    </label>
  )
  useEffect(() => {
    if (paisAberto && !POR_PAIS.has(paisAberto)) carregarPais(paisAberto).then(() => setVersao((v) => v + 1), () => setFalhou(true))
  }, [paisAberto])

  const paisesOrdenados = [...daRegiao].sort((a, b) => nomePais(a).localeCompare(nomePais(b), IDIOMA))
  // Credita o OpenStreetMap só onde há cidade dele.
  const usaOsm = tela.t !== 'paises' && POR_PAIS.get(tela.pais)?.some((e) => e.estado.cidades.some((c) => c.o))
  const rodape = (
    <p className="dominio-rodape">
      {TEXTOS.fonteCidadesGeoNames}
      {usaOsm && ` ${TEXTOS.fonteOsm}`}
    </p>
  )

  if (tela.t === 'paises') {
    const clicaveis = paises.filter((f) => daRegiao.includes(f.id) || (comEua && f.id === 'US'))
    const fracaoEua = fracaoEstados('US')
    const cores: Record<string, string> = {}
    for (const f of clicaveis) cores[f.id] = corDominio(fracaoEstados(f.id))
    const abrir = (pais: string) => (pais === 'US' ? onEua() : setTela({ t: 'pais', pais }))
    const ultimo = localStorage.getItem(chaveUltimo)
    // ✅ estados completos; 🏙️ cidades completas.
    const selos = (p: string) => `${fracaoEstados(p) >= 1 ? ' ✅' : ''}${localStorage.getItem(`seterra:cidadesCompletas:${p}`) === '1' ? ' 🏙️' : ''}`
    return (
      <section className="dominio">
        <CabecalhoTela titulo={TELAS[regiao].titulo()} icone={TELAS[regiao].icone} onVoltar={onVoltar} />
        <p>{TEXTOS.dominioInstrucaoPais}</p>
        {regiao === 'Europa' && <p className="dominio-aviso">{TEXTOS.avisoTerritorios}</p>}
        <GeoMap features={clicaveis} contexto={paises.filter((f) => !clicaveis.includes(f))} enquadramento="continente" faixaLat={regiao === 'Europa' ? FAIXA_EUROPA : MAPA_INTEIRO} cores={cores} onClique={abrir} />
        {ultimo && daRegiao.includes(ultimo) && (
          <button type="button" onClick={() => abrir(ultimo)}>
            {TEXTOS.continuarPais(nomePais(ultimo))}
          </button>
        )}
        {filtro}
        <div className="grade-opcoes grade-paises">
          {comEua && !(soFalta && fracaoEua >= 1) && (
            <button type="button" onClick={onEua}>
              {nomeDoPais('US', 'Estados Unidos')} <small>— {porcento(fracaoEua)}</small>
            </button>
          )}
          {paisesOrdenados.filter((a) => !soFalta || fracaoEstados(a) < 1).map((a) => (
            <button key={a} type="button" onClick={() => setTela({ t: 'pais', pais: a })}>
              {nomePais(a)} <small>— {porcento(fracaoEstados(a))}{selos(a)}</small>
            </button>
          ))}
        </div>
        {rodape}
      </section>
    )
  }

  if (!POR_PAIS.has(tela.pais))
    return (
      <section className="dominio">
        <VoltarTopo onClick={() => { setFalhou(false); setTela({ t: 'paises' }) }} />
        <p>{falhou ? TEXTOS.erroDados : TEXTOS.carregando}</p>
        {falhou && <button type="button" onClick={() => location.reload()}>{TEXTOS.tentarDeNovo}</button>}
      </section>
    )
  const doPais = POR_PAIS.get(tela.pais)!
  const termo = divisao(tela.pais, IDIOMA)

  if (tela.t === 'pais' || (tela.t === 'cidades' && !desbloqueado(tela.pais))) {
    const { pais } = tela
    const libera = desbloqueado(pais)
    return (
      <section className="dominio">
        <VoltarTopo onClick={() => setTela({ t: 'paises' })} />
        <h2>{nomePais(pais)}</h2>
        <div className="lista-botoes">
          {(doPais.length < 2 ? [] : (['clicar', 'digitar'] as const)).map((modo) => (
            <button key={modo} type="button" onClick={() => setTela({ t: 'quizEstados', pais, modo })}>
              {TEXTOS.quizEstados(termo)} · {modo === 'clicar' ? TEXTOS.modoClicar : TEXTOS.modoDigitar} <small>{placarTexto(chavePais(pais))}</small>
            </button>
          ))}
          {(comCapital(doPais).length < 2 ? [] : (['clicar', 'digitar'] as const)).map((modo) => (
            <button key={`c-${modo}`} type="button" onClick={() => setTela({ t: 'quizEstados', pais, modo, capitais: true })}>
              {TEXTOS.quizCapitais(termo)} · {modo === 'clicar' ? TEXTOS.modoClicar : TEXTOS.modoDigitar} <small>{placarTexto(`capitais:${pais}`)}</small>
            </button>
          ))}
          <button type="button" disabled={!libera} onClick={() => setTela({ t: 'cidades', pais })}>
            {libera ? '' : '🔒 '}
            {TEXTOS.quizCidades}
          </button>
        </div>
        {!libera && (
          <p className="dominio-aviso">
            {TEXTOS.desbloqueioCidades(termo)} {TEXTOS.faltamAcertos(faltamParaLiberar(lerProgresso(chavePais(pais), 0), doPais.length))}
          </p>
        )}
        <button type="button" className="lixeira" aria-label={TEXTOS.reiniciarPais} title={TEXTOS.reiniciarPais} onClick={(e) => (e.currentTarget.nextElementSibling as HTMLDialogElement).showModal()}>
          <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
            <path d="M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13M10 11v5M14 11v5" />
          </svg>
        </button>
        <dialog className="apagar-dados">
          <h3>{TEXTOS.apagarTitulo}</h3>
          <p>{TEXTOS.reiniciarPaisConfirma(nomePais(pais))}</p>
          <form method="dialog">
            <button
              type="submit"
              className="apagar"
              onClick={() => {
                apagarDadosPais(pais, doPais)
                setVersao((v) => v + 1)
              }}
            >
              {TEXTOS.apagar}
            </button>
            <button type="submit" autoFocus>
              {TEXTOS.sair}
            </button>
          </form>
        </dialog>
        {rodape}
      </section>
    )
  }

  if (tela.t === 'quizEstados') {
    const { pais, modo, capitais } = tela
    const itens = capitais ? comCapital(doPais) : doPais.map((e) => comNome(e.item))
    const chaveQuiz = capitais ? `capitais:${pais}` : chavePais(pais)
    const Jogo = modo === 'clicar' ? ClickGame : TypeGame
    return (
      <div className="jogo-tela ajustada">
        <button type="button" className="jogo-voltar" aria-label={TEXTOS.voltar} onClick={() => podeSair() && setTela({ t: 'pais', pais })}>
          ←
        </button>
        <MiniMapa paises={paises} pais={pais} />
        <Jogo
          key={`e-${chaveQuiz}-${modo}`}
          features={itens}
          contexto={[...paises.filter((f) => f.id !== pais), ...doPais.filter((e) => !itens.some((i) => i.id === e.estado.id)).map((e) => e.item)]}
          enquadramento="continente" faixaLat={MAPA_INTEIRO}
          aliases={aliasesSemTipo(itens.map((i) => ({ id: i.id, nome: i.properties.name })))}
          onFim={(tempoMs: number, acertos: number, completo: boolean, valeTempo: boolean = true, depois: number = 0) => {
            registrarProgresso(chaveQuiz, 0, { acertos, depois, total: itens.length, tempoMs, completo: completo && valeTempo })
            registrarPartida(capitais ? `dom:capitais:${pais}` : `dom:estados:${pais}`, modo, { tempoMs, acertos, total: itens.length, completo, valeTempo })
            setVersao((v) => v + 1)
          }}
        />
      </div>
    )
  }

  if (tela.t === 'cidades') {
    const { pais } = tela
    const comCidades = doPais.map((e) => e.estado).filter((e) => e.cidades.length > 0).sort(porNome)
    const cores: Record<string, string> = {}
    const juntas = PEQUENAS.get(pais) ?? []
    const alvo = (id: string) => (juntas.includes(id) ? idPequenas(pais) : id)
    for (const e of comCidades) cores[e.id] = corDominio(dominioEstado(alvo(e.id)))
    const listadas = [...comCidades.filter((e) => !juntas.includes(e.id)).map((e) => e.id), ...(juntas.length ? [idPequenas(pais)] : [])]
    const itens = doPais.filter((e) => e.estado.cidades.length > 0).map((e) => comNome(e.item))
    const semCidades = doPais.filter((e) => e.estado.cidades.length === 0).map((e) => nomeDe(e.estado.id))
    if (listadas.length > 0 && listadas.every((id) => dominioEstado(id) >= 1)) salvar(`seterra:cidadesCompletas:${pais}`, '1')
    return (
      <section className="dominio">
        <VoltarTopo onClick={() => setTela({ t: 'pais', pais })} />
        <h2>{TEXTOS.quizCidades}</h2>
        {doPais.length > comCidades.length && <p className="dominio-aviso">{TEXTOS.semCidadesNaFonte(semCidades.length)} {semCidades.join(', ')}</p>}
        {filtro}
        <GeoMap features={itens} contexto={paises.filter((f) => f.id !== pais)} enquadramento="continente" faixaLat={MAPA_INTEIRO} cores={cores} onClique={(id) => setTela({ t: 'niveis', pais, id: alvo(id) })} />
        <div className="lista-botoes">
          {listadas.filter((id) => !soFalta || dominioEstado(id) < 1).map((id) => (
            <button key={id} type="button" onClick={() => setTela({ t: 'niveis', pais, id })}>
              {nomeDe(id)} <small>— {porcento(dominioEstado(id))}</small>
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
    const juntas = id === idPequenas(pais) ? PEQUENAS.get(pais)! : []
    // Juntas passando de 50: dá para jogar todas também.
    if (juntas.length && disponiveis > 50) opcoes.push({ pedido: disponiveis, efetivo: disponiveis, ajustado: false })
    return (
      <section className="dominio">
        <VoltarTopo onClick={() => setTela({ t: 'cidades', pais })} />
        <h2>
          {nomeDe(id)} ({nomePais(pais)})
        </h2>
        <p>{TEXTOS.cidadesDisponiveis(disponiveis, termo)}</p>
        {juntas.length > 0 && <p className="dominio-aviso">{juntas.map(nomeDe).join(', ')}</p>}
        {ajustado && <p className="dominio-aviso">{TEXTOS.avisoAjuste(disponiveis, termo)}</p>}
        <div className="lista-botoes">
          {opcoes.map((o) => (
            <button key={o.pedido} type="button" onClick={() => setTela({ t: 'modo', pais, id, pedido: o.pedido })}>
              {o.efetivo > 50 ? TEXTOS.todasCidades(o.efetivo) : rotuloNivel(estado.cidades, o.efetivo)} <small>— {progressoTexto(id, o.pedido)} {medalha(fracao(lerProgresso(id, o.pedido) ?? { acertos: 0, total: 0 }))}</small>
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
          {nomeDe(id)} · {rotuloNivel(estado.cidades, Math.min(pedido, estado.cidades.length))}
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
  // Cidades de outro alfabeto têm o nome no idioma escolhido, quando a fonte traz; o id continua o do dado.
  const nomeCidade = (c: CidadeAm) => (NOMES_CIDADES as Record<string, Partial<Record<typeof IDIOMA, string>>>)[`${c.u ?? id}:${c.nome}`]?.[IDIOMA] ?? c.nome
  const pontos: Ponto[] = cidades.map((c) => ({ id: c.nome, nome: nomeCidade(c), lon: c.lon, lat: c.lat }))
  const juntas = id === idPequenas(pais) ? PEQUENAS.get(pais)! : []
  const contorno = juntas.length ? juntas.map((j) => POR_ID.get(j)!.item) : [item]
  const centro = geoCentroid({ type: 'FeatureCollection', features: contorno })
  const vizinhos = [...paises.filter((f) => f.id !== pais), ...doPais.filter((e) => e.estado.id !== id && !juntas.includes(e.estado.id)).map((e) => e.item)]
  const aoCidade = (nome: string, acertou: boolean) => registrarResposta(`cidade:${id}:${nome}`, acertou)
  const aoFim = (tempoMs: number, acertos: number, completo: boolean, valeTempo: boolean = true, depois: number = 0) => {
    registrarProgresso(id, pedido, { acertos, depois, total: cidades.length, tempoMs, completo: completo && valeTempo })
    registrarPartida(`dom:am:${id}`, modo, { tempoMs, acertos, total: cidades.length, completo, valeTempo })
    setVersao((v) => v + 1)
  }

  return (
    <div className="jogo-tela ajustada">
      <button type="button" className="jogo-voltar" aria-label={TEXTOS.voltar} onClick={() => podeSair() && setTela({ t: 'modo', pais, id, pedido })}>
        ←
      </button>
        <MiniMapa paises={paises} pais={pais} />
      {modo === 'clicar' ? (
        <ClickGame key={`c-${id}-${pedido}`} features={[]} enquadramento="continente" faixaLat={MAPA_INTEIRO} centro={centro} pontos={pontos} contorno={contorno} contexto={vizinhos} aoItem={aoCidade} onFim={aoFim} />
      ) : (
        <TypeGame
          key={`d-${id}-${pedido}`}
          features={[]}
          enquadramento="continente" faixaLat={MAPA_INTEIRO}
          centro={centro}
          pontos={pontos}
          contorno={contorno}
          contexto={vizinhos}
          aliases={{ ...aliasesCidades(pontos), ...Object.fromEntries(cidades.flatMap((c) => [[c.nome, c.nome], ...(c.a ? [[c.a, c.nome]] : [])])) }}
          aoItem={aoCidade}
          onFim={aoFim}
        />
      )}
    </div>
  )
}
