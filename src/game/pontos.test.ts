import { describe, expect, it } from 'vitest'
import { fatorPontos, pontuar } from './pontos'

describe('pontuação por recursos usados', () => {
  it('fronteiras visíveis valem metade; sem fronteiras, o total', () => {
    expect(pontuar(10, 'fronteiras')).toBe(50)
    expect(pontuar(10, 'sem-fronteiras')).toBe(100)
  })
  it('dica reduz ainda mais, e sem nada vale o total', () => {
    expect(fatorPontos('fronteiras', true)).toBe(0.25)
    expect(fatorPontos('sem-fronteiras', true)).toBe(0.75)
    expect(pontuar(10, 'sem-fronteiras', false)).toBe(100)
  })
})
