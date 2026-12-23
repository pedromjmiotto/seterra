import { expect, it } from 'vitest'
import { buscar } from './buscar'

const abrir = () => {}
const lista = [
  { id: 'europa', nome: 'Europa', paises: ['Romênia', 'França'], abrir },
  { id: 'asia', nome: 'Ásia', paises: ['Omã', 'Coreia do Sul'], abrir },
  { id: 'GW', nome: 'Guiné-Bissau', abrir },
  { id: 'NL', nome: 'Países Baixos', apelidos: [['Holanda', 'Países Baixos']] as [string, string][], abrir },
  { id: 'oriente', nome: 'Oriente', paises: ['Omã', 'Oma'], apelidos: [['Oman', 'Omã'], ['Pérsia', 'Irã']] as [string, string][], abrir },
]
const ids = (t: string) => buscar(lista, t).map((r) => r.id)

it('acha o quiz pelo nome ou por um país dele, sem acento nem hífen', () => {
  expect(ids('')).toEqual(['europa', 'asia', 'GW', 'NL', 'oriente'])
  expect(ids('rop')).toEqual(['europa'])
  expect(ids('franca')).toEqual(['europa'])
  expect(ids('SUL')).toEqual(['asia'])
  expect(ids('oma')).toEqual(['asia', 'oriente'])
  expect(ids('guine bissau')).toEqual(['GW'])
  expect(ids('zzz')).toEqual([])
})

it('diz qual país fez o quiz aparecer, só quando o nome do quiz não basta', () => {
  expect(buscar(lista, 'coreia')[0].achou).toEqual(['Coreia do Sul'])
  expect(buscar(lista, 'oma')[1].achou).toEqual(['Omã'])
  expect(buscar(lista, 'persia')[0].achou).toEqual(['Irã'])
  expect(buscar(lista, 'holanda')[0]).toMatchObject({ id: 'NL', achou: [] })
  expect(buscar(lista, 'europa')[0].achou).toBeUndefined()
  expect(buscar(lista, '')[0].achou).toBeUndefined()
})

it('acha nome com apóstrofo digitado com ou sem ele', () => {
  const chade = [{ id: 'chade', nome: 'África', paises: ["N'Djamena"], abrir }]
  for (const t of ["n'djamena", 'ndjamena']) expect(buscar(chade, t)).toHaveLength(1)
})
