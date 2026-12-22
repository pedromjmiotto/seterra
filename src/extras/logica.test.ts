import { describe, expect, it } from 'vitest'
import FICHAS from '../data/fichasPaises.json'
import { distancias, perguntaVizinho, sortearDistintos, sortearRota } from './logica'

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
  it('ordem por população: quatro países com pelo menos 10% entre um e outro', () => {
    const pops = Object.values(FICHAS).map((f) => f.populacao)
    for (let i = 0; i < 500; i++) {
      const g = sortearDistintos(pops, (x) => x, 4).sort((a, b) => b - a)
      expect(g).toHaveLength(4)
      for (let j = 1; j < 4; j++) expect(g[j - 1] / g[j]).toBeGreaterThanOrEqual(1.1 - 1e-9)
    }
  })
  it('só uma opção faz fronteira', () => {
    const p = perguntaVizinho(V, 'A', ['A', 'B', 'C', 'D', 'E'])
    expect(p.opcoes.filter((o) => V.A.includes(o))).toEqual([p.certo])
  })
})
