import { geoContains } from 'd3-geo'
import { expect, it } from 'vitest'
import { geometriasLeves } from '../components/mapaLeve'
import { carregarPaises } from './geo'

const SAARA_OESTE: [number, number] = [-13.2, 25.5]
const CRIMEIA: [number, number] = [34.2, 45.2]

it('troca o dono do Saara Ocidental e da Crimeia conforme o ponto de vista', async () => {
  for (const [vista, saara, crimeia] of [['controle', 'MA', 'RU'], ['onu', 'EH', 'UA'], ['idioma', 'EH', 'UA']] as const) {
    const paises = await carregarPaises('pt', vista)
    const dono = (p: [number, number]) => paises.filter((f) => geoContains(f, p)).map((f) => f.id)
    expect(dono(SAARA_OESTE)).toEqual([saara])
    expect(dono(CRIMEIA)).toEqual([crimeia])
  }
})

it('nenhum pedaço de terra sem código vira mar: Somalilândia, norte do Chipre e Siachen, de perto e de longe', async () => {
  for (const vista of ['onu', 'controle'] as const) {
    const paises = await carregarPaises('pt', vista)
    for (const [ponto, id] of [[[44.06, 9.56], 'SO'], [[33.4, 35.28], 'CY'], [[77, 35.5], 'IN']] as [[number, number], string][]) {
      expect(paises.filter((f) => geoContains(f, ponto)).map((f) => f.id)).toEqual([id])
      const [leve, longe] = [paises.find((f) => f.id === id)!.leve, geometriasLeves().get(id)]
      if (leve) expect(geoContains(leve, ponto), `${id} leve`).toBe(true)
      if (longe) expect(geoContains(longe, ponto), `${id} longe`).toBe(true)
    }
  }
})
