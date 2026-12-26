import { expect, test } from 'vitest'
import type { Item } from './geo'
import { fazFronteira } from '../components/mapaGeometria'

const ARQUIVOS = import.meta.glob<Record<string, Item['geometry']>>('./vizinhosPerto/*.json', { eager: true, import: 'default' })
const item = (pais: string, id: string): Item => ({ type: 'Feature', id, properties: { name: id }, geometry: ARQUIVOS[`./vizinhosPerto/${pais}.json`][id] })

test('cada arquivo traz o próprio país e nenhum anel aberto', () => {
  for (const [nome, paises] of Object.entries(ARQUIVOS)) {
    expect(paises, nome).toHaveProperty(nome.slice(-7, -5))
    for (const g of Object.values(paises)) for (const anel of (g as { coordinates: number[][][][] }).coordinates.flat()) expect(anel[0], nome).toEqual(anel.at(-1))
  }
})

test('a fronteira usa os mesmos pontos dos dois lados', () => {
  for (const [pais, vizinho] of [['BN', 'MY'], ['QA', 'SA'], ['TL', 'ID'], ['LU', 'FR'], ['DJ', 'SO']]) expect(fazFronteira(item(pais, pais), item(pais, vizinho)), pais).toBe(true)
})
