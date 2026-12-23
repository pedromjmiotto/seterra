import { expect, it } from 'vitest'
import { carregarPaises } from '../data/geo'
import { fundoLeve } from './mapaLeve'

it('vizinhos da região ficam detalhados e os distantes, leves', async () => {
  const paises = await carregarPaises('pt')
  const detalhados = (ids: string[]) => {
    const fundo = paises.filter((f) => !ids.includes(f.id))
    const leve = fundoLeve(paises.filter((f) => ids.includes(f.id)), fundo)
    expect(leve.map((f) => f.id)).toEqual(fundo.map((f) => f.id))
    return leve.filter((f, i) => f === fundo[i]).map((f) => f.id)
  }
  // A Guiana Francesa não conta: o Brasil fica longe da França.
  const franca = detalhados(['FR'])
  expect(franca).toEqual(expect.arrayContaining(['ES', 'BE', 'IT', 'GB']))
  for (const longe of ['BR', 'AU', 'CN', 'ZA']) expect(franca).not.toContain(longe)
  // A Rússia cruza a linha de data e continua detalhada ao lado da Mongólia.
  expect(detalhados(['MN'])).toEqual(expect.arrayContaining(['RU', 'CN']))
})
