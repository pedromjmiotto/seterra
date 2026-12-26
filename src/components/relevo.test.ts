import { geoDistance, geoEqualEarth, geoMercator } from 'd3-geo'
import { expect, it } from 'vitest'
import { coordenadasDoBloco, corDaFonte, LADO, lugarEm } from './relevo'

it('cor da fonte mistura os vizinhos, dá a volta no 180° e não sai da imagem nos polos', () => {
  // 4 x 2 pixels, 90° cada um: vermelho 0, 100, 200 e 40 em cima; 10 a mais embaixo.
  const data = new Uint8ClampedArray([0, 100, 200, 40, 10, 110, 210, 50].flatMap((v) => [v, 0, 0, 255]))
  const cor = (lon: number, lat: number) => {
    const para = new Uint8ClampedArray(4)
    corDaFonte(lon, lat, { data, width: 4, height: 2 }, para, 0)
    return [para[0], para[3]]
  }
  expect(cor(-135, 45)).toEqual([0, 255])
  expect(cor(-90, 45)).toEqual([50, 255])
  expect(cor(180, 45)).toEqual([20, 255])
  expect(cor(-180, 45)).toEqual([20, 255])
  expect(cor(-135, 0)).toEqual([5, 255])
  expect(cor(-135, 90)).toEqual([0, 255])
  expect(cor(-135, -90)).toEqual([10, 255])
})

it('a coordenada completada pelos cantos erra menos de meio pixel da imagem', () => {
  // A imagem tem 0,09° por pixel; 1800 pontos na largura, como o maior mapa.
  for (const projecao of [geoEqualEarth().rotate([-150, 0]).fitSize([1800, 900], { type: 'Sphere' }), geoMercator().rotate([-15, 0]).center([0, 50]).scale(1500).translate([900, 450])]) {
    const inverter = (i: number, j: number) => projecao.invert!([i + 0.5, j + 0.5])
    const pontos = new Float64Array(2 * LADO * LADO)
    let pior = 0
    for (let j0 = 48; j0 < 850; j0 += 40)
      for (let i0 = 480; i0 < 1320; i0 += 40) {
        coordenadasDoBloco(inverter, i0, j0, pontos)
        for (let n = 0; n < LADO * LADO; n++) pior = Math.max(pior, geoDistance([pontos[2 * n], pontos[2 * n + 1]], inverter(i0 + (n % LADO), j0 + Math.floor(n / LADO))!) * (180 / Math.PI))
      }
    expect(pior).toBeLessThan(0.044)
  }
})

it('dentro do quadro à parte, o relevo vem do lugar da ilha', () => {
  const mapa = geoMercator().scale(500).translate([400, 300])
  const havai = geoMercator().center([-157, 20]).scale(900).translate([100, 500])
  const quadros = [{ projecao: havai, caixa: [50, 450, 100, 100] }]
  const [lon, lat] = lugarEm(mapa, quadros, [100, 500])!
  expect(lon).toBeCloseTo(-157)
  expect(lat).toBeCloseTo(20)
  expect(lugarEm(mapa, quadros, [400, 300])![0]).toBeCloseTo(0)
})
