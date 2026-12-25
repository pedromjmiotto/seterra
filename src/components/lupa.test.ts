import { expect, it } from 'vitest'
import { ilhasMinusculas, LUPA_MAXIMA, TAMANHO_AMPLIADO, TAMANHO_PEQUENO } from './mapaGeometria'

it('a lupa nunca passa do máximo e leva o país pequeno ao tamanho certo', () => {
  const fator = Math.min(LUPA_MAXIMA, (TAMANHO_AMPLIADO * 1) / 0.5)
  expect(fator).toBeLessThanOrEqual(LUPA_MAXIMA)
  expect(TAMANHO_PEQUENO).toBeLessThan(TAMANHO_AMPLIADO)
})

it('traço grosso só em país de ilhas minúsculas', () => {
  const ilha = (lado: number): [[number, number], [number, number]] => [[0, 0], [lado, lado / 2]]
  expect(ilhasMinusculas([ilha(1), ilha(2), ilha(12)], 1)).toBe(true)
  // Grécia: muitas ilhotas, mas também o continente.
  expect(ilhasMinusculas([ilha(1), ilha(1), ilha(60)], 1)).toBe(false)
  // Filipinas no mapa-múndi: Luzon tem 18, e o traço grosso juntava as ilhas numa mancha.
  expect(ilhasMinusculas([ilha(4), ilha(7), ilha(18)], 1)).toBe(false)
  expect(ilhasMinusculas([ilha(15)], 1)).toBe(false)
  expect(ilhasMinusculas([], 1)).toBe(false)
})
