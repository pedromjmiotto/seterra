import { expect, it } from 'vitest'
import { tonsVizinhos } from './tons'
import type { Item } from '../data/geo'

const quadrado = (id: string, x: number): Item => ({ type: 'Feature', id, properties: { name: id }, geometry: { type: 'Polygon', coordinates: [[[x, 0], [x, 1], [x + 1, 1], [x + 1, 0], [x, 0]]] } })

it('vizinhos recebem tons diferentes', () => {
  const t = tonsVizinhos([quadrado('a', 0), quadrado('b', 1), quadrado('c', 2)])
  expect(t.a).not.toBe(t.b)
  expect(t.b).not.toBe(t.c)
})
