import { describe, expect, it } from 'vitest'
import { distancias, perguntaVizinho, sortearRota } from './logica'

const V = { A: ['B'], B: ['A', 'C'], C: ['B', 'D'], D: ['C'], E: [] as string[] }

describe('extras', () => {
  it('conta as fronteiras até o destino', () => {
    expect(distancias(V, 'D').get('A')).toBe(3)
    expect(distancias(V, 'D').has('E')).toBe(false)
  })
  it('sorteia rota de pelo menos 3 fronteiras', () => {
    const r = sortearRota(V, () => 0)
    expect(distancias(V, r.destino).get(r.origem)).toBe(r.minimo)
    expect(r.minimo).toBeGreaterThanOrEqual(3)
  })
  it('só uma opção faz fronteira', () => {
    const p = perguntaVizinho(V, 'A', ['A', 'B', 'C', 'D', 'E'])
    expect(p.opcoes.filter((o) => V.A.includes(o))).toEqual([p.certo])
  })
})
