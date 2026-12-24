import { renderToStaticMarkup } from 'react-dom/server'
import { expect, it, vi } from 'vitest'
import { carregarPaises } from '../data/geo'
import { GeoMap } from './GeoMap'

it('só país de ilhas ganha o traço grosso, e não o de terra firme com ilhotas na costa', async () => {
  vi.stubGlobal('document', { documentElement: { dataset: { lupa: 'sim' } } })
  const mapa = renderToStaticMarkup(<GeoMap features={await carregarPaises('pt')} enquadramento="mundo" />)
  vi.unstubAllGlobals()
  const grossos = new Set([...mapa.matchAll(/<path[^>]*data-id="(\w+)"[^>]*>/g)].filter((x) => x[0].includes('class="regiao ilhota')).map((x) => x[1]))
  for (const id of ['HN', 'PA', 'EC', 'DK', 'GR', 'KR']) expect(grossos, id).not.toContain(id)
  for (const id of ['BS', 'KI', 'MV', 'FJ', 'CV']) expect(grossos, id).toContain(id)
})
