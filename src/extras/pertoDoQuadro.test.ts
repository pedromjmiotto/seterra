import type { GeoProjection } from 'd3-geo'
import { expect, it } from 'vitest'
import { partePrincipal, pertoDoQuadro, poligonos } from '../components/mapaGeometria'
import CARIBE from '../data/ilhasCaribe.json'
import GREGAS from '../data/ilhasGregas.json'
import PACIFICO from '../data/ilhasPacifico.json'
import FISICA from '../data/fisica.json'
import LUGARES from '../data/lugares.json'
import RIOS from '../data/rios.json'
import { carregarPaises, type Item } from '../data/geo'
import { projecaoDoLugar, projecaoDoPais } from './Extras'

it('o que fica fora do desenho não aparecia mesmo no quadro', async () => {
  const paises = await carregarPaises('pt')
  const lugares = [...Object.values(LUGARES).flat(), ...Object.values(FISICA).flat(), ...RIOS, ...CARIBE, ...GREGAS, ...PACIFICO].map((x) => ({ type: 'Feature', id: x.id, properties: { name: x.id }, geometry: x.geometry }) as unknown as Item)
  const mapas: [string, GeoProjection][] = [...lugares.map((l) => [String(l.id), projecaoDoLugar(l)] as [string, GeoProjection]), ...paises.map((p) => [String(p.id), projecaoDoPais(partePrincipal(p))] as [string, GeoProjection])]
  const sumiram: string[] = []
  let fora = 0
  for (const [nome, projecao] of mapas) {
    const perto = pertoDoQuadro(projecao, 300, 220)
    for (const f of paises) {
      if (perto(f)) continue
      fora++
      // Um ponto a cada quatro basta para notar um país no quadro.
      if (poligonos(f).some((p) => p[0].some((c, i) => {
        if (i % 4) return false
        const [x, y] = projecao(c as [number, number])!
        return x > 0 && x < 300 && y > 0 && y < 220
      }))) sumiram.push(`${nome}: ${f.id}`)
    }
  }
  // Mar falso: ponto do quadro (e dos lados, que aparecem no celular baixo) que não existe no planeta. A Antártida não é perguntada.
  const falsos = mapas.filter(([nome, p]) => nome !== 'AQ' && (nome.startsWith('o-') ? [0, 75, 150, 225, 300] : [-60, 0, 75, 150, 225, 300, 360]).some((x) => [0, 55, 110, 165, 220].some((y) => {
    const c = p.invert!([x, y])
    const q = c && Math.abs(c[1]) <= 90 ? p(c) : null
    return !q || !(Math.hypot(q[0] - x, q[1] - y) < 1)
  })))
  expect(falsos.map(([nome, p]) => `${nome} ${Math.round(p.scale())}`)).toEqual([])
  expect(sumiram).toEqual([])
  expect(fora / (mapas.length * paises.length)).toBeGreaterThan(0.6)
}, 60000)

it('ilhas da Oceania aparecem com a Austrália, a Nova Guiné ou a Nova Zelândia à vista', async () => {
  const paises = await carregarPaises('pt')
  const grandes = paises.filter((p) => ['AU', 'NZ', 'PG'].includes(p.id))
  for (const id of ['FJ', 'WS', 'TO', 'PW', 'NR', 'TV', 'VU', 'MH', 'SB', 'FM', 'KI']) {
    const projecao = projecaoDoPais(partePrincipal(paises.find((p) => p.id === id)!))
    const visiveis = grandes.flatMap((f) => poligonos(f).flatMap((p) => p[0])).filter((c) => {
      const [x, y] = projecao(c as [number, number])!
      return x > 0 && x < 300 && y > 0 && y < 220
    })
    expect(visiveis.length, id).toBeGreaterThan(100)
  }
})
