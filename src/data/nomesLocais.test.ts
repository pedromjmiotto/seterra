import { expect, it } from 'vitest'
import LOCAIS from './nomesLocais.json'
import { PAISES } from './paises'

it('todo país tem nome local, menos o Butão, e os que a Wikidata trazia errados ficam corrigidos', () => {
  const nomes = LOCAIS as Record<string, { nome: string }>
  expect(PAISES.filter((p) => !nomes[p.alpha2]?.nome).map((p) => p.alpha2)).toEqual(['BT'])
  expect(nomes.SM.nome).toBe('San Marino')
  expect(nomes.MN.nome).toBe('Монгол')
})
