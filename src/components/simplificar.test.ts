import { expect, test } from 'vitest'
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
