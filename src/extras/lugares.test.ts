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

import CAPITAIS from '../data/capitaisRegioes.json'
import BANDEIRAS_REG from '../data/bandeirasRegioes.json'

describe('capitais e bandeiras de regiões', () => {
  it('cada região tem capital e nome em português', () => {
    for (const [pais, lista] of Object.entries(CAPITAIS)) {
      expect(lista.length, pais).toBeGreaterThan(0)
      for (const x of lista) expect(x.capital.pt && x.regiao.pt, pais).toBeTruthy()
    }
  })
  it('cada bandeira tem arquivo de país CA ou IT', () => {
    expect(BANDEIRAS_REG.every((x) => ['CA', 'IT'].includes(x.pais) && x.pt)).toBe(true)
  })
})
