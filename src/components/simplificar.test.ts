import { geoArea } from 'd3-geo'
import { feature } from 'topojson-client'
import type { GeometryCollection, Topology } from 'topojson-specification'
import eua from 'us-atlas/states-10m.json'
import { expect, test } from 'vitest'
import mundo from 'world-atlas/countries-50m.json'
import paisesLeves from '../data/paisesLeves.json'
// @ts-expect-error: o pacote não traz tipos
import { topology } from 'topojson-server'
import { geometriasSimples } from './simplificar'

const quadrado = (x: number) => ({
  type: 'Feature' as const,
  properties: {},
  // Sentido horário, como o d3 espera; (x+0.5, 0.001) é um dente que some na versão leve.
  geometry: { type: 'Polygon' as const, coordinates: [[[x, 0], [x, 1], [x + 1, 1], [x + 1, 0.5], [x + 1.001, 0.4], [x + 1, 0]].concat([[x + 0.5, 0.001], [x, 0]])] },
})

test('tira pontos sem importância e mantém a forma', () => {
  const topo = topology({ a: { type: 'FeatureCollection', features: [quadrado(0), quadrado(5)] } })
  const [leve] = geometriasSimples(topo, 'a', 0.05)
  expect(leve?.type === 'Polygon' && leve.coordinates[0].length).toBeLessThan(7)
})

const ESTADOS = import.meta.glob<{ estados: { geo: unknown }[] }>('../data/estadosAmerica/*.json', { eager: true, import: 'default' })

test('nenhum contorno leve vira do avesso, e todos existem: países e estados de todos os países', () => {
  let faltam = 0
  let total = 0
  const conferir = (nome: string, topo: Topology, objeto: string, tolerancia: number) => {
    const { features } = feature(topo, topo.objects[objeto] as GeometryCollection)
    geometriasSimples(topo, objeto, tolerancia).forEach((leve, i) => {
      total++
      if (!leve) return void faltam++
      // geoArea vê o globo de verdade: do avesso, dá quase 4π.
      const certa = geoArea(features[i])
      expect(Math.abs(geoArea(leve) - certa), `${nome} ${i}`).toBeLessThanOrEqual(certa * 0.25)
    })
  }
  conferir('mundo', mundo as unknown as Topology, 'countries', 0.05)
  conferir('EUA', eua as unknown as Topology, 'states', 0.05)
  for (const [f, { estados }] of Object.entries(ESTADOS)) {
    const topo = topology({ e: { type: 'FeatureCollection', features: estados.map((e) => e.geo) } }, 1e6) as Topology
    const [x0, y0, x1, y1] = topo.bbox!
    conferir(f, topo, 'e', Math.max(x1 - x0, y1 - y0) / 1500)
  }
  expect(total).toBeGreaterThan(3000)
  expect(faltam).toBe(0)
}, 30000)

test('os contornos leves guardados são os mesmos que a conta dá', () => {
  const topo = mundo as unknown as Topology
  const guardados = feature({ ...topo, arcs: paisesLeves }, topo.objects.countries as GeometryCollection).features
  expect(guardados.map((f) => f.geometry)).toEqual(geometriasSimples(topo, 'countries', 0.05))
})
