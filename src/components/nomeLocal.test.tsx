import { renderToStaticMarkup } from 'react-dom/server'
import { afterEach, expect, it, vi } from 'vitest'
import type { Item } from '../data/geo'
import { GeoMap } from './GeoMap'

const pais = (id: string, name: string, x: number, local?: string): Item => ({ type: 'Feature', id, properties: { name, local }, geometry: { type: 'Polygon', coordinates: [[[x, 0], [x, 8], [x + 8, 8], [x + 8, 0], [x, 0]]] } })
const desenhar = (dataset: Record<string, string>) => {
  vi.stubGlobal('document', { documentElement: { dataset } })
  return renderToStaticMarkup(<GeoMap features={[pais('PY', 'Paraguai', 0, 'República del Paraguay')]} contexto={[pais('BR', 'Brasil', 8), pais('CL', 'Chile', 8), pais('AR', 'Argentina', -40)]} enquadramento="pais" mostrarNome="PY" />)
}
afterEach(() => vi.unstubAllGlobals())

it('nome na língua do país só com a opção ligada', () => {
  expect(desenhar({})).toContain('>Paraguai</text>')
  expect(desenhar({ nomeLocal: 'sim' })).toContain('>Paraguai · República del Paraguay</text>')
})

it('vizinhos distantes ficam em desenhos separados: num só, arrastar repintava o mundo inteiro', () => {
  expect(desenhar({}).match(/<path d="[^"]*" class="contexto"/g)).toHaveLength(2)
})
