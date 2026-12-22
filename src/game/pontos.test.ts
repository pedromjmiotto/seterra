import { describe, expect, it } from 'vitest'
import { fatorPontos, pontuar, textoPontos } from './pontos'

describe('pontuação por recursos usados', () => {
  it('fronteiras visíveis valem metade; sem fronteiras, o total', () => {
    expect(pontuar(10, 'fronteiras')).toBe(50)
    expect(pontuar(10, 'sem-fronteiras')).toBe(100)
  })
  it('sem fronteiras, o fator é 1', () => {
    expect(fatorPontos('sem-fronteiras')).toBe(1)
  })

  it('o texto diz de onde vem o fator', () => {
    expect(textoPontos(24, 'fronteiras')).toBe('Pontos: 120 (Com fronteiras: 50%)')
  })
})
