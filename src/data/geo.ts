// Carrega as geometrias dos pacotes locais (world-atlas, us-atlas). Nada vem de CDN.
import { feature } from 'topojson-client'
import { geoArea } from 'd3-geo'
import type { Feature, FeatureCollection, Geometry } from 'geojson'
import type { GeometryCollection, Topology } from 'topojson-specification'
import estadosEn from './estadosEua.json'
import { countries } from './nomesPaises'
import type { Idioma } from '../i18n/idiomas'

export interface Item extends Feature<Geometry, { name: string }> {
  id: string
}

// Entidades sem código numérico ISO no world-atlas, casadas pelo nome presente no dado.
const NOME_PARA_ID: Record<string, string> = { Kosovo: 'XK' }

// Nome oficial em inglês dos 50 estados (Census), usado em todos os idiomas.
export const ESTADOS_EN: Record<string, string> = estadosEn

// Nomes em português dos 50 estados, pela chave FIPS (us-atlas).
// Fonte: Wikidata (rótulo pt, P300 US-XX), exceto Arizona: rótulo pt ausente no Wikidata;
// título "Arizona" confirmado no pt.wikipedia. Ver DATA_SOURCES.md.
export const ESTADOS_PT: Record<string, string> = {
  '01': 'Alabama', '02': 'Alasca', '04': 'Arizona', '05': 'Arkansas', '06': 'Califórnia',
  '08': 'Colorado', '09': 'Connecticut', '10': 'Delaware', '12': 'Flórida', '13': 'Geórgia',
  '15': 'Havaí', '16': 'Idaho', '17': 'Illinois', '18': 'Indiana', '19': 'Iowa',
  '20': 'Kansas', '21': 'Kentucky', '22': 'Luisiana', '23': 'Maine', '24': 'Maryland',
  '25': 'Massachusetts', '26': 'Michigan', '27': 'Minnesota', '28': 'Mississippi', '29': 'Missouri',
  '30': 'Montana', '31': 'Nebraska', '32': 'Nevada', '33': 'Nova Hampshire', '34': 'Nova Jérsia',
  '35': 'Novo México', '36': 'Nova Iorque', '37': 'Carolina do Norte', '38': 'Dakota do Norte', '39': 'Ohio',
  '40': 'Oklahoma', '41': 'Óregon', '42': 'Pensilvânia', '44': 'Rhode Island', '45': 'Carolina do Sul',
  '46': 'Dakota do Sul', '47': 'Tennessee', '48': 'Texas', '49': 'Utah', '50': 'Vermont',
  '51': 'Virgínia', '53': 'Washington', '54': 'Virgínia Ocidental', '55': 'Wisconsin', '56': 'Wyoming',
}

// Países: id ISO alpha-2, nome em português pelo i18n-iso-countries.
// Em caso de geometrias duplicadas para o mesmo id (ex.: Ilha Ashmore e Cartier e Austrália),
// fica a de maior área.
export async function carregarPaises(idioma: Idioma): Promise<Item[]> {
  const topo = (await import('world-atlas/countries-50m.json')).default as unknown as Topology
  const fc = feature(topo, topo.objects.countries as GeometryCollection) as FeatureCollection<Geometry, { name: string }>
  const porId = new Map<string, Item>()
  for (const f of fc.features) {
    const nome = f.properties?.name ?? ''
    const id =
      (f.id != null ? countries.numericToAlpha2(String(f.id).padStart(3, '0')) : undefined) ?? NOME_PARA_ID[nome]
    if (!id) continue
    const item: Item = {
      type: 'Feature',
      id,
      geometry: f.geometry,
      properties: { name: (idioma === 'pt' ? undefined : countries.getName(id, idioma)) ?? countries.getName(id, 'pt') ?? nome },
    }
    const atual = porId.get(id)
    if (!atual || geoArea(item) > geoArea(atual)) porId.set(id, item)
  }
  return [...porId.values()]
}

// Estados dos EUA, sem DC. Id FIPS de 2 dígitos.
export async function carregarEstados(): Promise<Item[]> {
  const topo = (await import('us-atlas/states-albers-10m.json')).default as unknown as Topology
  const fc = feature(topo, topo.objects.states as GeometryCollection) as FeatureCollection<Geometry, { name: string }>
  return fc.features
    .filter((f) => f.properties?.name !== 'District of Columbia')
    .map((f) => {
      const id = String(f.id)
      return { type: 'Feature', id, geometry: f.geometry, properties: { name: ESTADOS_EN[id] ?? '' } }
    })
}

// Estados em longitude/latitude, para o modo Domínio EUA (cidades usam a mesma projeção Albers dos EUA).
export async function carregarEstadosLonLat(): Promise<Item[]> {
  const topo = (await import('us-atlas/states-10m.json')).default as unknown as Topology
  const fc = feature(topo, topo.objects.states as GeometryCollection) as FeatureCollection<Geometry, { name: string }>
  return fc.features
    .filter((f) => f.properties?.name !== 'District of Columbia')
    .map((f) => {
      const id = String(f.id)
      return { type: 'Feature', id, geometry: f.geometry, properties: { name: ESTADOS_EN[id] ?? '' } }
    })
}
