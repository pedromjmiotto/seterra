import { IconeInicio } from '../components/IconesInicio'
import { textoComCores } from '../daltonico'
import { salvar } from '../game/salvar'
import { geoCentroid } from 'd3-geo'
import { feature } from 'topojson-client'
import type { GeometryCollection, Topology } from 'topojson-specification'
import { formas, simplificarAosPoucos, tamanhoEmGraus } from '../components/simplificar'
import { useEffect, useMemo, useState } from 'react'
import { IconeContinente } from '../components/IconeContinente'
import { CabecalhoTela } from '../components/Cabecalho'
import { adiantarMapa, ComMapaPronto, GeoMap, type Ponto } from '../components/GeoMap'
import { ListaItens } from '../components/ListaItens'
import { emFatias } from '../components/folga'
import { AosPoucos } from '../components/AosPoucos'
import { usePintou } from '../components/usePintou'
import { anotarDominio } from '../game/guardada'
import { useVoltaAndroid } from '../components/voltaAndroid'
import NOMES_CIDADES from '../data/nomesCidades.json'
import { mapaDoDominio, PAISES, paisesDaRegiao, type Regiao } from './mapaDoDominio'
import QUIZ_PAISES from '../data/quizPaises.json'
import { carregarEstadosLonLat, nomeEstado, type Item } from '../data/geo'
import { APELIDOS_EUA } from '../data/siglasEua'
import { nomeDoPais } from '../data/nomesPaises'
import { nomeEstadoAmerica } from '../data/nomesEstadosAmerica'
import { ClickGame } from '../game/ClickGame'
import { aoAlcance, fitaDaFronteira, LUGAR_DAS_ILHAS, podemSeTocar, poligonos, pontosDe } from '../components/mapaGeometria'
import { aliasesCidades, aliasesSemTipo, semRepetidos, corDominio, dominioEstado, lerProgresso, fracao, opcoesNivel, porcento, registrarProgresso, faltamParaLiberar, medalha, chaveModo, chaveGrupo, gruposDe, cidadesLiberadas, fracaoGrupo, fracaoNoGrupo, progressoEstados, fracaoPais, paisLiberado, fracaoEstados, fracaoCidades, totalEstados } from '../game/dominio'
import { registrarResposta } from '../game/leitner'
import { apagarDadosPais } from '../game/apagarPais'
import { ApagarDados } from './ApagarDados'
import { MiniMapa } from '../components/MiniMapa'
import CAPITAIS from '../data/capitaisEstados.json'
import { deTexto } from '../data/emTexto'
import { divisao } from './divisoes'
import { juntarPequenas } from '../game/pequenas'
import type { Modo } from '../game/recordes'
import { registrarPartida } from '../game/estatisticas'
import { progressoTexto } from './progressoTexto'
import { TypeGame } from '../game/TypeGame'
import { IDIOMA, TEXTOS } from '../textos'
import { porIdioma, type Idioma } from '../i18n/idiomas'
import { AvisoBloqueio, useBloqueio, type Acao } from '../components/Bloqueado'

// Estados e províncias dos países do mundo. Cidades: as mais populosas de cada estado.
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
  leve?: Item['geometry']
}
// Os EUA têm os dados em outros arquivos (us-atlas e Census), com o FIPS como id.
let anoCidadesEua = 0
// Um arquivo por país, carregado só quando o país é aberto.
// No build, o contorno vem em 'topo' (ver vite.config.ts); no desenvolvimento, em 'geo'.
const ARQUIVOS = import.meta.glob<{ estados: EstadoAm[]; topo?: string }>('../data/estadosAmerica/*.json', { import: 'default' })

// Vizinhos com a costa detalhada, menos nos maiores (scripts/dados/build-vizinhos-perto.mjs).
const PERTO = import.meta.glob<Record<string, Item['geometry']> | string>('../data/vizinhosPerto/*.json', { import: 'default' })
const VIZINHOS_PERTO = new Map<string, Record<string, Item['geometry']>>()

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

async function estadosEua(): Promise<EstadoAm[]> {
  const [itens, { CIDADES_POR_FIPS, ANO_CIDADES }] = await Promise.all([carregarEstadosLonLat(IDIOMA), import('../data/cidadesEua')])
  anoCidadesEua = ANO_CIDADES
  return itens.map((i) => ({
    id: i.id,
    nome: i.properties.name,
    cidades: (CIDADES_POR_FIPS.get(i.id)?.cidades ?? []).map((c) => ({ nome: c.nome, lat: c.lat, lon: c.lon, pop: c.populacao })),
    geo: { type: 'Feature', geometry: i.geometry },
    leve: i.leve,
  }))
}

// Contorno de cada estado e, no build, a versão leve para o mapa afastado.
async function lerArquivo(alpha2: string): Promise<EstadoAm[]> {
  const { estados, topo: texto } = await ARQUIVOS[`../data/estadosAmerica/${alpha2}.json`]()
  if (!texto) return estados
  return emFatias(montarEstados(estados, texto))
}
function* montarEstados(estados: EstadoAm[], texto: string): Generator<void, EstadoAm[]> {
  const topo = deTexto<Topology>(texto)
  yield
  const detalhadas = feature(topo, topo.objects.e as GeometryCollection).features
  yield
  const tamanho = tamanhoEmGraus(estados.flatMap((e, i) => (e.id in LUGAR_DAS_ILHAS ? [] : [detalhadas[i].geometry])))
  yield
  const leves = formas(topo, 'e', yield* simplificarAosPoucos(topo, 'e', tamanho / 1500))
  return estados.map((e, i) => ({ ...e, geo: { type: 'Feature', geometry: detalhadas[i].geometry as Item['geometry'] }, leve: (leves[i].geometry ?? undefined) as Item['geometry'] | undefined }))
}

// No build, os vizinhos também vêm em TopoJSON, em texto.
async function lerPerto(alpha2: string): Promise<Record<string, Item['geometry']> | undefined> {
  const perto = await PERTO[`../data/vizinhosPerto/${alpha2}.json`]?.()
  if (typeof perto !== 'string') return perto
  const topo = JSON.parse(perto) as Topology
  return Object.fromEntries(feature(topo, topo.objects.v as GeometryCollection).features.map((f) => [f.id, f.geometry]))
}

async function carregarPais(alpha2: string): Promise<void> {
  const [estados, perto] = await Promise.all([alpha2 === 'US' ? estadosEua() : lerArquivo(alpha2), lerPerto(alpha2)])
  if (perto) VIZINHOS_PERTO.set(alpha2, perto)
  const lista = estados.map((estado) => ({ estado, item: { type: 'Feature', id: estado.id, properties: { name: estado.nome }, geometry: estado.geo.geometry, leve: estado.leve } as Item }))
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
const nomeDe = (id: string, idioma = IDIOMA) => (id.endsWith('-pequenas') ? TEXTOS.regioesPequenas : /^\d\d$/.test(id) ? nomeEstado(id, idioma) : nomeEstadoAmerica(id, idioma))
const comNome = (item: Item): Item => ({ ...item, properties: { name: nomeDe(item.id) } })
const porNome = (a: EstadoAm, b: EstadoAm) => nomeDe(a.id).localeCompare(nomeDe(b.id), IDIOMA)

// Sem nome no idioma atual, cai no inglês (porIdioma), como nos demais dados.
const capitalDe = (id: string, idioma?: Idioma) => porIdioma(deTexto<Partial<Record<Idioma, string>> | undefined>((CAPITAIS as Record<string, unknown>)[id]) ?? {}, idioma)
// Só entram capitais com nome que não se repete no país: digitar um nome repetido seria ambíguo.
function comCapital(lista: Carregado[]): Item[] {
  return semRepetidos(lista.flatMap((e) => { const name = capitalDe(e.estado.id); return name ? [{ ...e.item, properties: { name } }] : [] }))
}

const chavePais = (alpha2: string) => `estados:${alpha2}`
const liberadas = (alpha2: string) => cidadesLiberadas(alpha2, POR_PAIS.get(alpha2)!.map((e) => e.estado.id))

export type Tela =
  | { t: 'paises' }
  // 'grupo': em país grande, um dos grupos de 10 a 15 estados.
  | { t: 'pais'; pais: string; grupo?: number }
  | { t: 'quizEstados'; pais: string; modo: Modo; capitais?: boolean; grupo?: number }
  | { t: 'cidades'; pais: string }
  | { t: 'niveis'; pais: string; id: string }
  | { t: 'modo'; pais: string; id: string; pedido: number }
  | { t: 'jogo'; pais: string; id: string; pedido: number; modo: Modo }

// Continentes como em world.json.
const TELAS = {
  Américas: { titulo: () => TEXTOS.dominioAmerica },
  Europa: { titulo: () => TEXTOS.dominioEuropa },
  Ásia: { titulo: () => TEXTOS.dominioAsia },
  África: { titulo: () => TEXTOS.dominioAfrica },
  Oceania: { titulo: () => TEXTOS.dominioOceania },
}

interface DominioAmericaProps {
  regiao: Regiao
  // 'estados': quizzes de estados por país. 'cidades': só cidades, liberadas pelos estados.
  alcance: 'estados' | 'cidades'
  // Países do mundo (geometria): os da América são clicáveis; os demais aparecem em verde escuro.
  paises: Item[]
  onVoltar: () => void
  // Vindo da pesquisa: abre direto numa tela do país.
  inicial?: Tela
}

// "Maiores" só quando todas as do nível têm população na fonte.
// "Osrednjeslovenska" não cabe na meia largura do celular e quebrava no meio: palavra longa sai em letra menor.
const NomeBotao = ({ nome }: { nome: string }) => (/[^\s-]{14}/.test(nome) ? <span className="nome-longo">{nome}</span> : nome)

function rotuloNivel(cidades: CidadeAm[], n: number): string {
  if (n < 50 && n === cidades.length) return TEXTOS.todasCidades(n)
  return cidades.slice(0, n).every((c) => c.pop > 0) ? TEXTOS.nivelCidades(n) : TEXTOS.nCidades(n)
}

// Nos EUA o mapa leva o Alasca e o Havaí em quadros, só com Canadá e México em volta.
const mapaDe = (pais: string) => (pais === 'US' ? { enquadramento: 'eua' as const } : { enquadramento: 'pais' as const })
const FITAS = new WeakMap<Item['geometry'], Item[]>()
// Buraco num estado que nenhum outro ocupa (Baikonur, Llívia, Vaticano) é terra de outro dono: sem nada embaixo, parecia um lago.
const buracos = (pais: string): Item[] => {
  const aneis = POR_PAIS.get(pais)!.flatMap((e) => poligonos(e.item).flatMap((p) => p.slice(1)))
  return aneis.length ? [{ type: 'Feature', id: `${pais}-buracos`, properties: { name: '' }, geometry: { type: 'MultiPolygon', coordinates: aneis.map((a) => [[...a].reverse()]) }, vao: true }] : []
}

// Guardada: os mesmos vizinhos em toda tela, senão o mapa seria calculado de novo.
const EM_VOLTA = new WeakMap<Item[], Map<string, Item[]>>()
// O país e o que aparece em volta dele, com a costa detalhada.
function emVolta(paises: Item[], pais: string): Item[] {
  const guardados = EM_VOLTA.get(paises) ?? new Map<string, Item[]>()
  EM_VOLTA.set(paises, guardados)
  if (!guardados.has(pais)) {
    const dono = paises.find((f) => f.id === pais)
    const perto = VIZINHOS_PERTO.get(pais) ?? {}
    const chao: Item[] = perto.chao ? [{ type: 'Feature', id: `${pais}-chao`, properties: { name: '' }, geometry: perto.chao, vao: true }] : []
    guardados.set(pais, [...chao, ...(dono ? aoAlcance(dono, paises) : paises).map((f) => (perto[f.id] ? { ...f, geometry: perto[f.id], leve: undefined } : f))])
  }
  return guardados.get(pais)!
}

// Deixa prontos os vizinhos do país, para a tela dele não parar ao aparecer.
function* prepararVizinhos(paises: Item[], pais: string): Generator<void, void> {
  const volta = emVolta(paises, pais)
  yield
  const dono = volta.find((f) => f.id === pais)
  if (dono && pais !== 'US' && pais !== 'RU')
    for (const f of volta) {
      if (f !== dono && podemSeTocar(dono, f)) pontosDe(f)
      yield
    }
  vizinhosDe(paises, pais)
  yield
}

function vizinhosDe(doMundo: Item[], pais: string): Item[] {
  const paises = emVolta(doMundo, pais)
  // Em graus. Com o contorno detalhado o vão é menor, e a fita larga passava da costa (Brunei).
  const fita = VIZINHOS_PERTO.has(pais) ? 0.02 : 0.1
  // Os vizinhos têm menos detalhe que os estados, e no vão entre os dois aparecia o azul do mar. Em país sem litoral, a forma
  // simples dele fica por baixo e tapa o vão; com litoral (o do Cáspio também), ela passaria da costa, e vai só uma fita na fronteira.
  const semSaida = QUIZ_PAISES.some((p) => p.cca2 === pais && p.semSaida) && !['AZ', 'KZ', 'TM'].includes(pais)
  if (pais === 'US') return paises.filter((f) => f.id === 'CA' || f.id === 'MX')
  const dono = paises.find((f) => f.id === pais)
  const vizinhos = paises.filter((f) => f.id !== pais)
  if (!dono) return vizinhos
  if (semSaida) {
    if (!FITAS.has(dono.geometry)) FITAS.set(dono.geometry, [{ ...dono, vao: true }, ...buracos(pais), ...fitaDaFronteira([dono], vizinhos, fita)])
    return [...FITAS.get(dono.geometry)!, ...vizinhos]
  }
  if (dono.pedaco) vizinhos.push({ ...dono, id: `${pais}-pedaco`, geometry: dono.pedaco, leve: undefined })
  // Guardada: uma fita nova a cada tela faria o mapa inteiro ser calculado de novo.
  // Na Rússia a fita não fechava nada a mais (medido) e pesava ao afastar.
  if (pais === 'RU') return vizinhos
  if (!FITAS.has(dono.geometry)) {
    // As regiões do Marrocos, na fonte, incluem o Saara Ocidental: a fronteira de fora também é a dele.
    const donos = pais === 'MA' ? [dono, ...paises.filter((f) => f.id === 'EH')] : [dono]
    // A Cisjordânia, sem litoral, também vai inteira por baixo: a fita não chegava ao lado de Jerusalém.
    const semMar = pais === 'PS' ? [{ ...dono, geometry: { type: 'MultiPolygon' as const, coordinates: poligonos(dono).filter((p) => p[0].some(([lon]) => lon > 34.8)) }, leve: undefined, vao: true }] : []
    FITAS.set(dono.geometry, [...semMar, ...buracos(pais), ...fitaDaFronteira(donos, vizinhos, fita)])
  }
  return [...FITAS.get(dono.geometry)!, ...vizinhos]
}
// Em volta do quiz de estados: os vizinhos e, no quiz de um grupo, os outros estados do país.
const contextoDe = (paises: Item[], pais: string, itens: Item[]) => [...vizinhosDe(paises, pais), ...POR_PAIS.get(pais)!.filter((e) => !itens.some((i) => i.id === e.estado.id)).map((e) => e.item)]

// Quiz de cidades: as N mais populosas do estado; o contorno dele enquadra o mapa e os outros estados do país aparecem em volta.
function mapaDasCidades(paises: Item[], pais: string, id: string, pedido: number) {
  const { estado, item } = POR_ID.get(id)!
  const cidades = estado.cidades.slice(0, pedido)
  // Cidades de outro alfabeto têm o nome no idioma escolhido, quando a fonte traz; o id continua o do dado.
  const nomeCidade = (c: CidadeAm) => (NOMES_CIDADES as Record<string, Partial<Record<typeof IDIOMA, string>>>)[`${c.u ?? id}:${c.nome}`]?.[IDIOMA] ?? c.nome
  const pontos: Ponto[] = cidades.map((c) => ({ id: c.nome, nome: nomeCidade(c), lon: c.lon, lat: c.lat }))
  const juntas = id === idPequenas(pais) ? PEQUENAS.get(pais)! : []
  const contorno = juntas.length ? juntas.map((j) => POR_ID.get(j)!.item) : [item]
  const centro = pais === 'US' ? undefined : geoCentroid({ type: 'FeatureCollection', features: contorno })
  // O Havaí aparece sozinho no quadro dele.
  const contexto = id === '15' ? [] : [...vizinhosDe(paises, pais), ...POR_PAIS.get(pais)!.filter((e) => e.estado.id !== id && e.estado.id !== '15' && !juntas.includes(e.estado.id)).map((e) => e.item)]
  return { cidades, mapa: { features: [], ...mapaDe(pais), centro, pontos, contorno, contexto } }
}

export function DominioAmerica({ regiao, alcance, paises, onVoltar, inicial }: DominioAmericaProps) {
  const soCidades = alcance === 'cidades'
  const pintou = usePintou()
  const daRegiao = paisesDaRegiao(regiao, soCidades)
  // Guardado: uma faixa nova a cada mudança da tela reposicionaria o mapa.
  const mapaPaises = useMemo(() => mapaDoDominio(regiao, soCidades, paises), [regiao, soCidades, paises])
  const [tela, setTela] = useState<Tela>(inicial ?? { t: 'paises' })
  useEffect(() => {
    anotarDominio(tela)
    return () => anotarDominio()
  }, [tela])
  useVoltaAndroid(tela, setTela)
  // Aberto direto nesta tela, pelos favoritos: o voltar sai daqui.
  const abriuAqui = inicial?.t === tela.t
  // Muda a cada partida para reler o progresso gravado.
  const [, setVersao] = useState(0)
  const paisAberto = tela.t === 'paises' ? null : tela.pais
  const [falhou, setFalhou] = useState(false)
  const [soFalta, setSoFalta] = useState(false)
  const bloqueio = useBloqueio()
  // Aviso de país bloqueado: o botão leva ao quiz de estados dele, que é o que libera.
  const irQuizEstados = (pais: string): Acao => ({ rotulo: TEXTOS.irQuiz, fazer: () => setTela({ t: 'quizEstados', pais, modo: 'clicar' }) })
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
    if (paisAberto && !POR_PAIS.has(paisAberto)) carregarPais(paisAberto).then(() => emFatias(prepararVizinhos(paises, paisAberto))).then(() => setVersao((v) => v + 1), () => setFalhou(true))
  }, [paisAberto, paises])

  // Na tela do país, o mapa do quiz de estados já vai sendo calculado.
  const naTelaDe = tela.t === 'pais' && POR_PAIS.has(tela.pais) ? tela.pais : undefined
  const grupoAberto = tela.t === 'pais' ? tela.grupo : undefined
  useEffect(() => {
    if (!naTelaDe) return
    const ids = grupoAberto === undefined ? null : gruposDe(naTelaDe)[grupoAberto]
    const features = POR_PAIS.get(naTelaDe)!.map((e) => comNome(e.item)).filter((i) => !ids || ids.includes(i.id))
    return adiantarMapa({ features, contexto: contextoDe(paises, naTelaDe, features), ...mapaDe(naTelaDe) })
  }, [naTelaDe, grupoAberto, paises])

  // Na escolha do modo, o das cidades também.
  const cidadesDe = tela.t === 'modo' && POR_PAIS.has(tela.pais) ? tela.id : undefined
  const pedidoAberto = tela.t === 'modo' ? tela.pedido : 0
  useEffect(() => {
    if (cidadesDe && paisAberto) return adiantarMapa(mapaDasCidades(paises, paisAberto, cidadesDe, pedidoAberto).mapa)
  }, [cidadesDe, paisAberto, pedidoAberto, paises])

  const paisesOrdenados = [...daRegiao].sort((a, b) => nomePais(a).localeCompare(nomePais(b), IDIOMA))
  // Credita o OpenStreetMap só onde há cidade dele.
  const usaOsm = tela.t !== 'paises' && POR_PAIS.get(tela.pais)?.some((e) => e.estado.cidades.some((c) => c.o))
  // As cidades do Havaí vêm do GeoNames; as dos outros estados dos EUA, do Census.
  const doCensus = tela.t !== 'paises' && tela.pais === 'US' && !('id' in tela && tela.id === '15')
  const rodape = (
    <p className="dominio-rodape">
      {doCensus ? TEXTOS.fonteCidades(anoCidadesEua) : TEXTOS.fonteCidadesGeoNames}
      {usaOsm && ` ${TEXTOS.fonteOsm}`}
    </p>
  )

  // O mapa e a lista levam mais de meio segundo em celular lento: o título aparece antes, e o toque responde na hora.
  if (tela.t === 'paises' && !pintou)
    return (
      <section className="dominio">
        <CabecalhoTela titulo={TELAS[regiao].titulo()} icone={<IconeContinente nome={regiao} />} onVoltar={onVoltar} />
      </section>
    )
  if (tela.t === 'paises') {
    const cores: Record<string, string> = {}
    // Lidas uma vez por desenho: cada uma soma o progresso de todas as cidades do país.
    const feito = new Map(daRegiao.map((a) => [a, fracaoPais(a, soCidades)]))
    for (const [id, f] of feito) cores[id] = corDominio(f)
    // No modo cidades, país sem nenhuma cidade liberada fica bloqueado: não abre e vai para o fim da lista.
    const livres = new Set(soCidades ? daRegiao.filter(paisLiberado) : daRegiao)
    const liberado = (a: string) => livres.has(a)
    const abrir = (pais: string) => {
      if (liberado(pais)) setTela(soCidades ? { t: 'cidades', pais } : { t: 'pais', pais })
    }
    const ordenados = [...paisesOrdenados].sort((a, b) => Number(liberado(b)) - Number(liberado(a)))
    const ultimo = localStorage.getItem(chaveUltimo)
    return (
      <section className="dominio">
        <CabecalhoTela titulo={TELAS[regiao].titulo()} icone={<IconeContinente nome={regiao} />} onVoltar={onVoltar} />
        {/* Tocando rápido, o mapa ainda não está calculado: de uma vez, parava a tela por 0,2 s num celular lento. */}
        <ComMapaPronto mapa={mapaPaises}>
          <p>{textoComCores(TEXTOS.dominioInstrucaoPais)}</p>
          {regiao === 'Europa' && <p className="dominio-aviso">{TEXTOS.avisoTerritorios}</p>}
          <GeoMap {...mapaPaises} cores={cores} onClique={(a) => (liberado(a) ? abrir(a) : bloqueio.tocar(a, TEXTOS.bloqueadoPais(nomePais(a)), irQuizEstados(a)))} />
          {bloqueio.aviso && <AvisoBloqueio texto={bloqueio.aviso} acao={bloqueio.acao} onFechar={bloqueio.fechar} />}
          {ultimo && daRegiao.includes(ultimo) && liberado(ultimo) && (
            <button type="button" onClick={() => abrir(ultimo)}>
              {TEXTOS.continuarPais(nomePais(ultimo))}
            </button>
          )}
          {filtro}
          <div className="grade-opcoes grade-paises">
            <AosPoucos>
            {ordenados.filter((a) => !soFalta || feito.get(a)! < 1).map((a) => (
              <button key={a} type="button" className={liberado(a) ? undefined : bloqueio.piscando === a ? 'bloqueado piscar' : 'bloqueado'} onClick={() => (liberado(a) ? abrir(a) : bloqueio.tocar(a, TEXTOS.bloqueadoPais(nomePais(a)), irQuizEstados(a)))}>
                {!liberado(a) && <><IconeInicio nome="cadeado" /> </>}
                <NomeBotao nome={nomePais(a)} />{soCidades ? <br /> : " "}
                {soCidades ? (
                  <small>{liberado(a) ? `${TEXTOS.cidadesRotulo} — ${porcento(fracaoCidades(a))}` : TEXTOS.liberaCom(faltamParaLiberar(progressoEstados(a), totalEstados(a)))}</small>
                ) : (
                  <small>{porcento(feito.get(a)!)}</small>
                )}
                {soCidades && (
                  <span className={liberado(a) ? "barra-desbloqueio sem-marca" : "barra-desbloqueio"} aria-hidden="true">
                    <span style={{ width: `${(liberado(a) ? fracaoCidades(a) : fracaoEstados(a)) * 100}%` }} />
                  </span>
                )}
              </button>
            ))}
            </AosPoucos>
          </div>
          {rodape}
          {bloqueio.aviso && <AvisoBloqueio texto={bloqueio.aviso} acao={bloqueio.acao} onFechar={bloqueio.fechar} />}
        </ComMapaPronto>
      </section>
    )
  }

  if (!POR_PAIS.has(tela.pais))
    return (
      <section className="dominio">
        <CabecalhoTela titulo={nomePais(tela.pais)} icone={<IconeContinente nome={regiao} />} onVoltar={() => { setFalhou(false); setTela({ t: 'paises' }) }} />
        <p>{falhou ? TEXTOS.erroDados : TEXTOS.carregando}</p>
        {falhou && <button type="button" onClick={() => location.reload()}>{TEXTOS.tentarDeNovo}</button>}
      </section>
    )
  const doPais = POR_PAIS.get(tela.pais)!
  // País de uma região só (Kiribati, Mônaco): a lista de regiões teria um botão com o nome do próprio país; abre direto nos níveis.
  const unica = doPais.length === 1 ? doPais[0].estado.id : undefined
  const termo = divisao(tela.pais, IDIOMA)
  const eua = tela.pais === 'US'
  const mapa = mapaDe(tela.pais)
  const deFora = vizinhosDe(paises, tela.pais)

  if (tela.t === 'pais') {
    const { pais } = tela
    const grupo = tela.grupo
    const grupos = gruposDe(pais)
    const doGrupo = grupo === undefined ? doPais : doPais.filter((e) => grupos[grupo].includes(e.estado.id))
    const comCapitais = comCapital(doPais).filter((i) => doGrupo.some((e) => e.estado.id === i.id))
    // Fora do objeto quando não há grupo, para o voltar reconhecer a tela.
    const noGrupo = grupo === undefined ? {} : { grupo }
    return (
      <section className="dominio">
        <CabecalhoTela
          favorito={grupo === undefined && doPais.length > 1 ? `dom:estados:${pais}` : undefined}
          titulo={nomePais(pais) + (grupo === undefined ? '' : ` · ${TEXTOS.grupo(grupo + 1)}`)}
          icone={<IconeContinente nome={regiao} />}
          onVoltar={() => (grupo !== undefined ? setTela({ t: 'pais', pais }) : abriuAqui ? onVoltar() : setTela({ t: 'paises' }))}
        />
        <ListaItens key={grupo ?? 'todos'} nomes={doGrupo.map((e) => nomeDe(e.estado.id))} />
        <div className="lista-botoes">
          {(doGrupo.length < 2 ? [] : (['clicar', 'digitar'] as const)).map((modo) => (
            <button key={modo} type="button" onClick={() => setTela({ t: 'quizEstados', pais, modo, ...noGrupo })}>
              {TEXTOS.quizEstados(termo)} · {modo === 'clicar' ? TEXTOS.modoClicar : TEXTOS.modoDigitar} <small>—&nbsp;{porcento(fracaoNoGrupo(chavePais(pais), modo, grupo))}</small>
            </button>
          ))}
          {(comCapitais.length < 2 ? [] : (['clicar', 'digitar'] as const)).map((modo) => (
            <button key={`c-${modo}`} type="button" onClick={() => setTela({ t: 'quizEstados', pais, modo, capitais: true, ...noGrupo })}>
              {TEXTOS.quizCapitais(termo)} · {modo === 'clicar' ? TEXTOS.modoClicar : TEXTOS.modoDigitar} <small>—&nbsp;{porcento(fracaoNoGrupo(`capitais:${pais}`, modo, grupo))}</small>
            </button>
          ))}
        </div>
        {grupo !== undefined && <p className="dominio-rodape">{TEXTOS.treinoGrupo}</p>}
        {grupo === undefined && grupos.length > 0 && (
          <>
            <h3>{TEXTOS.porGrupos}</h3>
            <div className="lista-botoes">
              {grupos.map((ids, i) => (
                <button key={i} type="button" onClick={() => setTela({ t: 'pais', pais, grupo: i })}>
                  {TEXTOS.grupo(i + 1)} <small>—&nbsp;{porcento(fracaoGrupo(pais, i))}</small>
                  <br />
                  <small>{ids.map((i) => nomeDe(i)).join(', ')}</small>
                </button>
              ))}
            </div>
          </>
        )}
        {grupo === undefined && (
          <ApagarDados
            nome={nomePais(pais)}
            onApagar={() => {
              apagarDadosPais(pais, [idPequenas(pais), ...doPais.map((e) => e.estado.id)], eua ? 'dom:eua' : 'dom:am')
              setVersao((v) => v + 1)
            }}
          />
        )}
        {rodape}
      </section>
    )
  }

  if (tela.t === 'quizEstados') {
    const { pais, modo, capitais, grupo } = tela
    const ids = grupo === undefined ? null : gruposDe(pais)[grupo]
    const itens = (capitais ? comCapital(doPais) : doPais.map((e) => comNome(e.item))).filter((i) => !ids || ids.includes(i.id))
    const chaveQuiz = chaveModo(chaveGrupo(capitais ? `capitais:${pais}` : chavePais(pais), grupo), modo)
    const Jogo = modo === 'clicar' ? ClickGame : TypeGame
    const titulo = (capitais ? TEXTOS.quizCapitais : TEXTOS.quizEstados)(divisao(pais, IDIOMA))
    return (
      <div className="jogo-tela ajustada">
        {grupo !== undefined && <p className="dominio-rodape">{TEXTOS.treinoGrupo}</p>}
        <MiniMapa paises={paises} pais={pais} />
        <Jogo
          key={`e-${chaveQuiz}`}
          onSair={() => setTela({ t: 'pais', pais, ...(grupo === undefined ? {} : { grupo }) })}
          tituloQuiz={`${nomePais(pais)} · ${titulo}`}
          pais={{ alpha2: pais, nome: nomePais(pais) }}
          dica={capitais ? titulo : undefined}
          features={itens}
          contexto={contextoDe(paises, pais, itens)}
          {...mapa}
          aliases={modo === 'clicar' ? undefined : { ...aliasesSemTipo(itens.map((i) => ({ id: i.id, nome: i.properties.name, ingles: capitais ? capitalDe(i.id, 'en') : nomeDe(i.id, 'en') }))), ...(eua && !capitais ? APELIDOS_EUA : {}) }}
          onFim={(tempoMs: number, acertos: number, completo: boolean, valeTempo: boolean = true, depois: number = 0) => {
            registrarProgresso(chaveQuiz, 0, { acertos, depois, total: itens.length, tempoMs, completo: completo && valeTempo })
            // O grupo tem id próprio: fazer um pedaço não conta como o quiz do país.
            registrarPartida(chaveGrupo(capitais ? `dom:capitais:${pais}` : `dom:estados:${pais}`, grupo), modo, { tempoMs, acertos, total: itens.length, completo, valeTempo })
            setVersao((v) => v + 1)
          }}
        />
      </div>
    )
  }

  if (tela.t === 'cidades' && !unica) {
    const { pais } = tela
    const comCidades = doPais.map((e) => e.estado).filter((e) => e.cidades.length > 0).sort(porNome)
    const cores: Record<string, string> = {}
    const juntas = PEQUENAS.get(pais) ?? []
    const alvo = (id: string) => (juntas.includes(id) ? idPequenas(pais) : id)
    const abertas = liberadas(pais)
    const aberta = (id: string) => (id === idPequenas(pais) ? juntas.some((j) => abertas.has(j)) : abertas.has(id))
    for (const e of comCidades) cores[e.id] = corDominio(dominioEstado(alvo(e.id)))
    // Desbloqueadas primeiro; dentro de cada grupo, a ordem do alfabeto.
    const listadas = [...comCidades.filter((e) => !juntas.includes(e.id)).map((e) => e.id), ...(juntas.length ? [idPequenas(pais)] : [])].sort((a, b) => Number(aberta(b)) - Number(aberta(a)))
    const itens = doPais.filter((e) => e.estado.cidades.length > 0).map((e) => comNome(e.item))
    const semCidades = doPais.filter((e) => e.estado.cidades.length === 0).map((e) => nomeDe(e.estado.id))
    return (
      <section className="dominio">
        <CabecalhoTela titulo={TEXTOS.quizCidades} icone={<IconeContinente nome={regiao} />} onVoltar={() => setTela(soCidades ? { t: 'paises' } : { t: 'pais', pais })} />
        {!abertas.size && (
          <p className="dominio-aviso">
            {TEXTOS.desbloqueioCidades(termo)} {TEXTOS.faltamAcertos(faltamParaLiberar(progressoEstados(pais), doPais.length))}
          </p>
        )}
        {doPais.length > comCidades.length && <p className="dominio-aviso">{TEXTOS.semCidadesNaFonte(semCidades.length)} {semCidades.join(', ')}</p>}
        <ComMapaPronto key={pais} mapa={{ features: itens, contexto: deFora, ...mapa }}>
        {filtro}
        <GeoMap features={itens} contexto={deFora} {...mapa} cores={cores} onClique={(id) => aberta(alvo(id)) && setTela({ t: 'niveis', pais, id: alvo(id) })} />
        <div className="grade-opcoes grade-paises">
          <AosPoucos>
          {listadas.filter((id) => !soFalta || dominioEstado(id) < 1).map((id) => (
            <button
              key={id}
              type="button"
              className={aberta(id) ? undefined : bloqueio.piscando === id ? 'bloqueado piscar' : 'bloqueado'}
              onClick={() => (aberta(id) ? setTela({ t: 'niveis', pais, id }) : bloqueio.tocar(id, `${TEXTOS.desbloqueioCidades(termo)} ${TEXTOS.faltamAcertos(faltamParaLiberar(progressoEstados(pais), doPais.length))}`, irQuizEstados(pais)))}
            >
              {!aberta(id) && <><IconeInicio nome="cadeado" /> </>}
              <NomeBotao nome={nomeDe(id)} /> <small>{porcento(dominioEstado(id))}</small>
            </button>
          ))}
          </AosPoucos>
        </div>
        {bloqueio.aviso && <AvisoBloqueio texto={bloqueio.aviso} acao={bloqueio.acao} onFechar={bloqueio.fechar} />}
        {rodape}
        </ComMapaPronto>
      </section>
    )
  }

  if (tela.t === 'niveis' || tela.t === 'cidades') {
    const { pais } = tela
    const id = tela.t === 'niveis' ? tela.id : unica!
    const { estado } = POR_ID.get(id)!
    const disponiveis = estado.cidades.length
    // Níveis acima do total do estado viram o mesmo quiz: mostra só o primeiro deles.
    const opcoes = opcoesNivel(disponiveis).filter((o, i, a) => i === 0 || o.efetivo !== a[i - 1].efetivo)
    const juntas = id === idPequenas(pais) ? PEQUENAS.get(pais)! : []
    // Juntas passando de 50: dá para jogar todas também.
    if (juntas.length && disponiveis > 50) opcoes.push({ pedido: disponiveis, efetivo: disponiveis })
    return (
      <section className="dominio">
        <CabecalhoTela favorito={`dom:${eua ? 'eua' : 'am'}:${id}`} titulo={unica ? nomePais(pais) : `${nomeDe(id)} (${nomePais(pais)})`} icone={<IconeContinente nome={regiao} />} onVoltar={() => (abriuAqui ? onVoltar() : setTela(unica ? { t: 'paises' } : { t: 'cidades', pais }))} />
        {juntas.length > 0 && <p className="dominio-aviso">{juntas.map((i) => nomeDe(i)).join(', ')}</p>}
        <div className="lista-botoes">
          {opcoes.map((o) => (
            <button key={o.pedido} type="button" onClick={() => setTela({ t: 'modo', pais, id, pedido: o.pedido })}>
              {o.efetivo > 50 ? TEXTOS.todasCidades(o.efetivo) : rotuloNivel(estado.cidades, o.efetivo)} <small className="nivel-progresso">{progressoTexto(id, o.pedido)} {medalha(fracao(lerProgresso(id, o.pedido) ?? { acertos: 0, total: 0 }))}</small>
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
        <CabecalhoTela
          titulo={`${nomeDe(id)} · ${rotuloNivel(estado.cidades, Math.min(pedido, estado.cidades.length))}`}
          icone={<IconeContinente nome={regiao} />}
          onVoltar={() => setTela(unica ? { t: 'cidades', pais } : { t: 'niveis', pais, id })}
        />
        <ListaItens nomes={mapaDasCidades(paises, pais, id, pedido).mapa.pontos.map((p) => p.nome)} />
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

  const { pais, id, pedido, modo } = tela
  const { estado } = POR_ID.get(id)!
  const { cidades, mapa: doJogo } = mapaDasCidades(paises, pais, id, pedido)
  const titulo = `${nomeDe(id)} · ${rotuloNivel(estado.cidades, cidades.length)}`
  // Nas regiões juntadas, a revisão pergunta pelo estado de origem, e o nome repetido perde o "(estado)", que daria a resposta.
  const aoCidade = (nome: string, acertou: boolean) => {
    const origem = cidades.find((c) => c.nome === nome)?.u ?? id
    registrarResposta(`cidade:${origem}:${nome.replace(` (${POR_ID.get(origem)!.estado.nome})`, '')}`, acertou)
  }
  const aoFim = (tempoMs: number, acertos: number, completo: boolean, valeTempo: boolean = true, depois: number = 0) => {
    registrarProgresso(id, pedido, { acertos, depois, total: cidades.length, tempoMs, completo: completo && valeTempo })
    registrarPartida(`dom:${eua ? 'eua' : 'am'}:${id}`, modo, { tempoMs, acertos, total: cidades.length, completo, valeTempo })
    setVersao((v) => v + 1)
  }

  return (
    <div className="jogo-tela ajustada">
        <MiniMapa paises={paises} pais={pais} />
      {modo === 'clicar' ? (
        <ClickGame key={`c-${id}-${pedido}`} onSair={() => setTela({ t: 'modo', pais, id, pedido })} tituloQuiz={titulo} pais={{ alpha2: pais, nome: nomePais(pais) }} {...doJogo} aoItem={aoCidade} onFim={aoFim} />
      ) : (
        <TypeGame
          key={`d-${id}-${pedido}`}
          onSair={() => setTela({ t: 'modo', pais, id, pedido })}
          tituloQuiz={titulo}
          pais={{ alpha2: pais, nome: nomePais(pais) }}
          {...doJogo}
          aliases={aliasesCidades(doJogo.pontos.map((p, i) => ({ ...p, outros: [cidades[i].nome, ...(cidades[i].a ? [cidades[i].a!] : [])] })))}
          aoItem={aoCidade}
          onFim={aoFim}
        />
      )}
    </div>
  )
}
