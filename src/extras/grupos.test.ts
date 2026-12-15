import { describe, expect, it } from 'vitest'
import { GRUPOS, TIPOS } from './Extras'

describe('grupos da lista de quizzes', () => {
  it('cada quiz aparece em exatamente um grupo', () => {
    const todos = Object.values(GRUPOS).flat()
    expect(new Set(todos).size).toBe(todos.length)
    expect([...todos].sort()).toEqual([...TIPOS].sort())
  })
})
