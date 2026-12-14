import { geoContains } from 'd3-geo'
import { expect, it } from 'vitest'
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
