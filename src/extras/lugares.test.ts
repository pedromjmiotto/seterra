import { describe, expect, it } from 'vitest'
import LUGARES from '../data/lugares.json'

describe('lugares do mapa (Natural Earth)', () => {
  it('cada grupo tem itens com nome em português e forma', () => {
    for (const [grupo, itens] of Object.entries(LUGARES)) {
      expect(itens.length, grupo).toBeGreaterThan(0)
      for (const x of itens) {
        expect(x.pt, grupo).toBeTruthy()
        expect(x.geometry.type, grupo).toMatch(/Polygon/)
      }
    }
  })
})
