import { describe, expect, it } from 'vitest'
import { PAISES } from '../data/paises'
import { paisesDoGrupo } from './GruposRegiao'

const nomes = (g: number) => paisesDoGrupo(g).map((p) => p.alpha2)

describe('grupos de região do treino de bandeiras e capitais', () => {
  it('cada país cai em exatamente um dos 7 grupos', () => {
    const todos = [1, 2, 3, 4, 5, 6, 7].flatMap(nomes)
    expect(todos.length).toBe(PAISES.length)
    expect(new Set(todos).size).toBe(PAISES.length)
  })

  it('separa Caribe da América Central e do Norte', () => {
    expect(nomes(1)).toEqual(expect.arrayContaining(['CA', 'US', 'MX', 'PA']))
    expect(nomes(3)).toEqual(expect.arrayContaining(['CU', 'JM', 'HT']))
    expect(nomes(1)).not.toContain('CU')
  })

  it('América do Sul, Europa, Ásia, Oceania e África', () => {
    expect(nomes(2)).toContain('BR')
    expect(nomes(4)).toContain('FR')
    expect(nomes(5)).toContain('JP')
    expect(nomes(6)).toContain('AU')
    expect(nomes(7)).toContain('EG')
  })
})
