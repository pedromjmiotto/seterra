import { geoPath } from 'd3-geo'
import { expect, it } from 'vitest'
import type { Item } from '../data/geo'
import { enquadrarMapa, maiorParte } from './mapaGeometria'

const ARQUIVOS = import.meta.glob<{ estados: { id: string; nome: string; geo: { geometry: Item['geometry'] } }[] }>('../data/estadosAmerica/*.json', { eager: true, import: 'default' })

it('mapa de estados abre no próprio país: todo estado dentro da tela, e o país ocupa a tela', () => {
  for (const [arquivo, { estados }] of Object.entries(ARQUIVOS)) {
    const itens = estados.map((e): Item => ({ type: 'Feature', id: e.id, properties: { name: e.nome }, geometry: e.geo.geometry }))
    // Espanha, Portugal, Equador, Seicheles, Guiné Equatorial e Micronésia têm as ilhas distantes em quadros próprios (testados em mapaGeometria.test.ts).
    if (/\/(ES|PT|EC|SC|GQ|FM)\.json$/.test(arquivo)) continue
    const { projecao, vbW, vbH } = enquadrarMapa(itens, 'pais')
    const [[x0, y0], [x1, y1]] = geoPath(projecao).bounds({ type: 'FeatureCollection', features: itens.map(maiorParte) })
    expect(Math.min(x0, y0), arquivo).toBeGreaterThan(0)
    expect(vbW - x1, arquivo).toBeGreaterThan(0)
    expect(vbH - y1, arquivo).toBeGreaterThan(0)
    expect(Math.max((x1 - x0) / vbW, (y1 - y0) / vbH), arquivo).toBeGreaterThan(0.75)
  }
})
