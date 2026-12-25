import { expect, it } from 'vitest'
import { cs as CS } from './cs'
import { pl as PL } from './pl'
import { pt as PT } from './pt'
import { ro as RO } from './ro'

it('usa o singular e os plurais certos com números', () => {
  expect([1, 2].map(PT.itensVencidos)).toEqual(['1 item para revisar.', '2 itens para revisar.'])
  expect([1, 2].map(PT.faltamAcertos)).toEqual(['Falta 1 acerto.', 'Faltam 2 acertos.'])
  expect([1, 3, 5].map(CS.itensVencidos)).toEqual(['1 položka k opakování.', '3 položky k opakování.', '5 položek k opakování.'])
  expect([1, 3, 5, 13, 23].map(PL.busca.resultados)).toEqual(['1 quiz', '3 quizy', '5 quizów', '13 quizów', '23 quizy'])
  expect([1, 19, 20, 101].map(RO.busca.resultados)).toEqual(['1 quiz', '19 quizuri', '20 de quizuri', '101 quizuri'])
})
