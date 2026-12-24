import { geoNaturalEarth1, geoPath } from 'd3-geo'
import { expect, it } from 'vitest'
import { carregarPaises } from '../data/geo'
import { desenharTerra } from './MiniMapa'

it('mini-mapa: desenhado em fatias, o mundo sai inteiro', async () => {
  const paises = await carregarPaises('pt')
  const d = await new Promise<string>((pronto) => desenharTerra(paises, pronto))
  const caminho = geoPath(geoNaturalEarth1().fitSize([120, 62], { type: 'Sphere' })).digits(1)
  expect(d === paises.map((f) => caminho(f.leve ?? f)).join('')).toBe(true)
})
