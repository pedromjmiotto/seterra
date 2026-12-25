import { geoPath } from 'd3-geo'
import { expect, it } from 'vitest'
import { partePrincipal, poligonos } from '../components/mapaGeometria'
import FISICA from '../data/fisica.json'
import { carregarPaises, type Item } from '../data/geo'
import LUGARES from '../data/lugares.json'
import RIOS from '../data/rios.json'
import { projecaoDoLugar, projecaoDoPais } from './Extras'

it('todo mapinha mostra costa ou fronteira para a pessoa se localizar', async () => {
  const paises = await carregarPaises('pt')
  const lugares = [...Object.values(LUGARES).flat(), ...Object.values(FISICA).flat(), ...RIOS].filter((x) => !(x as { raro?: true }).raro)
  const lisos: string[] = []
  for (const x of lugares) {
    const projecao = projecaoDoLugar({ type: 'Feature', id: x.id, properties: { name: '' }, geometry: x.geometry } as unknown as Item)
    // Contorno dentro do quadro de 300 x 220, em pixels. Yellowstone, um quadrado verde quase liso, tinha 576.
    let traco = 0
    for (const f of paises)
      for (const [anel] of poligonos(f)) {
        let antes: [number, number] | null = null
        for (const c of anel) {
          const q = projecao(c as [number, number])
          const dentro = q && q[0] > 5 && q[0] < 295 && q[1] > 5 && q[1] < 215 ? q : null
          const passo = dentro && antes ? Math.hypot(dentro[0] - antes[0], dentro[1] - antes[1]) : 0
          if (passo < 100) traco += passo
          antes = dentro
        }
      }
    if (traco < 600) lisos.push(`${x.id} ${x.pt}: ${Math.round(traco)}`)
  }
  expect(lisos).toEqual([])
}, 60000)

it('o destaque cabe no mapa quadrado do celular em pé, que perde 40 de cada lado', async () => {
  const lugares = [...Object.values(LUGARES).flat(), ...Object.values(FISICA).flat(), ...RIOS]
    .map((x) => ({ type: 'Feature', id: x.id, properties: { name: '' }, geometry: x.geometry }) as unknown as Item)
    .map((f) => ({ f, projecao: projecaoDoLugar(f) }))
    // Com menos de 125 o mapa é o .mapa-oceano, que não é cortado.
    .filter(({ projecao }) => projecao.scale() >= 125)
  const paises = (await carregarPaises('pt')).map((p) => partePrincipal(p)).map((f) => ({ f, projecao: projecaoDoPais(f) }))
  const cortados = [...lugares, ...paises].filter(({ f, projecao }) => {
    const [[x0], [x1]] = geoPath(projecao).bounds(f)
    return x0 < 40 || x1 > 260
  })
  // A Rússia perde só a ponta leste; a Antártida ocupa o quadro todo de qualquer jeito.
  expect(cortados.map(({ f }) => f.id).sort()).toEqual(['AQ', 'RU'])
}, 60000)
