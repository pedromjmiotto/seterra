// Pedaços sem dono do world-atlas e os vizinhos distantes em contorno leve.
import { merge } from 'topojson-client'
import type { Geometry } from 'geojson'
import type { GeometryCollection, MultiPolygon, Polygon, Topology } from 'topojson-specification'
import type { Item } from '../data/geo'
import { countries } from '../data/nomesPaises'
import { caixaEmGraus, poligonos, type Caixa } from './mapaGeometria'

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
    // Da mesma malha dos detalhados: com outra fonte, sobravam frestas entre dois vizinhos.
    return perto || !f.leve ? f : { ...f, geometry: f.leve }
  })
}
