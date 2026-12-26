import type { Geometry, Position } from 'geojson'
import { expect, it } from 'vitest'
import { tamanhoEmGraus } from '../components/simplificar'

const ARQUIVOS = import.meta.glob<{ estados: { geo: { geometry: Geometry } }[] }>('./estadosAmerica/*.json', { eager: true, import: 'default' })

it('nenhum país tem terra cortada na linha de data nem dá a volta ao mundo', () => {
  const ruins: string[] = []
  for (const [a, { estados }] of Object.entries(ARQUIVOS)) {
    const formas = estados.map((e) => e.geo.geometry)
    if (tamanhoEmGraus(formas) > 180) ruins.push(a + ' dá a volta')
    for (const g of formas) {
      const aneis = ('coordinates' in g ? g.coordinates.flat(g.type === 'MultiPolygon' ? 1 : 0) : []) as Position[][]
      for (const anel of aneis) if (anel.some((p, i) => i && Math.abs(Math.abs(p[0]) - 180) < 1e-3 && Math.abs(Math.abs(anel[i - 1][0]) - 180) < 1e-3)) ruins.push(a + ' cortado')
    }
  }
  expect(ruins).toEqual([])
})
