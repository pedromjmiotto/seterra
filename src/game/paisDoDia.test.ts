import { expect, it } from 'vitest'
import { PAISES } from '../data/paises'
import { SUBREGIOES_ESTUDO } from '../data/study'
import { indiceDoDia } from './paisDoDia'
import { anotarRecente, lerRecentes } from './recentes'

it('país do dia passa por todos antes de repetir, e todos têm ficha', () => {
  const vistos = new Set(PAISES.map((_, i) => indiceDoDia(new Date(2026, 11, 26 + i, 23), PAISES.length)))
  expect(vistos.size).toBe(PAISES.length)
  const comFicha = new Set(SUBREGIOES_ESTUDO.flatMap((s) => s.paises).map((e) => e.alpha2))
  expect(PAISES.filter((p) => !comFicha.has(p.alpha2))).toEqual([])
})

it('recentes: o mais novo primeiro, sem repetir, no máximo oito', () => {
  const dados = new Map<string, string>()
  globalThis.localStorage = { getItem: (k: string) => dados.get(k) ?? null, setItem: (k: string, v: string) => void dados.set(k, v) } as Storage
  for (const id of ['a', 'b', 'c', 'a', 'd', 'e', 'f', 'g', 'h', 'i']) anotarRecente(id)
  expect(lerRecentes()).toEqual(['i', 'h', 'g', 'f', 'e', 'd', 'a', 'c'])
})
