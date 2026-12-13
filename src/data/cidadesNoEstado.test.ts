import { geoContains } from 'd3-geo'
import { expect, it } from 'vitest'

const ARQUIVOS = import.meta.glob<{ estados: { nome: string; geo: GeoJSON.Feature; cidades: { nome: string; lat: number; lon: number }[] }[] }>('./estadosAmerica/*.json', { eager: true, import: 'default' })
// A geometria é arredondada: cidade colada na divisa passa se um ponto a ~200 m dela estiver dentro.
const D = 0.002
const perto = (g: GeoJSON.Feature, lon: number, lat: number) => [[0, 0], [D, 0], [-D, 0], [0, D], [0, -D], [D, D], [-D, -D], [D, -D], [-D, D]].some(([x, y]) => geoContains(g, [lon + x, lat + y]))

it('toda cidade cai dentro do seu estado', () => {
  const fora = Object.entries(ARQUIVOS).flatMap(([arq, { estados }]) => estados.flatMap((e) => e.cidades.filter((c) => !perto(e.geo, c.lon, c.lat)).map((c) => `${arq} ${e.nome}: ${c.nome}`)))
  expect(fora.slice(0, 20), `${fora.length} fora`).toEqual([])
}, 120_000)
