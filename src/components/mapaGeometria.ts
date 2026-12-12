// Cálculo do enquadramento do mapa, sem React: a mesma regra serve ao componente e aos testes.
import { geoAlbersUsa, geoCentroid, geoIdentity, geoNaturalEarth1, geoPath, type GeoIdentityTransform, type GeoProjection } from 'd3-geo'
import type { FeatureCollection } from 'geojson'
import type { Item } from '../data/geo'
import type { Enquadramento } from './GeoMap'

export const LARGURA = 960
export const ALTURA = 600
const MARGEM = 20
const MARGEM_CONTINENTE = 10

export interface Enquadrado {
  projecao: GeoProjection | GeoIdentityTransform
  vbW: number
  vbH: number
  // Largura de uma volta do globo na tela; 0 quando não há repetição.
  periodo: number
  // Área em que o arraste pode ficar (coordenadas do viewBox).
  limites: [[number, number], [number, number]]
}

export function enquadrarMapa(features: Item[], enquadramento: Enquadramento, contorno: Item[] = [], centro?: [number, number]): Enquadrado {
  const colecao: FeatureCollection = { type: 'FeatureCollection', features: [...features, ...contorno] }
  // Sem centro definido (quiz de continente), o mapa abre no meio dos países: cada país pesa igual.
  const centroMapa = centro ?? geoCentroid({ type: 'MultiPoint', coordinates: features.map((ft) => geoCentroid(ft)) })
  const ehMapa = enquadramento === 'mundo' || enquadramento === 'continente'
  const projecao: GeoProjection | GeoIdentityTransform = ehMapa
    ? geoNaturalEarth1().rotate([-centroMapa[0], -centroMapa[1]])
    : enquadramento === 'eua'
      ? geoAlbersUsa()
      : geoIdentity()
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
  const periodo = ehMapa ? Math.abs(semGiro([180, 0])![0] - semGiro([-180, 0])![0]) : 0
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
