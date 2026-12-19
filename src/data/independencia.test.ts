import { describe, expect, it } from 'vitest'
import INDEPENDENCIA from './independencia.json'

// Dados do quiz "Ano de independência" (conhecimento do modelo, marcados para revisão em DATA_SOURCES.md).
describe('independência dos países', () => {
  const comData = Object.entries(INDEPENDENCIA).flatMap(([a, x]) => (x.data ? [{ a, data: x.data, nota: x.nota }] : []))

  it('toda data é AAA(A) ou AAAA-MM-DD, com ano plausível', () => {
    for (const { a, data } of comData) {
      expect(data, a).toMatch(/^\d{3,4}(-\d{2}-\d{2})?$/)
      const ano = Number(data.slice(0, 4))
      expect(ano, a).toBeGreaterThanOrEqual(300)
      expect(ano, a).toBeLessThanOrEqual(2026)
    }
  })

  it('sobram países sem observação para o quiz ter variedade de anos', () => {
    const limpos = comData.filter((x) => !x.nota)
    expect(limpos.length).toBeGreaterThanOrEqual(100)
    for (const x of limpos) expect(Number(x.data.slice(0, 4)), x.a).toBeGreaterThanOrEqual(1700) // datas muito antigas têm observação e ficam fora do quiz
    expect(new Set(limpos.map((x) => x.data.slice(0, 4))).size).toBeGreaterThanOrEqual(30)
  })

  it('datas muito conhecidas estão certas', () => {
    const conhecidas: Record<string, string> = { BR: '1822', US: '1776', IN: '1947', MX: '1821', AR: '1816', NG: '1960', KE: '1963', PK: '1947', UA: '1991', AO: '1975' }
    for (const [a, ano] of Object.entries(conhecidas)) expect(INDEPENDENCIA[a as keyof typeof INDEPENDENCIA].data?.slice(0, 4), a).toBe(ano)
  })
})
