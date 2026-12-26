import { expect, it } from 'vitest'
import { geoNaturalEarth1, geoPath } from 'd3-geo'
import { carregarPaises } from '../data/geo'
import { CAMPOS_PECA, malhar, type Malha } from './malha'

const areaDosTriangulos = ({ pontos: p, triangulos: t, pecas }: Malha, n: number) => {
  let soma = 0
  const [t0, nt] = [pecas[n * CAMPOS_PECA + 2], pecas[n * CAMPOS_PECA + 3]]
  for (let i = t0; i < t0 + nt; i += 3) {
    const [a, b, c] = [t[i] * 4, t[i + 1] * 4, t[i + 2] * 4]
    soma += Math.abs((p[b] - p[a]) * (p[c + 1] - p[a + 1]) - (p[c] - p[a]) * (p[b + 1] - p[a + 1])) / 2
  }
  return soma
}

it('furo não é pintado, e a peça seguinte não vira furo', () => {
  const m = malhar(['M0,0L10,0L10,10L0,10ZM2,2L2,4L4,4L4,2ZM20,0L30,0L30,10L20,10Z', 'M-1.5,-2L1e1,-2L10,3.5Z'])
  expect(areaDosTriangulos(m, 0)).toBeCloseTo(196)
  expect(areaDosTriangulos(m, 1)).toBeCloseTo((11.5 * 5.5) / 2)
  expect([...m.pecas.slice(CAMPOS_PECA + 4)]).toEqual([-1.5, -2, 10, 3.5])
  // Linha aberta (rio) não tem área.
  expect(malhar(['M0,0L5,5L9,1']).triangulos).toHaveLength(0)
})

it('furos escritos antes do contorno continuam furos', () => {
  const m = malhar(['M2,2L2,4L4,4L4,2ZM6,6L6,8L8,8L8,6ZM0,0L10,0L10,10L0,10ZM20,0L30,0L30,10L20,10Z'])
  expect(areaDosTriangulos(m, 0)).toBeCloseTo(192)
})

it('os triângulos cobrem exatamente a área de cada país', async () => {
  const paises = await carregarPaises('pt')
  const caminho = geoPath(geoNaturalEarth1())
  const m = malhar(paises.map((f) => caminho(f) ?? ''))
  paises.forEach((f, n) => {
    const certa = caminho.area(f)
    expect(Math.abs(areaDosTriangulos(m, n) - certa), f.id).toBeLessThan(0.01 + certa * 0.002)
  })
})
