import { describe, expect, it } from 'vitest'
import { fatorPontos, pontuar } from './pontos'

describe('pontuação por recursos usados', () => {
  it('fronteiras visíveis valem metade; sem fronteiras, o total', () => {
    expect(pontuar(10, 'fronteiras')).toBe(50)
    expect(pontuar(10, 'sem-fronteiras')).toBe(100)
  })
  it('sem fronteiras, o fator é 1', () => {
    expect(fatorPontos('sem-fronteiras')).toBe(1)
  })
})
