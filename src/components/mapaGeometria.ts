// Cálculo do enquadramento do mapa, sem React: a mesma regra serve ao componente e aos testes.
import { geoAlbers, geoArea, geoCentroid, geoConicEqualArea, geoNaturalEarth1, geoPath, type GeoProjection } from 'd3-geo'
import type { FeatureCollection } from 'geojson'
import type { Item } from '../data/geo'
import type { Enquadramento } from './GeoMap'

export const LARGURA = 960
export const ALTURA = 600
const MARGEM = 20
const MARGEM_CONTINENTE = 10

export interface Enquadrado {
  projecao: GeoProjection
  // Mapa dos EUA com o Havaí: projeção do quadro dele e o retângulo do quadro [x, y, largura, altura].
  havai?: GeoProjection
  quadro?: [number, number, number, number]
  vbW: number
  vbH: number
  // Largura de uma volta do globo na tela; 0 quando não há repetição.
  periodo: number
  // Área em que o arraste pode ficar (coordenadas do viewBox).
  limites: [[number, number], [number, number]]
}

const FIPS_ALASCA = '02'
export const FIPS_HAVAI = '15'
// Canto do Pacífico onde fica o quadro do Havaí (longitude, latitude do mapa principal).
const LUGAR_DO_QUADRO: [number, number] = [-128, 26]
const FOLGA_DO_QUADRO = 14

// Só a maior parte: a cauda de ilhas Aleutas não encolhe o mapa inteiro.
export function maiorParte(f: Item): Item {
  if (f.geometry.type !== 'MultiPolygon') return f
  const partes = f.geometry.coordinates.map((coordinates) => ({ type: 'Polygon' as const, coordinates }))
  return { ...f, geometry: partes.reduce((a, b) => (geoArea(b) > geoArea(a) ? b : a)) }
}

// EUA: Alasca no lugar verdadeiro (mesma projeção dos demais); Havaí, na mesma escala, dentro de um quadro mais perto.
function enquadrarEua(itens: Item[]): Enquadrado {
  const base = geoAlbers()
  const caminhoBase = geoPath(base)
  const caixas = itens.filter((f) => f.id !== FIPS_HAVAI).map((f) => caminhoBase.bounds(f.id === FIPS_ALASCA ? maiorParte(f) : f))
  const itemHavai = itens.find((f) => f.id === FIPS_HAVAI)
  let havai: GeoProjection | undefined
  let quadro: Enquadrado['quadro']
  if (itemHavai) {
    havai = geoConicEqualArea().rotate([157, 0]).center([-3, 19.9]).parallels([8, 18]).scale(base.scale()).translate([0, 0])
    const [[x0, y0], [x1, y1]] = geoPath(havai).bounds(itemHavai)
    const [lx, ly] = base(LUGAR_DO_QUADRO)!
    havai.translate([lx - (x0 + x1) / 2, ly - (y0 + y1) / 2])
    const w = x1 - x0 + 2 * FOLGA_DO_QUADRO
    const h = y1 - y0 + 2 * FOLGA_DO_QUADRO
    quadro = [lx - w / 2, ly - h / 2, w, h]
    caixas.push([
      [quadro[0], quadro[1]],
      [quadro[0] + w, quadro[1] + h],
    ])
  }
  const esq = Math.min(...caixas.map((c) => c[0][0]))
  const topo = Math.min(...caixas.map((c) => c[0][1]))
  const dir = Math.max(...caixas.map((c) => c[1][0]))
  const fundo = Math.max(...caixas.map((c) => c[1][1]))
  const k = Math.min((LARGURA - 2 * MARGEM) / (dir - esq), (ALTURA - 2 * MARGEM) / (fundo - topo))
  const dx = LARGURA / 2 - (k * (esq + dir)) / 2
  const dy = ALTURA / 2 - (k * (topo + fundo)) / 2
  for (const p of [base, ...(havai ? [havai] : [])]) {
    const [tx, ty] = p.translate()
    p.scale(p.scale() * k).translate([tx * k + dx, ty * k + dy])
  }
  if (quadro) quadro = [quadro[0] * k + dx, quadro[1] * k + dy, quadro[2] * k, quadro[3] * k]
  return { projecao: base, havai, quadro, vbW: LARGURA, vbH: ALTURA, periodo: 0, limites: [[0, 0], [LARGURA, ALTURA]] }
}

export function enquadrarMapa(features: Item[], enquadramento: Enquadramento, contorno: Item[] = [], centro?: [number, number]): Enquadrado {
  if (enquadramento === 'eua') return enquadrarEua([...features, ...contorno])
  const colecao: FeatureCollection = { type: 'FeatureCollection', features: [...features, ...contorno] }
  // Sem centro definido (quiz de continente), o mapa abre no meio dos países: cada país pesa igual.
  const centroMapa = centro ?? geoCentroid({ type: 'MultiPoint', coordinates: features.map((ft) => geoCentroid(ft)) })
  const projecao = geoNaturalEarth1().rotate([-centroMapa[0], 0])
  projecao.fitExtent(
    [
      [MARGEM, MARGEM],
      [LARGURA - MARGEM, ALTURA - MARGEM],
    ],
    colecao,
  )
  let vbW = LARGURA
  let vbH = ALTURA
  if (enquadramento === 'continente') {
    const [[x0, y0], [x1, y1]] = geoPath(projecao).bounds(colecao)
    vbW = x1 - x0 + 2 * MARGEM_CONTINENTE
    vbH = y1 - y0 + 2 * MARGEM_CONTINENTE
    projecao.fitExtent(
      [
        [MARGEM_CONTINENTE, MARGEM_CONTINENTE],
        [vbW - MARGEM_CONTINENTE, vbH - MARGEM_CONTINENTE],
      ],
      colecao,
    )
  }
  const semGiro = geoNaturalEarth1().scale(projecao.scale())
  const periodo = Math.abs(semGiro([180, 0])![0] - semGiro([-180, 0])![0])
  return {
    projecao,
    vbW,
    vbH,
    periodo,
    limites: [[0, 0], [vbW, vbH]],
  }
}

// Posição horizontal dentro de uma volta: o desenho repetido fica igual a cada volta.
export function ajustarVolta(x: number, periodo: number, k: number): number {
  const volta = periodo * k
  return volta > 0 ? ((((x % volta) + volta) % volta) - volta) : x
}

// Lupa: país menor que TAMANHO_PEQUENO (unidades do desenho) cresce até TAMANHO_AMPLIADO, no máximo LUPA_MAXIMA vezes.
export const TAMANHO_PEQUENO = 10
export const TAMANHO_AMPLIADO = 22
export const LUPA_MAXIMA = 14

// Aumenta um caminho "M x,y L x,y Z" em volta de um centro: mesma forma, maior.
export function ampliar(d: string, [cx, cy]: [number, number], f: number): string {
  return d.replace(/(-?[\d.]+(?:e-?\d+)?),(-?[\d.]+(?:e-?\d+)?)/g, (_, x, y) => `${(cx + (Number(x) - cx) * f).toFixed(3)},${(cy + (Number(y) - cy) * f).toFixed(3)}`)
}

// Separa os anéis miúdos (maior lado menor que o limite): o traço deles é mais fino.
export function separarMiudos(d: string, limite: number): [string, string] {
  let grandes = ''
  let miudos = ''
  for (const anel of d.split(/(?<=Z)/)) {
    const v = [...anel.matchAll(/(-?[\d.]+(?:e-?\d+)?),(-?[\d.]+(?:e-?\d+)?)/g)]
    const xs = v.map((m) => Number(m[1]))
    const ys = v.map((m) => Number(m[2]))
    if (Math.max(Math.max(...xs) - Math.min(...xs), Math.max(...ys) - Math.min(...ys)) < limite) miudos += anel
    else grandes += anel
  }
  return [grandes, miudos]
}
