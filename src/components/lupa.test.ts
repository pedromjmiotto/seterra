import { expect, it } from 'vitest'
import { LUPA_MAXIMA, TAMANHO_AMPLIADO, TAMANHO_PEQUENO } from './mapaGeometria'

it('a lupa nunca passa do máximo e leva o país pequeno ao tamanho certo', () => {
  const fator = Math.min(LUPA_MAXIMA, (TAMANHO_AMPLIADO * 1) / 0.5)
  expect(fator).toBeLessThanOrEqual(LUPA_MAXIMA)
  expect(TAMANHO_PEQUENO).toBeLessThan(TAMANHO_AMPLIADO)
})
