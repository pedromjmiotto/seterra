import { geoArea, geoCentroid, geoPath } from 'd3-geo'
import { expect, it } from 'vitest'
import { carregarPaises } from '../data/geo'
import { areaNaEsfera, caixaDaParte, centroDe, comPassosCurtos, contornoDe, enquadrarMapa, fazFronteira, fitaDaFronteira, meioDaArea, poligonos, projecaoDoMundo, semCorte } from './mapaGeometria'

it('pular o corte dá o mesmo desenho e a mesma caixa, em qualquer centro, e quem cruza o corte continua cortado', async () => {
  const paises = await carregarPaises('pt')
  let pulados = 0
  for (const lon of [0, 11, 100, 178, -90]) {
    const projecao = projecaoDoMundo().rotate([-lon, 0])
    const [caminho, normal] = [geoPath(projecao), geoPath(projecaoDoMundo().rotate([-lon, 0]))]
    const corte = projecao.preclip()
    for (const f of paises) {
      const d = semCorte(caminho, f.geometry, () => {
        if (projecao.preclip() !== corte) pulados++
        return caminho(f)
      })
      expect(d, `${f.id} em ${lon}`).toBe(normal(f))
      expect(semCorte(caminho, f.geometry, () => caminho.bounds(f))).toEqual(normal.bounds(f))
      expect(projecao.preclip()).toBe(corte)
    }
  }
  // Se quase ninguém pular, o ganho sumiu.
  expect(pulados).toBeGreaterThan(paises.length * 5 * 0.9)
})

it('o centro de cada país e a área de cada parte são os mesmos do D3', async () => {
  for (const f of await carregarPaises('pt')) {
    for (const coordinates of poligonos(f)) expect(areaNaEsfera(coordinates), f.id).toBeCloseTo(geoArea({ type: 'Polygon', coordinates }), 9)
    const [a, b] = [centroDe(f), geoCentroid(f)]
    expect(Math.hypot(a[0] - b[0], a[1] - b[1]), f.id).toBeLessThan(1e-6)
  }
})

it('a conta direta dá o mesmo contorno e a mesma caixa e o mesmo centro que o D3, no mundo e em mapas aproximados', async () => {
  const paises = await carregarPaises('pt')
  const quizzes = [paises, paises.filter((f) => ['FR', 'IT', 'GB', 'NO', 'GR'].includes(f.id)), paises.filter((f) => ['FJ', 'NZ', 'KI', 'AU'].includes(f.id)), paises.filter((f) => ['CA', 'US', 'MX'].includes(f.id))]
  for (const quiz of quizzes) {
    const { projecao } = enquadrarMapa(quiz, quiz === paises ? 'mundo' : 'continente')
    const caminho = geoPath(projecao)
    const normal = geoPath(projecaoDoMundo().rotate(projecao.rotate()).scale(projecao.scale()).translate(projecao.translate()))
    for (const f of paises) {
      for (const g of [f.geometry, f.leve]) if (g) expect(contornoDe(caminho, g), f.id).toBe(normal({ type: 'MultiPolygon', coordinates: poligonos({ geometry: g }).map(comPassosCurtos) }))
      const meio = normal.centroid(f)
      if (Number.isFinite(meio[0])) meioDaArea(caminho, f.geometry).forEach((v, i) => expect(v, f.id).toBeCloseTo(meio[i], 4))
      for (const coordinates of poligonos(f)) {
        const [certa, direta] = [normal.bounds({ type: 'Polygon', coordinates }).flat(), caixaDaParte(caminho, coordinates).flat()]
        direta.forEach((v, i) => (Number.isFinite(certa[i]) ? expect(v, f.id).toBeCloseTo(certa[i], 6) : expect(v).toBe(certa[i])))
      }
    }
  }
}, 30000)

it('nos mapas de um país, a conta direta fica a menos de um pixel do D3 e respeita a área desenhada', async () => {
  const paises = await carregarPaises('pt')
  for (const id of ['BR', 'SG', 'NO', 'KZ', 'FJ']) {
    const { projecao } = enquadrarMapa(paises.filter((f) => f.id === id), 'pais', paises.filter((f) => f.id !== id))
    // Sem os métodos da projeção, a conta direta não a reconhece e o desenho vai pelo D3.
    const d3 = geoPath({ stream: projecao.stream })
    const caminho = geoPath(projecao)
    for (const f of paises) for (const parte of poligonos(f)) {
      const certa = d3.bounds({ type: 'Polygon', coordinates: parte }).flat()
      caixaDaParte(caminho, parte).flat().forEach((v, i) => (Number.isFinite(certa[i]) ? expect(Math.abs(v - certa[i]), `${id} ${f.id}`).toBeLessThan(1) : expect(v, `${id} ${f.id}`).toBe(certa[i])))
    }
  }
}, 30000)

it('fronteira por número acha os mesmos vizinhos que comparar ponto por ponto', async () => {
  const paises = await carregarPaises('pt')
  const textos = new Map(paises.map((f) => [f, new Set(poligonos(f).flat(2).map(String))]))
  const erradas = paises.flatMap((a) => paises.filter((b) => a !== b && fazFronteira(a, b) !== [...textos.get(b)!].some((x) => textos.get(a)!.has(x))).map((b) => a.id + b.id))
  expect(erradas).toEqual([])
}, 30000)

it('fronteira no paralelo 49 é reta na latitude, em qualquer projeção: o arco abria uma fenda de mar entre os EUA e o Canadá', () => {
  const canada = [[[-123, 49], [-95, 49], [-95, 60], [-123, 60], [-123, 49]]]
  const [anel] = comPassosCurtos(canada)
  expect(anel.length).toBeGreaterThan(20)
  expect(anel.filter(([lon]) => lon > -123 && lon < -95).every(([, lat]) => lat === 49 || lat === 60)).toBe(true)
  expect([anel[0], anel.at(-1)]).toEqual([[-123, 49], [-123, 49]])
  // Sem trecho longo, é o mesmo polígono, sem cópia; a borda do mapa (Antártida) não muda.
  for (const p of [[[[0, 0], [1, 0], [1, 1], [0, 0]]], [[[-180, -90], [180, -90], [-180, -90]]]]) expect(comPassosCurtos(p)).toBe(p)
})

it('fita da fronteira cobre só a divisa de terra: a de Portugal passa por Badajoz e não chega a Lisboa', async () => {
  const paises = await carregarPaises('pt')
  const de = (...ids: string[]) => paises.filter((f) => ids.includes(f.id))
  const fita = fitaDaFronteira(de('PT'), paises.filter((f) => f.id !== 'PT'), 0.1)
  const pontos = fita.flatMap(poligonos).flat(2)
  expect(pontos.length).toBeGreaterThan(50)
  expect(Math.min(...pontos.map(([lon, lat]) => Math.hypot(lon + 7.02, lat - 38.87)))).toBeLessThan(0.3)
  expect(Math.min(...pontos.map(([lon, lat]) => Math.hypot(lon + 9.14, lat - 38.71)))).toBeGreaterThan(1)
  // Ilha não tem divisa de terra.
  expect(fitaDaFronteira(de('IS'), paises.filter((f) => f.id !== 'IS'), 0.1)).toEqual([])
})
