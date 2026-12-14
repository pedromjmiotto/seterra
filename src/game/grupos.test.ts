import { expect, test } from 'vitest'
import { agrupar } from './grupos'

const pontos = (n: number) => Array.from({ length: n }, (_, i) => ({ id: `u${i}`, lon: i, lat: (i % 3) / 10 }))

test('grupos de 10 a 15, sem perder nem repetir unidade', () => {
  expect(agrupar(pontos(19))).toEqual([])
  for (let n = 20; n <= 200; n++) {
    const g = agrupar(pontos(n))
    expect(g.every((x) => x.length >= 10 && x.length <= 15)).toBe(true)
    expect(new Set(g.flat()).size).toBe(n)
  }
})
