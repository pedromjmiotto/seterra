// Contornos mais leves dos países (world-atlas 110m, mesma fonte Natural Earth do 50m), por id ISO alpha-2.
// Usados só no quiz do mundo quando o zoom está baixo; países fora desta lista ficam no contorno detalhado.
import { feature } from 'topojson-client'
import type { Geometry } from 'geojson'
import type { GeometryCollection, Topology } from 'topojson-specification'
import topo110 from 'world-atlas/countries-110m.json'
import { countries } from '../data/nomesPaises'

let cache: Map<string, Geometry> | undefined

export const SEM_LEVE = new Set(['IN', 'BD'])

export function geometriasLeves(): Map<string, Geometry> {
  if (cache) return cache
  const topo = topo110 as unknown as Topology
  const fc = feature(topo, topo.objects.countries as GeometryCollection)
  cache = new Map()
  for (const f of fc.features) {
    const id = f.id != null ? countries.numericToAlpha2(String(f.id).padStart(3, '0')) : undefined
    // Índia e Bangladesh: a versão de 110 mil deixa uma fenda de água entre as duas. Usam o desenho detalhado.
    if (id && f.geometry && !SEM_LEVE.has(id)) cache.set(id, f.geometry)
  }
  return cache
}
