import { geoNaturalEarth1, geoPath } from 'd3-geo'
import { expect, it } from 'vitest'
import { carregarPaises } from '../data/geo'
import { semCorte } from './mapaGeometria'

it('pular o corte dá o mesmo desenho e a mesma caixa, em qualquer centro, e quem cruza o corte continua cortado', async () => {
  const paises = await carregarPaises('pt')
  let pulados = 0
  for (const lon of [0, 11, 100, 178, -90]) {
    const projecao = geoNaturalEarth1().rotate([-lon, 0])
    const [caminho, normal] = [geoPath(projecao), geoPath(geoNaturalEarth1().rotate([-lon, 0]))]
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
