import { expect, it } from 'vitest'
import { temProgresso, zerarQuiz } from './zerar'

function armazem(dados: Record<string, string>): Storage {
  const m = new Map(Object.entries(dados))
  return {
    get length() { return m.size },
    key: (i: number) => [...m.keys()][i] ?? null,
    getItem: (k: string) => m.get(k) ?? null,
    setItem: (k: string, v: string) => void m.set(k, v),
    removeItem: (k: string) => void m.delete(k),
  } as unknown as Storage
}

it('zera só o quiz escolhido', () => {
  const s = armazem({
    'seterra:recorde:mundo:clicar': '1000',
    'seterra:recorde:europa:clicar': '2000',
    'seterra:relogio:mundo:fronteiras': '5',
    'seterra:estatisticas': JSON.stringify({ 'mundo:clicar': { x: 1 }, 'europa:clicar': { x: 2 } }),
  })
  expect(['mundo', 'europa', 'asia'].map((q) => temProgresso(q, s))).toEqual([true, true, false])
  zerarQuiz('mundo', s)
  expect(['mundo', 'europa'].map((q) => temProgresso(q, s))).toEqual([false, true])
  expect(s.getItem('seterra:recorde:mundo:clicar')).toBeNull()
  expect(s.getItem('seterra:relogio:mundo:fronteiras')).toBeNull()
  expect(s.getItem('seterra:recorde:europa:clicar')).toBe('2000')
  expect(JSON.parse(s.getItem('seterra:estatisticas')!)).toEqual({ 'europa:clicar': { x: 2 } })
})
