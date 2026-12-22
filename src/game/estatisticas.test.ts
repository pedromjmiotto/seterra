import { describe, expect, it } from 'vitest'
import { atualizar, conquistas, precisao, type Estatisticas } from './estatisticas'

const base = (tempoMs: number, acertos: number, total: number, completo = true) => ({ tempoMs, acertos, total, completo })

describe('atualizar', () => {
  it('soma partidas e guarda o melhor tempo só de partidas completas', () => {
    let s: Estatisticas = atualizar({}, 'europa', 'clicar', base(90_000, 40, 47))
    s = atualizar(s, 'europa', 'clicar', base(50_000, 45, 47))
    s = atualizar(s, 'europa', 'clicar', base(10_000, 3, 47, false))
    const e = s['europa:clicar']
    expect(e.partidas).toBe(3)
    expect(e.completas).toBe(2)
    expect(e.melhorTempo).toBe(50_000)
    expect(precisao(e)).toBeCloseTo((40 + 45 + 3) / (47 * 3))
  })

  it('separa clicar e digitar do mesmo quiz', () => {
    const s = atualizar(atualizar({}, 'europa', 'clicar', base(1, 1, 1)), 'europa', 'digitar', base(2, 1, 1))
    expect(Object.keys(s).sort()).toEqual(['europa:clicar', 'europa:digitar'])
  })

  it('conta perfeita só no clicar, com todos os acertos de primeira', () => {
    expect(atualizar({}, 'q', 'clicar', base(1, 5, 5))['q:clicar'].perfeitas).toBe(1)
    expect(atualizar({}, 'q', 'digitar', base(1, 5, 5))['q:digitar'].perfeitas).toBe(0)
  })
})

describe('conquistas', () => {
  it('sem partidas não desbloqueia nada', () => {
    expect(conquistas({}, []).size).toBe(0)
  })

  it('desbloqueia por precisão, tempo e desafio diário', () => {
    const s = atualizar({}, 'q', 'clicar', base(59_000, 9, 10))
    const c = conquistas(s, ['2026-12-01'])
    expect(c.has('primeira-partida')).toBe(true)
    expect(c.has('precisao-90')).toBe(true)
    expect(c.has('um-minuto')).toBe(true)
    expect(c.has('perfeito')).toBe(false)
    expect(c.has('diario')).toBe(true)
  })

  it('conta como diferentes os quizzes de países diferentes, e clicar e digitar como o mesmo', () => {
    const joga = (...chaves: [string, string][]) => conquistas(chaves.reduce((s, [q, m]) => atualizar(s, q, m, base(90_000, 5, 10)), {} as Estatisticas), [])
    const tres = joga(['dom:estados:BR', 'clicar'], ['dom:estados:US', 'clicar'], ['grupo:sul-caribe', 'clicar'])
    expect(tres.has('explorador')).toBe(true)
    expect(tres.has('colecionador')).toBe(false)
    expect(joga(['dom:estados:BR', 'clicar'], ['dom:estados:BR', 'digitar'], ['mundo', 'clicar']).has('explorador')).toBe(false)
    expect(joga(...['BR', 'US', 'FR', 'IT', 'JP'].map((p): [string, string] => [`dom:estados:${p}`, 'clicar'])).has('colecionador')).toBe(true)
  })

  it('partida incompleta não conta para precisão nem tempo', () => {
    const c = conquistas(atualizar({}, 'q', 'clicar', base(1_000, 10, 10, false)), [])
    expect(c.has('um-minuto')).toBe(false)
    expect(c.has('precisao-90')).toBe(false)
  })
})
