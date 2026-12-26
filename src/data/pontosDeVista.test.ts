import { geoContains } from 'd3-geo'
import type { MultiPolygon } from 'geojson'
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

it('nenhum pedaço de terra sem código vira mar: Somalilândia, norte do Chipre e Siachen, de perto e de longe', async () => {
  for (const vista of ['onu', 'controle'] as const) {
    const paises = await carregarPaises('pt', vista)
    for (const [ponto, id] of [[[44.06, 9.56], 'SO'], [[33.4, 35.28], 'CY'], [[77, 35.5], 'IN']] as [[number, number], string][]) {
      expect(paises.filter((f) => geoContains(f, ponto)).map((f) => f.id)).toEqual([id])
      const { leve } = paises.find((f) => f.id === id)!
      if (leve) expect(geoContains(leve, ponto), `${id} leve`).toBe(true)
    }
  }
})

it('a fronteira é uma linha só: os dois países usam os mesmos pontos, de perto e de longe', async () => {
  const paises = await carregarPaises('pt', 'onu')
  for (const campo of ['geometry', 'leve'] as const) {
    const pontos = (id: string) => new Set((paises.find((f) => f.id === id)![campo] as MultiPolygon).coordinates.flat(3).join().match(/[^,]+,[^,]+/g))
    for (const [a, b] of ['UA-RU', 'UA-BY', 'UA-PL', 'UA-MD', 'MA-DZ', 'MA-EH', 'EH-MR', 'IN-PK', 'IN-CN', 'IN-BD', 'KZ-RU'].map((p) => p.split('-'))) {
      const doVizinho = pontos(b)
      expect([...pontos(a)].filter((p) => doVizinho.has(p)).length, `${a}-${b} ${campo}`).toBeGreaterThan(1)
    }
  }
})
