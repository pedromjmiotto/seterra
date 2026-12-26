import { expect, test } from 'vitest'
import type { Item } from '../data/geo'
import { aoAlcance } from './mapaGeometria'

const caixa = (id: string, o: number, s: number, l: number, n: number): Item => ({ type: 'Feature', id, properties: { name: id }, geometry: { type: 'Polygon', coordinates: [[[o, s], [o, n], [l, n], [l, s], [o, s]]] } })
const ids = (l: Item[]) => l.map((f) => f.id)

test('fica o que se alcança arrastando, e o resto do mundo sai', () => {
  const dono = caixa('A', 0, 0, 2, 2)
  expect(ids(aoAlcance(dono, [dono, caixa('perto', 9, 0, 10, 1), caixa('longe', 12, 0, 13, 1), caixa('sul', 0, -12, 1, -10), caixa('enorme', -50, -50, 50, 50)]))).toEqual(['A', 'perto', 'enorme'])
})

test('o vizinho do outro lado da linha de data continua', () => {
  expect(ids(aoAlcance(caixa('A', 175, 0, 179, 4), [caixa('oeste', -178, 0, -170, 2), caixa('longe', -60, 0, -50, 2)]))).toEqual(['oeste'])
})

test('perto do polo, a longitude rende menos quilômetros', () => {
  expect(ids(aoAlcance(caixa('A', 0, 60, 2, 64), [caixa('leste', 30, 60, 32, 62)]))).toEqual(['leste'])
})
