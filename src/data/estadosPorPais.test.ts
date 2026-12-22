import { expect, it } from 'vitest'
import { buscar } from '../pesquisa/buscar'
import PAISES_COM_ESTADOS from './estadosAmericaPaises.json'
import { estadosPorPais } from './nomesEstadosAmerica'

it('a pesquisa acha o país pelo nome de um estado, no idioma e em inglês', () => {
  const estados = estadosPorPais('pt')
  const lista = Object.entries(estados).map(([id, paises]) => ({ id, nome: '', paises, abrir: () => {} }))
  const acha = (t: string) => buscar(lista, t).map((r) => r.id)
  expect(acha('california')).toContain('US')
  expect(acha('Nova York')).toEqual(['US'])
  expect(acha('Baviera')).toEqual(['DE'])
  expect(acha('Bavaria')).toEqual(['DE'])
  expect(acha('Minas Gerais')).toEqual(['BR'])
  expect(Object.keys(PAISES_COM_ESTADOS).filter((a) => !estados[a])).toEqual([])
})
