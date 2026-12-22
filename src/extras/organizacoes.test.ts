import { expect, it } from 'vitest'
import QUIZ_PAISES from '../data/quizPaises.json'
import { montar } from './Extras'

const membros = (o: string) => QUIZ_PAISES.filter((p) => (p.orgs as string[]).includes(o)).map((p) => p.cca2)

it('só membros atuais: quem já saiu não conta', () => {
  expect(membros('ue')).toHaveLength(27)
  expect(membros('ue')).not.toContain('GB')
  expect(membros('mercosul').sort()).toEqual(['AR', 'BO', 'BR', 'PY', 'UY', 'VE'])
  for (const saiu of ['AE', 'AO', 'EC', 'ID', 'QA']) expect(membros('opep')).not.toContain(saiu)
})

it('a pergunta de organização diz o país e tem uma só resposta certa', () => {
  for (let i = 0; i < 30; i++)
    for (const p of montar('orgs', new Map())) {
      expect(p.texto).toMatch(/^.+: A qual/)
      expect(p.texto).not.toContain('Venezuela')
    }
})
