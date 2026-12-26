import { expect, it } from 'vitest'
import { formatarDuracao } from './tempo'

it('tempo jogado: minutos, horas com minutos e, de 100 horas em diante, só horas', () => {
  const min = 60_000
  expect(formatarDuracao(59 * min)).toBe('59 min')
  expect(formatarDuracao(185 * min)).toBe('3 h 05 min')
  expect(formatarDuracao(5999 * min)).toBe('99 h 59 min')
  expect(formatarDuracao(6000 * min)).toBe('100 h')
  expect(formatarDuracao(75_000 * min)).toBe('1.250 h')
})
