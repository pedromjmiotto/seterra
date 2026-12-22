import MUNDO from './world.json'
import { beforeAll, describe, expect, it } from 'vitest'
import { carregarPaises } from './geo'
import { CONTINENTES, QUIZ_MUNDO, pontosDe, type QuizMundo } from './quizzesMundo'

const todos: QuizMundo[] = [QUIZ_MUNDO, ...CONTINENTES.flatMap((c) => [c.quiz, ...c.subregioes])]
let comForma: Set<string>

beforeAll(async () => {
  comForma = new Set((await carregarPaises('pt')).map((f) => f.id))
})

describe('quizzes do mundo', () => {
  it('cada país entra uma vez, em uma sub-região, e o mundo tem 198', () => {
    const subs = CONTINENTES.flatMap((c) => c.subregioes.flatMap((s) => s.itens))
    expect(new Set(subs).size).toBe(subs.length)
    expect([...subs].sort()).toEqual([...QUIZ_MUNDO.itens].sort())
    expect(QUIZ_MUNDO.itens).toHaveLength(198)
  })

  it('todo item tem forma no mapa ou ponto de capital', () => {
    for (const q of todos) {
      const pontos = new Set(pontosDe(q).map((p) => p.id))
      const faltando = q.itens.filter((id) => !comForma.has(id) && !pontos.has(id))
      expect(faltando, q.id).toEqual([])
    }
  })
})

it('a capital do Níger fica em Niamei, no oeste do país, e não na outra "Niamey" da fonte', () => {
  const niger = MUNDO.flatMap((c) => c.subregioes.flatMap((s) => s.paises)).find((p) => p.alpha2 === 'NE')!
  expect(niger.capitais[0].lon).toBeCloseTo(2.11, 1)
})
