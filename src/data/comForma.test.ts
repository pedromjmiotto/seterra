import { expect, it } from 'vitest'
import { comForma } from './geo'
import ILHAS from './ilhasCaribe.json'

it('a forma guardada em texto é a mesma da fonte, e só é lida uma vez', () => {
  const lista = comForma(ILHAS.map((x) => ({ ...x, geometry: JSON.stringify(x.geometry) as unknown })))
  expect(lista).toEqual(ILHAS)
  expect(lista[0].geometry).toBe(lista[0].geometry)
  expect(comForma([{ geometry: ILHAS[0].geometry }])[0].geometry).toBe(ILHAS[0].geometry)
})
