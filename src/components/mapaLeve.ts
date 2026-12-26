// Contornos mais leves dos países (world-atlas 110m, mesma fonte Natural Earth do 50m), por id ISO alpha-2.
// Usados no quiz do mundo com o zoom baixo e nos países de fundo distantes; países fora desta lista ficam no contorno detalhado.
import { feature, merge } from 'topojson-client'
import type { Geometry } from 'geojson'
import type { GeometryCollection, MultiPolygon, Polygon, Topology } from 'topojson-specification'
import topo110 from 'world-atlas/countries-110m.json'
import type { Item } from '../data/geo'
import { deTexto } from '../data/emTexto'
import { countries } from '../data/nomesPaises'
import { caixaEmGraus, poligonos, type Caixa } from './mapaGeometria'

let cache: Map<string, Geometry> | undefined

export const SEM_LEVE = new Set(['IN', 'BD'])

// Pedaços que o world-atlas traz separados e sem código, e o dono deles no mapa: sem isto, viravam mar. Somália e Chipre são os da visão da ONU;
// o Siachen segue a linha de controle, como o resto da Caxemira na fonte.
const PEDACOS: Record<string, string> = { Somaliland: 'SO', 'N. Cyprus': 'CY', 'Siachen Glacier': 'IN' }

// Cada dono com o seu pedaço, num contorno só, e o pedaço sozinho.
export function comPedacos(topo: Topology): Map<string, { inteiro: Geometry; pedaco: Geometry }> {
  const paises = (topo.objects.countries as GeometryCollection).geometries
  const juntos = new Map<string, { inteiro: Geometry; pedaco: Geometry }>()
  for (const p of paises) {
    const id = PEDACOS[(p.properties as { name?: string } | undefined)?.name ?? '']
    const dono = id && paises.find((g) => g.id != null && countries.numericToAlpha2(String(g.id).padStart(3, '0')) === id)
    if (dono) juntos.set(id, { inteiro: merge(topo, [dono, p] as (Polygon | MultiPolygon)[]), pedaco: merge(topo, [p] as (Polygon | MultiPolygon)[]) })
  }
  return juntos
}

export function geometriasLeves(): Map<string, Geometry> {
  if (cache) return cache
  const topo = deTexto<Topology>(topo110)
  const fc = feature(topo, topo.objects.countries as GeometryCollection)
  cache = new Map()
  for (const f of fc.features) {
    const id = f.id != null ? countries.numericToAlpha2(String(f.id).padStart(3, '0')) : undefined
    // Índia e Bangladesh: a versão de 110 mil deixa uma fenda de água entre as duas. Usam o desenho detalhado.
    if (id && f.geometry && !SEM_LEVE.has(id)) cache.set(id, f.geometry)
  }
  for (const [id, { inteiro }] of comPedacos(topo)) if (!SEM_LEVE.has(id)) cache.set(id, inteiro)
  return cache
}

// Caixa da maior parte do país: a Guiana Francesa não leva a Europa até o equador.
const area = ([[o, s], [l, n]]: Caixa) => (l - o) * (n - s)
const caixaPrincipal = (f: Item) =>
  poligonos(f)
    .map((coordinates) => caixaEmGraus({ ...f, geometry: { type: 'Polygon', coordinates } }))
    .reduce((a, b) => (area(b) > area(a) ? b : a), [[0, 0], [0, 0]] as Caixa)

// Países de fundo de um mapa: os que ficam longe de todos os países da região usam o contorno leve. Detalhar o mundo todo dobrava a espera ao abrir.
export function fundoLeve(regiao: Item[], fundo: Item[]): Item[] {
  if (regiao.length === 0) return fundo
  // País por país: a caixa da Oceania inteira cruza a linha de data e daria a volta ao mundo.
  const caixas = regiao.map(caixaPrincipal)
  return fundo.map((f) => {
    const [[o, s], [l, n]] = caixaEmGraus(f)
    // o > l: país que cruza a linha de data.
    const perto = caixas.some(([[oeste, sul], [leste, norte]]) => s < norte + 12 && n > sul - 12 && (o > l || (o < leste + 20 && l > oeste - 20)))
    const leve = perto ? undefined : geometriasLeves().get(f.id)
    return leve ? { ...f, geometry: leve, leve } : f
  })
}
