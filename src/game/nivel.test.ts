import { expect, it } from 'vitest'
import { atualizar, type Estatisticas } from './estatisticas'
import { DEGRAUS, degrauDe, divisaoDe, medalhaDe, pontosDeNivel, quizzesDominados, reacaoDe } from './nivel'

const jogar = (s: Estatisticas, quiz: string, modo: string, acertos: number, completo = true) => atualizar(s, quiz, modo, { tempoMs: 1, acertos, total: 10, completo })

it('terminar vale 1, dominar vale 3, e repetir não soma', () => {
  let s = jogar({}, 'mundo', 'clicar', 5, false)
  expect(pontosDeNivel(s)).toBe(0)
  s = jogar(s, 'mundo', 'clicar', 5)
  s = jogar(s, 'mundo', 'clicar', 6)
  expect(pontosDeNivel(s)).toBe(1)
  s = jogar(s, 'mundo', 'clicar', 10)
  expect(pontosDeNivel(s)).toBe(3)
  s = jogar(s, 'cont:Europa', 'digitar', 10)
  expect(pontosDeNivel(s)).toBe(6)
  // Quiz que não existe no catálogo não conta.
  expect(pontosDeNivel(jogar(s, 'inventado', 'clicar', 10))).toBe(6)
})

it('os degraus vão de nenhum a Mestre I', () => {
  expect(degrauDe(0)).toBe(-1)
  expect([degrauDe(1), degrauDe(9), degrauDe(10)]).toEqual([0, 2, 3])
  expect([medalhaDe(3), divisaoDe(3)]).toEqual([1, 'III'])
  expect([medalhaDe(degrauDe(99999)), divisaoDe(degrauDe(99999))]).toEqual([5, 'I'])
  expect(DEGRAUS).toEqual([...DEGRAUS].sort((a, b) => a - b))
  expect(DEGRAUS).toHaveLength(18)
})

it('dominado e reação do fim', () => {
  const s = jogar(jogar({}, 'mundo', 'clicar', 9), 'cont:Europa', 'clicar', 10)
  expect([...quizzesDominados(s)]).toEqual(['cont:Europa'])
  expect([1, 0.99, 0.7, 0.69, 0.4, 0.3, 0].map(reacaoDe)).toEqual([0, 1, 1, 2, 2, 3, 3])
})
