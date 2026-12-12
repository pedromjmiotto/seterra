import { describe, expect, it } from 'vitest'
import { conquistas, maiorSequenciaDias } from './estatisticas'

describe('maiorSequenciaDias', () => {
  it('conta a maior sequência de dias seguidos', () => {
    expect(maiorSequenciaDias(['2026-12-01', '2026-12-02', '2026-12-03', '2026-12-05'])).toBe(3)
    expect(maiorSequenciaDias(['2026-12-31', '2027-01-01'])).toBe(2)
    expect(maiorSequenciaDias([])).toBe(0)
  })
})

describe('conquistas novas', () => {
  it('semana diária precisa de 7 dias seguidos', () => {
    const seis = ['2026-12-01', '2026-12-02', '2026-12-03', '2026-12-04', '2026-12-05', '2026-12-06']
    expect(conquistas({}, seis).has('semana-diaria')).toBe(false)
    expect(conquistas({}, [...seis, '2026-12-07']).has('semana-diaria')).toBe(true)
  })

  it('digitador vale só para quiz completo no modo digitar', () => {
    const s = { 'europa:clicar': { partidas: 1, completas: 1, melhorTempo: 1, acertos: 1, total: 1, perfeitas: 0 } }
    expect(conquistas(s, []).has('digitador')).toBe(false)
    const d = { 'europa:digitar': { partidas: 1, completas: 1, melhorTempo: 1, acertos: 1, total: 1, perfeitas: 0 } }
    expect(conquistas(d, []).has('digitador')).toBe(true)
  })
})
