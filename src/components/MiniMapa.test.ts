import { geoPath } from 'd3-geo'
import { expect, it } from 'vitest'
import { carregarPaises } from '../data/geo'
import { projecaoDoMundo } from './mapaGeometria'
import { anelDoPais, desenharTerra } from './MiniMapa'

it('mini-mapa: desenhado em fatias, o mundo sai inteiro', async () => {
  const paises = await carregarPaises('pt')
  const d = await new Promise<string>((pronto) => desenharTerra(paises, pronto))
  const caminho = geoPath(projecaoDoMundo().fitSize([109, 62], { type: 'Sphere' })).digits(1)
  expect(d === paises.map((f) => caminho(f.leve ?? f)).join('')).toBe(true)
})

it('mini-mapa: país pequeno ganha anel em volta dele, dentro do quadro; o grande não', async () => {
  const paises = await carregarPaises('pt')
  const anel = (id: string) => anelDoPais(paises.find((f) => f.id === id)!)
  for (const id of ['BR', 'CA', 'AU']) expect(anel(id), id).toBeUndefined()
  // Finos e compridos.
  for (const id of ['CL', 'NO']) expect(anel(id), id).toBeDefined()
  // Portugal: no continente, não puxado pelos Açores.
  const [x, y] = projecaoDoMundo().fitSize([109, 62], { type: 'Sphere' })([-8, 39.6])!
  expect(Math.hypot(anel('PT')![0] - x, anel('PT')![1] - y)).toBeLessThan(1)
  for (const f of paises) {
    const a = anelDoPais(f)
    if (a) expect(a[0] >= 7.5 && a[0] <= 101.5 && a[1] >= 7.5 && a[1] <= 54.5, f.id).toBe(true)
  }
})
