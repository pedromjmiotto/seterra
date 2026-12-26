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

it('na emenda do mapa o traço pula, e a área continua a mesma', () => {
  // Distância que não cresce de um ponto para o outro: o traço não desenha o trecho.
  const tracos = (m: Malha) => Array.from({ length: m.pontos.length / 4 - 1 }, (_, i) => i).filter((i) => m.pontos[4 * i + 6] > m.pontos[4 * i + 2]).map((i) => [m.pontos[4 * i], m.pontos[4 * i + 4]])
  const quadrado = 'M0,0L10,0L10,10L0,10Z'
  expect(tracos(malhar([quadrado]))).toHaveLength(4)
  expect(tracos(malhar([quadrado], 0, [-30, 10]))).toEqual([[0, 10], [10, 0], [0, 0]])
  expect(tracos(malhar([quadrado], 0, [0, 40]))).toEqual([[0, 10], [10, 10], [10, 0]])
  expect(areaDosTriangulos(malhar([quadrado], 0, [0, 10]), 0)).toBeCloseTo(100)
})

it('só a ilhota solta leva o tamanho na fração do número da peça', () => {
  // Contorno grande com furo e uma ilha de 2 x 2 ao lado.
  const { pontos } = malhar(['M0,0L10,0L10,10L0,10ZM2,2L2,4L4,4L4,2ZM20,0L22,0L22,2L20,2Z'], 7)
  const pecas = Array.from({ length: pontos.length / 4 }, (_, i) => pontos[4 * i + 3])
  expect(pecas.slice(0, 10)).toEqual(Array(10).fill(7))
  expect(new Set(pecas.slice(10)).size).toBe(1)
  const q = pecas[10] - 7
  expect(q / (0.99 - q)).toBeCloseTo(2 * Math.sqrt(4 / Math.PI), 2)
})
