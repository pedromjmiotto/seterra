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

it('listas completas das organizações novas', () => {
  const total = { otan: 32, asean: 11, liga: 22, ua: 54, commonwealth: 56 }
  for (const [o, n] of Object.entries(total)) expect(membros(o), o).toHaveLength(n)
  expect(membros('otan')).toEqual(expect.arrayContaining(['DK', 'NL']))
})

it('a pergunta de organização diz o país e tem uma só resposta certa', () => {
  for (let i = 0; i < 30; i++) {
    const rodada = montar('orgs', new Map())
    expect(new Set(rodada.map((p) => p.certo)).size).toBe(8)
    expect(new Set(rodada.map((p) => p.texto)).size).toBe(10)
    for (const p of rodada) {
      expect(p.texto).toMatch(/^.+: A qual/)
      const orgs = QUIZ_PAISES.find((x) => x.cca2 === p.sobre![0])!.orgs as string[]
      expect(p.opcoes).toHaveLength(4)
      expect(p.opcoes.filter((o) => orgs.includes(o.id)).map((o) => o.id)).toEqual([p.certo])
    }
  }
})
