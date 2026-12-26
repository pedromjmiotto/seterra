import { beforeEach, expect, it } from 'vitest'
import { alternarFavorito, lerFavoritos } from './favoritos'

const dados = new Map<string, string>()
beforeEach(() => {
  dados.clear()
  globalThis.localStorage = { getItem: (k: string) => dados.get(k) ?? null, setItem: (k: string, v: string) => void dados.set(k, v) } as Storage
})

it('a estrela marca, desmarca e o mais novo vem primeiro', () => {
  expect(alternarFavorito('mundo')).toBe(true)
  alternarFavorito('dom:estados:BR')
  expect(lerFavoritos()).toEqual(['dom:estados:BR', 'mundo'])
  expect(alternarFavorito('mundo')).toBe(false)
  expect(lerFavoritos()).toEqual(['dom:estados:BR'])
})

it('lista estragada não derruba o app', () => {
  localStorage.setItem('seterra:favoritos', '{"a":1}')
  expect(lerFavoritos()).toEqual([])
  localStorage.setItem('seterra:favoritos', '["mundo",3,null,"mundo"]')
  expect(lerFavoritos()).toEqual(['mundo'])
})
