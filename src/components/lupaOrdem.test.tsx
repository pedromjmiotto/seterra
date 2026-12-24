import { renderToStaticMarkup } from 'react-dom/server'
import { expect, it, vi } from 'vitest'
import { carregarPaises } from '../data/geo'
import { GeoMap } from './GeoMap'

it('San Marino e Vaticano aumentados pela lupa ficam por cima da Itália', async () => {
  vi.stubGlobal('document', { documentElement: { dataset: { lupa: 'sim' } } })
  const europa = (await carregarPaises('pt')).filter((f) => ['VA', 'SM', 'IT', 'FR'].includes(f.id))
  const mapa = renderToStaticMarkup(<GeoMap features={europa} enquadramento="continente" />)
  vi.unstubAllGlobals()
  const ordem = [...mapa.matchAll(/data-id="(\w+)"/g)].map((m) => m[1]).slice(0, 4)
  expect(ordem.slice(0, 2).sort()).toEqual(['FR', 'IT'])
  expect(ordem.slice(2).sort()).toEqual(['SM', 'VA'])
})
