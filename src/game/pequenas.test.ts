import { describe, expect, it } from 'vitest'
import { juntarPequenas } from './pequenas'

const unidade = (id: string, ...nomes: string[]) => ({ id, nome: id.toUpperCase(), cidades: nomes.map((nome, i) => ({ nome, pop: 100 - i, lat: id.charCodeAt(0) - 97, lon: i })) })
const grande = unidade('g', ...Array.from({ length: 10 }, (_, i) => `c${i}`))

describe('juntarPequenas', () => {
  it('junta só as de menos de 10 e separa nomes repetidos', () => {
    const j = juntarPequenas([unidade('a', 'x', 'y'), unidade('b', 'x'), unidade('v'), grande])!
    expect(j.ids).toEqual(['a', 'b'])
    expect(j.cidades.map((c) => c.nome).sort()).toEqual(['x (A)', 'x (B)', 'y'])
  })
  it('lugar repetido no mesmo ponto em duas unidades entra uma vez só', () => {
    const j = juntarPequenas([unidade('a', 'x'), { ...unidade('b', 'x'), cidades: [{ nome: 'x', pop: 5, lat: 0.001, lon: 0 }] }])!
    expect(j.cidades.map((c) => [c.nome, c.u])).toEqual([['x', 'a']])
  })
  it('uma unidade pequena só fica como está', () => {
    expect(juntarPequenas([unidade('a', 'x'), grande])).toBeNull()
  })
})
