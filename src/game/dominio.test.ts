import { describe, expect, it, vi } from 'vitest'
import { aliasesCidades, fracaoDominio, opcoesNivel, variantesCidade, aliasesSemTipo, lerProgresso, registrarProgresso, fracao, porcento, faltamParaLiberar, medalha, dominioRegiao } from './dominio'
import { indiceNomes, normalizar } from './typeMode'

describe('opcoesNivel', () => {
  it('menos de 10 cidades vira um nível só, com todas', () => {
    expect(opcoesNivel(8)).toEqual([{ pedido: 10, efetivo: 8 }])
  })
  it('ajusta níveis acima do número de cidades', () => {
    expect(opcoesNivel(12).map((o) => o.efetivo)).toEqual([5, 10, 12, 12])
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
  it('aceita cada forma do nome composto, menos a que serve para duas cidades', () => {
    const itens = [{ id: 'a', nome: 'Donostia / San Sebastián' }, { id: 'b', nome: 'Frankfurt (Oder)' }, { id: 'c', nome: 'Auplaas (Ha Makhaola)' }, { id: 'd', nome: 'Auplaas (Ha Nkuebe)' }, { id: 'e', nome: 'Misato, Saitama' }, { id: 'f', nome: 'Vitoria (Norte)' }, { id: 'g', nome: 'Gasteiz', outros: ['Vitoria'] }, { id: 'h', nome: 'COOPA/DF' }]
    const indice = indiceNomes(itens, aliasesCidades(itens))
    expect(['donostia', 'san sebastian', 'frankfurt', 'auplaas', 'misato', 'vitoria', 'df', 'coopa'].map((n) => indice.get(n))).toEqual(['a', 'a', 'b', undefined, 'e', 'g', undefined, 'h'])
  })
})

describe('aliasesSemTipo', () => {
  it('aceita sem o tipo só quando não fica ambíguo', () => {
    const itens = [{ id: 'a', nome: 'Santa Maria Parish' }, { id: 'b', nome: 'Centro' }, { id: 'c', nome: 'Centro Province' }]
    expect(aliasesSemTipo(itens)).toEqual({ 'Santa Maria': 'a' })
    // O tipo no começo também; e "Kiev" continua sendo só da região.
    expect(aliasesSemTipo([{ id: 'r', nome: 'Oblast de Astracã' }, { id: 'k', nome: 'Kiev' }, { id: 'c', nome: 'Cidade de Kiev' }])).toEqual({ 'Astracã': 'r' })
  })
})

it('aceita sem o tipo também nos outros idiomas', () => {
  const formas = (nome: string) => Object.keys(aliasesSemTipo([{ id: 'a', nome }]))
  expect(formas('Adana ili')).toEqual(['Adana'])
  expect(formas('Regiunea Aysén')).toEqual(['Aysén'])
  expect(formas('Provincia La Rioja')).toContain('La Rioja')
  for (const [nome, curto] of [['Mkoa wa Buenos Aires', 'Buenos Aires'], ['Lalawigan ng Aichi', 'Aichi'], ["canton d'Uri", 'Uri'], ['Prefektúra', '']]) expect(formas(nome), nome).toEqual(curto ? expect.arrayContaining([curto]) : [])
  expect(formas('Free State')).toEqual([])
})

describe('registrarProgresso', () => {
  it('substitui o registro antigo inflado e depois guarda a melhor partida de primeira', () => {
    const dados = new Map([['seterra:dominio:x:0', '{"acertos":50,"total":50,"melhorTempoMs":null}']])
    vi.stubGlobal('localStorage', { getItem: (k: string) => dados.get(k) ?? null, setItem: (k: string, v: string) => dados.set(k, v) })
    const jogar = (acertos: number, depois: number) => registrarProgresso('x', 0, { acertos, depois, total: 50, tempoMs: 1, completo: false })
    jogar(47, 3)
    expect(lerProgresso('x', 0)).toMatchObject({ acertos: 47, depois: 3 })
    jogar(40, 10)
    expect(lerProgresso('x', 0)).toMatchObject({ acertos: 47, depois: 3 })
    vi.unstubAllGlobals()
  })
})

describe('porcentagem', () => {
  it('acerto de segunda vale metade', () => {
    expect(porcento(fracao({ acertos: 99, depois: 1, total: 100 }))).toBe('99,5%')
    expect(porcento(fracao({ acertos: 47, depois: 3, total: 50 }))).toBe('97%')
    expect(porcento(fracao({ acertos: 2999, depois: 0, total: 3000 }))).toBe('99,9%')
  })
})

describe('desbloqueio e medalhas', () => {
  it('conta os acertos que faltam para os 80%', () => {
    expect(faltamParaLiberar(null, 10)).toBe(8)
    expect(faltamParaLiberar({ acertos: 6, depois: 2, total: 10, melhorTempoMs: null }, 10)).toBe(1)
    expect(faltamParaLiberar({ acertos: 9, total: 10, melhorTempoMs: null }, 10)).toBe(0)
  })
  it('dá medalha a partir de 50%, 80% e 100%', () => {
    expect([0.49, 0.5, 0.8, 1].map(medalha)).toEqual(['', '🥉', '🥈', '🥇'])
  })
})

it('progresso estragado conta como não jogado', () => {
  for (const ruim of ['null', '7', '[]', '{}', '{"acertos":"x","total":5}', '{ruim']) {
    vi.stubGlobal('localStorage', { getItem: () => ruim })
    expect(lerProgresso('x', 0), ruim).toBeNull()
  }
  vi.unstubAllGlobals()
})

it('país de uma região só não segura a porcentagem do continente no modo Estados', () => {
  const m = new Map<string, string>()
  vi.stubGlobal('localStorage', { getItem: (k: string) => m.get(k) ?? null, setItem: (k: string, v: string) => void m.set(k, v) })
  for (const quiz of ['estados:NR', 'estados:NR:digitar', 'capitais:NR', 'capitais:NR:digitar']) registrarProgresso(quiz, 0, { acertos: 5, total: 5, tempoMs: 1, completo: true })
  expect(dominioRegiao(['NR'], false)).toBe(1)
  expect(dominioRegiao(['NR', 'KI'], false)).toBe(1)
  vi.unstubAllGlobals()
})
