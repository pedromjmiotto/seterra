import { describe, expect, it } from 'vitest'
import { aliasesCidades, fracaoDominio, opcoesNivel, variantesCidade } from './dominio'
import { indiceNomes, normalizar } from './typeMode'

describe('opcoesNivel', () => {
  it('ajusta níveis acima do número de cidades e avisa', () => {
    expect(opcoesNivel(8)).toEqual([
      { pedido: 5, efetivo: 5, ajustado: false },
      { pedido: 10, efetivo: 8, ajustado: true },
      { pedido: 20, efetivo: 8, ajustado: true },
      { pedido: 50, efetivo: 8, ajustado: true },
    ])
  })
})

describe('fracaoDominio', () => {
  it('usa a melhor fração entre os níveis', () => {
    expect(fracaoDominio([{ acertos: 2, total: 5, melhorTempoMs: null }, { acertos: 15, total: 20, melhorTempoMs: 9000 }])).toBe(0.75)
    expect(fracaoDominio([])).toBe(0)
  })
})

describe('variantes de cidade', () => {
  it('aceita St./Saint e Ft./Fort sem acento e pontuação', () => {
    const itens = [
      { id: 'a', nome: 'St. Louis' },
      { id: 'b', nome: 'Fort Worth' },
    ]
    const indice = indiceNomes(itens, aliasesCidades(itens))
    expect(indice.get(normalizar('Saint Louis'))).toBe('a')
    expect(indice.get(normalizar('st louis'))).toBe('a')
    expect(indice.get(normalizar('Ft. Worth'))).toBe('b')
    expect(variantesCidade('Santa Fe')).toEqual(['Santa Fe'])
  })
})
