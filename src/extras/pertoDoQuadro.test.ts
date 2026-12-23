import { geoCentroid, geoMercator, type GeoProjection } from 'd3-geo'
import { expect, it } from 'vitest'
import { pertoDoQuadro, poligonos } from '../components/mapaGeometria'
import CARIBE from '../data/ilhasCaribe.json'
import GREGAS from '../data/ilhasGregas.json'
import PACIFICO from '../data/ilhasPacifico.json'
import LUGARES from '../data/lugares.json'
import { carregarPaises, type Item } from '../data/geo'
import { projecaoDoLugar } from './Extras'

it('o que fica fora do desenho não aparecia mesmo no quadro', async () => {
  const paises = await carregarPaises('pt')
  const lugares = [...Object.values(LUGARES).flat(), ...CARIBE, ...GREGAS, ...PACIFICO].map((x) => ({ type: 'Feature', id: x.id, properties: { name: x.id }, geometry: x.geometry }) as unknown as Item)
  // O mapa de "Nomear no mapa".
  const doPais = (f: Item) => {
    const [lon, lat] = geoCentroid(f)
    const p = geoMercator().rotate([-lon, 0]).center([0, lat]).fitExtent([[100, 70], [200, 150]], f)
    return p.scale(Math.min(p.scale(), 900)).translate([150, 110]).center([0, lat])
  }
  const mapas: [string, GeoProjection][] = [...lugares.map((l) => [String(l.id), projecaoDoLugar(l)] as [string, GeoProjection]), ...paises.map((p) => [String(p.id), doPais(p)] as [string, GeoProjection])]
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
  expect(sumiram).toEqual([])
  expect(fora / (mapas.length * paises.length)).toBeGreaterThan(0.6)
}, 60000)
