import { expect, it } from 'vitest'
import { buscar } from './buscar'

const abrir = () => {}
const lista = [
  { id: 'europa', nome: 'Europa', paises: ['Romênia', 'França'], abrir },
  { id: 'asia', nome: 'Ásia', paises: ['Omã', 'Coreia do Sul'], abrir },
  { id: 'GW', nome: 'Guiné-Bissau', abrir },
]
const ids = (t: string) => buscar(lista, t).map((r) => r.id)

it('acha o quiz pelo nome ou por um país dele, sem acento nem hífen', () => {
  expect(ids('')).toEqual(['europa', 'asia', 'GW'])
  expect(ids('rop')).toEqual(['europa'])
  expect(ids('franca')).toEqual(['europa'])
  expect(ids('SUL')).toEqual(['asia'])
  expect(ids('oma')).toEqual(['asia'])
  expect(ids('guine bissau')).toEqual(['GW'])
  expect(ids('zzz')).toEqual([])
})
