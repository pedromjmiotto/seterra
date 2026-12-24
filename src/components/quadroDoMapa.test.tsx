// @vitest-environment jsdom
import { renderToString } from 'react-dom/server'
import { expect, test } from 'vitest'
import type { Item } from '../data/geo'
import { GeoMap } from './GeoMap'

const quadrado = (id: string, x: number): Item =>
  ({ type: 'Feature', id, properties: { name: id }, geometry: { type: 'Polygon', coordinates: [[[x, 40], [x, 60], [x + 20, 60], [x + 20, 40], [x, 40]]] } }) as Item

test('fora da tela cheia, o quadro tem a forma da parte do mapa que abre', () => {
  const proporcao = (faixaLat: [number, number]) => {
    const html = renderToString(<GeoMap features={[quadrado('A', 0), quadrado('B', 20)]} enquadramento="continente" faixaLat={faixaLat} />)
    const [, , , largura, altura] = html.match(/viewBox="(\S+) (\S+) (\S+) (\S+)"/)!.map(Number)
    return { quadro: Number(html.match(/aspect-ratio:([\d.]+)/)![1]), desenho: largura / altura }
  }
  // Mapa inteiro: a forma do desenho todo. Só uma faixa: quanto mais baixa a faixa, mais largo o quadro.
  const inteiro = proporcao([-90, 90])
  expect(inteiro.quadro).toBeCloseTo(inteiro.desenho, 2)
  expect(proporcao([45, 55]).quadro).toBeCloseTo(2 * proporcao([40, 60]).quadro, 0)
})
