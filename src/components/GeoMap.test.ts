import { expect, it } from 'vitest'
import type { Item } from '../data/geo'
import { mesmaLista } from './GeoMap'

it('lista de regiões refeita com o mesmo conteúdo conta como a mesma; nome ou contorno trocado, não', () => {
  const geometry: Item['geometry'] = { type: 'Polygon', coordinates: [[[0, 0], [0, 1], [1, 1], [0, 0]]] }
  const item = (id: string, name: string, g = geometry): Item => ({ type: 'Feature', id, properties: { name }, geometry: g })
  const lista = mesmaLista([item('BR', 'Brasil'), item('AR', 'Argentina')])
  expect(mesmaLista([item('BR', 'Brasil'), item('AR', 'Argentina')])).toBe(lista)
  expect(mesmaLista([item('BR', 'Brasil')])).not.toBe(lista)
  expect(mesmaLista([item('BR', 'Brasília'), item('AR', 'Argentina')])).not.toBe(lista)
  expect(mesmaLista([item('BR', 'Brasil', { ...geometry }), item('AR', 'Argentina')])).not.toBe(lista)
})
