// Carrega as geometrias dos pacotes locais (world-atlas, us-atlas). Nada vem de CDN.
import { feature, merge } from 'topojson-client'
import nomesLocais from './nomesLocais.json'
import { geoArea, geoContains } from 'd3-geo'
import type { Feature, FeatureCollection, Geometry, MultiPolygon, Polygon, Position } from 'geojson'
import type { GeometryCollection, MultiPolygon as TopoMultiPolygon, Topology } from 'topojson-specification'
import { geometriasSimples } from '../components/simplificar'
import { comPedacos } from '../components/mapaLeve'
import estadosEn from './estadosEua.json'
import MUNDO from './world.json'
import { countries } from './nomesPaises'
import PAISES_FALTANTES from './paisesFaltantes.json'
import ILHAS_PEQUENAS from './ilhasPequenas.json'
import type { Idioma } from '../i18n/idiomas'
import { deTexto } from './emTexto'

export interface Item extends Feature<Geometry, { name: string; local?: string }> {
  id: string
  // Contorno simplificado, para o mapa afastado.
  leve?: Geometry
  // Pedaço juntado ao país (Somalilândia): o quiz de estados não tem divisões ali e o mostra como vizinho.
  pedaco?: Geometry
  // Só tapa o vão entre os estados e o país vizinho, que vêm de fontes diferentes.
  vao?: boolean
}

// Entidades sem código numérico ISO no world-atlas, casadas pelo nome presente no dado.
const NOME_PARA_ID: Record<string, string> = { Kosovo: 'XK' }

// Nome oficial em inglês dos 50 estados (Census).
// Nomes no português do Brasil (world.json); o pacote de idiomas usa a grafia de Portugal ("Polónia").
const NOMES_BR = new Map(MUNDO.flatMap((c) => c.subregioes.flatMap((s) => s.paises.map((p) => [p.alpha2, p.nome] as const))))

export const ESTADOS_EN: Record<string, string> = estadosEn

// Nomes em espanhol (conhecimento do modelo, não há fonte no projeto; marcados para revisão em DATA_SOURCES.md).
export const ESTADOS_ES: Record<string, string> = {
  '10': 'Delaware',
  '11': 'Distrito de Columbia',
  '12': 'Florida',
  '13': 'Georgia',
  '15': 'Hawái',
  '16': 'Idaho',
  '17': 'Illinois',
  '18': 'Indiana',
  '19': 'Iowa',
  '20': 'Kansas',
  '21': 'Kentucky',
  '22': 'Luisiana',
  '23': 'Maine',
  '24': 'Maryland',
  '25': 'Massachusetts',
  '26': 'Míchigan',
  '27': 'Minnesota',
  '28': 'Misisipi',
  '29': 'Misuri',
  '30': 'Montana',
  '31': 'Nebraska',
  '32': 'Nevada',
  '33': 'Nuevo Hampshire',
  '34': 'Nueva Jersey',
  '35': 'Nuevo México',
  '36': 'Nueva York',
  '37': 'Carolina del Norte',
  '38': 'Dakota del Norte',
  '39': 'Ohio',
  '40': 'Oklahoma',
  '41': 'Oregón',
  '42': 'Pensilvania',
  '44': 'Rhode Island',
  '45': 'Carolina del Sur',
  '46': 'Dakota del Sur',
  '47': 'Tennessee',
  '48': 'Texas',
  '49': 'Utah',
  '50': 'Vermont',
  '51': 'Virginia',
  '53': 'Washington',
  '54': 'Virginia Occidental',
  '55': 'Wisconsin',
  '56': 'Wyoming',
  '01': 'Alabama',
  '02': 'Alaska',
  '04': 'Arizona',
  '05': 'Arkansas',
  '06': 'California',
  '08': 'Colorado',
  '09': 'Connecticut',
}

// Nome do estado no idioma escolhido.
export function nomeEstado(id: string, idioma: Idioma): string {
  const mapa = idioma === 'pt' ? ESTADOS_PT : idioma === 'es' ? ESTADOS_ES : ESTADOS_EN // outros idiomas: nome em inglês até haver dado
  return mapa[id] ?? ESTADOS_EN[id] ?? ''
}

// Nomes em português dos 50 estados, pela chave FIPS (us-atlas).
// Fonte: Wikidata (rótulo pt-br onde ele difere do pt; P300 US-XX), exceto Arizona: rótulo pt ausente no Wikidata;
// título "Arizona" confirmado no pt.wikipedia. Ver DATA_SOURCES.md.
export const ESTADOS_PT: Record<string, string> = {
  '01': 'Alabama', '02': 'Alasca', '04': 'Arizona', '05': 'Arkansas', '06': 'Califórnia',
  '08': 'Colorado', '09': 'Connecticut', '10': 'Delaware', '12': 'Flórida', '13': 'Geórgia',
  '15': 'Havaí', '16': 'Idaho', '17': 'Illinois', '18': 'Indiana', '19': 'Iowa',
  '20': 'Kansas', '21': 'Kentucky', '22': 'Luisiana', '23': 'Maine', '24': 'Maryland',
  '25': 'Massachusetts', '26': 'Michigan', '27': 'Minnesota', '28': 'Mississippi', '29': 'Missouri',
  '30': 'Montana', '31': 'Nebraska', '32': 'Nevada', '33': 'New Hampshire', '34': 'Nova Jérsei',
  '35': 'Novo México', '36': 'Nova Iorque', '37': 'Carolina do Norte', '38': 'Dakota do Norte', '39': 'Ohio',
  '40': 'Oklahoma', '41': 'Oregon', '42': 'Pensilvânia', '44': 'Rhode Island', '45': 'Carolina do Sul',
  '46': 'Dakota do Sul', '47': 'Tennessee', '48': 'Texas', '49': 'Utah', '50': 'Vermont',
  '51': 'Virgínia', '53': 'Washington', '54': 'Virgínia Ocidental', '55': 'Wisconsin', '56': 'Wyoming',
}

// Deixa a tela desenhar no meio de uma conta longa: de uma vez só, a tela inicial parava 0,13 s num celular fraco.
function emFatias() {
  let inicio = performance.now()
  return async () => {
    if (performance.now() - inicio < 8) return
    await new Promise((r) => setTimeout(r))
    inicio = performance.now()
  }
}

// Paralelo que separa o Marrocos do Saara Ocidental na visão da ONU (Natural Earth, data/fontes/ne_10m_pontos_de_vista.geojson).
const DIVISA_DO_SAARA = 27.662

// Um contorno sem ilhas nem buracos em dois, pelo paralelo: norte e sul. O ponto do corte é o mesmo nos dois.
export function cortarNaLatitude(g: MultiPolygon, lat: number): [MultiPolygon, MultiPolygon] {
  const lados: [Position[], Position[]] = [[], []]
  const anel = g.coordinates.flat().reduce((a, b) => (b.length > a.length ? b : a))
  anel.slice(1).forEach((b, i) => {
    const a = anel[i]
    lados[a[1] >= lat ? 0 : 1].push(a)
    if (a[1] >= lat === b[1] >= lat) return
    const corte = [a[0] + ((b[0] - a[0]) * (lat - a[1])) / (b[1] - a[1]), lat]
    for (const l of lados) l.push(corte)
  })
  return lados.map((l) => ({ type: 'MultiPolygon', coordinates: [[[...l, l[0]]]] })) as [MultiPolygon, MultiPolygon]
}

// Países: id ISO alpha-2, nome em português pelo i18n-iso-countries.
// Em caso de geometrias duplicadas para o mesmo id (ex.: Ilha Ashmore e Cartier e Austrália),
// fica a de maior área.
// Junta e corta os contornos da própria malha: os de outro arquivo não casavam com os vizinhos, e a fronteira saía em duas linhas quase juntas, que pareciam uma grossa.
function aplicarPontoDeVista(porId: Map<string, Item>, topos: { geometry: Topology; leve: Topology }) {
  const crimeia = (p: Position[][]) => geoContains({ type: 'Polygon', coordinates: p }, [34.2, 45.2])
  const achar = (topo: Topology, numero: string) => (topo.objects.countries as GeometryCollection).geometries.find((g) => g.id === numero) as TopoMultiPolygon
  for (const campo of ['geometry', 'leve'] as const) {
    const topo = topos[campo]
    const [ucrania, russia, marrocos, saara] = ['804', '643', '504', '732'].map((n) => achar(topo, n))
    const pedaco = russia.arcs.filter((arcs) => crimeia((feature(topo, { type: 'Polygon', arcs }).geometry as Polygon).coordinates))
    porId.set('UA', { ...porId.get('UA')!, [campo]: merge(topo, [ucrania, { type: 'MultiPolygon', arcs: pedaco }]) })
    const [norte, sul] = cortarNaLatitude(merge(topo, [marrocos, saara]), DIVISA_DO_SAARA)
    porId.set('MA', { ...porId.get('MA')!, [campo]: norte })
    porId.set('EH', { ...porId.get('EH')!, [campo]: sul })
  }
  const russia = porId.get('RU')
  if (russia?.geometry.type === 'MultiPolygon') {
    const coordinates = russia.geometry.coordinates.filter((p) => !geoContains({ type: 'Polygon', coordinates: p }, [34.2, 45.2]))
    const leve = russia.leve?.type === 'MultiPolygon' ? { ...russia.leve, coordinates: russia.leve.coordinates.filter((p) => !geoContains({ type: 'Polygon', coordinates: p }, [34.2, 45.2])) } : russia.leve
    porId.set('RU', { ...russia, geometry: { type: 'MultiPolygon', coordinates }, leve })
  }
}

// vista: fora de 'controle' (quem controla, o padrão do world-atlas), Saara Ocidental inteiro e Crimeia na Ucrânia.
// Pelos arquivos do Natural Earth, Brasil, Espanha e EUA desenham igual, então 'idioma' coincide com 'onu'.
export async function carregarPaises(idioma: Idioma, vista: 'onu' | 'controle' | 'idioma' = 'onu'): Promise<Item[]> {
  const respirar = emFatias()
  const arquivos = await Promise.all([import('world-atlas/countries-50m.json'), import('./paisesLeves.json'), import('./contornosIlhas.json')])
  await respirar()
  const topo = deTexto<Topology>(arquivos[0].default)
  await respirar()
  const arcs = deTexto<Topology['arcs']>(arquivos[1].default)
  await respirar()
  const contornosIlhas = deTexto<Record<string, Geometry>>(arquivos[2].default)
  await respirar()
  const geometrias = (topo.objects.countries as GeometryCollection<{ name: string }>).geometries
  const porId = new Map<string, Item>()
  // Contorno leve já simplificado (scripts/dados/build-paises-leves.mjs): fazer isso a cada abertura segurava o celular.
  const topoLeve = { ...topo, arcs }
  const [juntos, juntosLeves] = [comPedacos(topo), comPedacos(topoLeve)]
  for (const g of geometrias) {
    await respirar()
    const f = feature(topo, g) as Feature<Geometry, { name: string }>
    const nome = f.properties?.name ?? ''
    const id =
      (f.id != null ? countries.numericToAlpha2(String(f.id).padStart(3, '0')) : undefined) ?? NOME_PARA_ID[nome]
    if (!id) continue
    const item: Item = {
      type: 'Feature',
      id,
      geometry: juntos.get(id)?.inteiro ?? f.geometry,
      leve: juntosLeves.get(id)?.inteiro ?? (feature(topoLeve, g) as Feature).geometry ?? undefined,
      pedaco: juntos.get(id)?.pedaco,
      properties: { name: (idioma === 'pt' ? NOMES_BR.get(id) : countries.getName(id, idioma)) ?? countries.getName(id, 'pt') ?? nome, local: (nomesLocais as Record<string, { nome: string }>)[id]?.nome },
    }
    const atual = porId.get(id)
    if (!atual || geoArea(item) > geoArea(atual)) porId.set(id, item)
  }
  // Países que o world-atlas não traz (Tuvalu, Gibraltar, Ilhas Menores Distantes dos EUA): do Natural Earth 10m.
  for (const [id, geometry] of Object.entries(PAISES_FALTANTES)) {
    if (porId.has(id)) continue
    porId.set(id, { type: 'Feature', id, geometry: geometry as Geometry, properties: { name: (idioma === 'pt' ? NOMES_BR.get(id) : countries.getName(id, idioma)) ?? countries.getName(id, 'pt') ?? id } })
  }
  // Ilhas pequenas de países pequenos (Natural Earth 10m): entram no contorno e no mapa afastado.
  for (const [id, ilhas] of Object.entries(ILHAS_PEQUENAS as Record<string, { type: 'MultiPolygon'; coordinates: number[][][][] }>)) {
    const item = porId.get(id)
    if (!item) continue
    const junta = (g: Geometry | undefined): Geometry | undefined =>
      g && (g.type === 'Polygon' || g.type === 'MultiPolygon') ? { type: 'MultiPolygon', coordinates: [...(g.type === 'Polygon' ? [g.coordinates] : g.coordinates), ...ilhas.coordinates] } : g
    porId.set(id, { ...item, geometry: junta(item.geometry)!, leve: junta(item.leve) })
  }
  // País-ilha com o contorno detalhado inteiro, só de perto: no 50m, Barbados tinha 9 pontos. O mapa afastado segue com o leve.
  for (const [id, geometry] of Object.entries(contornosIlhas)) {
    const item = porId.get(id)
    if (item) porId.set(id, { ...item, geometry })
  }
  if (vista !== 'controle') aplicarPontoDeVista(porId, { geometry: topo, leve: topoLeve })
  return [...porId.values()]
}

// Países pequenos com vizinho de terra, com o contorno detalhado, só para o quiz do contorno (scripts/dados/build-contornos.mjs).
export async function carregarContornos(): Promise<Item[]> {
  const contornos = (await import('./contornos.json')).default as unknown as Record<string, Geometry>
  return Object.entries(contornos).map(([id, geometry]) => ({ type: 'Feature', id, geometry, properties: { name: id } }))
}

// Estados dos EUA em longitude/latitude, sem DC. Id FIPS de 2 dígitos.
export async function carregarEstadosLonLat(idioma: Idioma): Promise<Item[]> {
  const topo = deTexto<Topology>((await import('us-atlas/states-10m.json')).default)
  const fc = feature(topo, topo.objects.states as GeometryCollection) as FeatureCollection<Geometry, { name: string }>
  const leves = geometriasSimples(topo, 'states', 0.05)
  return fc.features
    .map((f, i) => ({ ...f, leve: leves[i] ?? undefined }))
    .filter((f) => String(f.id) in ESTADOS_EN) // só os 50 estados: sem DC e sem territórios
    .map((f) => {
      const id = String(f.id)
      return { type: 'Feature', id, geometry: f.geometry, leve: f.leve, properties: { name: nomeEstado(id, idioma) } }
    })
}
