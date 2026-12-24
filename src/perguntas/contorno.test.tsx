import { renderToStaticMarkup } from 'react-dom/server'
import { expect, it } from 'vitest'
import { carregarPaises } from '../data/geo'
import { Contorno } from './Contorno'

// Cada parte do país começa com um "M" no desenho.
it('o contorno deixa de fora só o território distante de país com uma parte dominante', async () => {
  const paises = await carregarPaises('pt')
  const partes = (id: string) => renderToStaticMarkup(<Contorno forma={paises.find((p) => p.id === id)!} />).match(/M/g)!.length
  expect(partes('FR')).toBe(1)
  expect(partes('NO')).toBe(1)
  expect(partes('JP')).toBe(3)
  expect(partes('KI')).toBe(5)
})
