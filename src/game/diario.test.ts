import { describe, expect, it } from 'vitest'
import { aleatorioDe, chaveDia, desafioDoDia, semente, TAMANHO_DESAFIO , sequenciaAtual } from './diario'
import type { Pais } from '../data/paises'

const paises: Pais[] = Array.from({ length: 40 }, (_, i) => ({
  alpha2: `P${i}`,
  nome: `Pais ${i}`,
  capitais: [`Capital ${i}`],
  continente: i < 20 ? 'Europa' : 'Ásia',
  subregiao: i % 2 ? 'A' : 'B',
}))

const ids = (dia: string) => desafioDoDia(paises, dia).map((p) => ('alvo' in p ? p.alvo.alpha2 : ''))

describe('desafio diário', () => {
  it('o mesmo dia sempre sorteia as mesmas perguntas', () => {
    expect(ids('2026-12-11')).toEqual(ids('2026-12-11'))
  })

  it('dias diferentes sorteiam ordens diferentes', () => {
    expect(ids('2026-12-11')).not.toEqual(ids('2026-12-12'))
  })

  it('tem o tamanho certo e não repete países', () => {
    const r = ids('2026-01-01')
    expect(r).toHaveLength(TAMANHO_DESAFIO)
    expect(new Set(r).size).toBe(TAMANHO_DESAFIO)
  })
})

describe('semente e gerador', () => {
  it('semente é estável e diferente para textos diferentes', () => {
    expect(semente('2026-12-11')).toBe(semente('2026-12-11'))
    expect(semente('2026-12-11')).not.toBe(semente('2026-12-12'))
  })

  it('gerador fica entre 0 e 1 e repete para a mesma semente', () => {
    const a = aleatorioDe(123)
    const b = aleatorioDe(123)
    for (let i = 0; i < 100; i++) {
      const x = a()
      expect(x).toBeGreaterThanOrEqual(0)
      expect(x).toBeLessThan(1)
      expect(x).toBe(b())
    }
  })
})

describe('chaveDia', () => {
  it('usa AAAA-MM-DD com zeros à esquerda', () => {
    expect(chaveDia(new Date(2026, 0, 5, 12))).toBe('2026-01-05')
  })
})

describe('sequenciaAtual', () => {
  const hoje = new Date(2026, 2, 3, 8)
  it('conta até hoje ou até ontem', () => {
    expect(sequenciaAtual(['2026-03-01', '2026-03-02', '2026-03-03'], hoje)).toBe(3)
    expect(sequenciaAtual(['2026-02-28', '2026-03-01', '2026-03-02'], hoje)).toBe(3)
    expect(sequenciaAtual(['2026-03-01'], hoje)).toBe(0)
  })
})
