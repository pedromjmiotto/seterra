import { describe, expect, it } from 'vitest'
import LUGARES from '../data/lugares.json'

describe('lugares do mapa (Natural Earth)', () => {
  it('cada grupo tem itens com nome em português e forma', () => {
    for (const [grupo, itens] of Object.entries(LUGARES)) {
      expect(itens.length, grupo).toBeGreaterThan(0)
      for (const x of itens) {
        expect(x.pt, grupo).toBeTruthy()
        expect(x.geometry.type, grupo).toMatch(/Polygon/)
      }
    }
  })
  it('golfos e lagos têm nome traduzido e nenhum lago se repete', () => {
    const bengala = LUGARES.golfos.find((x) => x.en === 'Bay of Bengal') as { pt: string; de?: string } | undefined
    expect(bengala).toMatchObject({ pt: 'Golfo de Bengala', de: 'Golf von Bengalen' })
    expect(LUGARES.golfos.filter((x) => x.pt !== x.en).length).toBeGreaterThan(30)
    const lagos = LUGARES.lagos.map((x) => x.pt.replace(/^Lago /, ''))
    expect(lagos).toEqual(expect.arrayContaining(['Vitória', 'Titicaca', 'Baikal', 'Chade']))
    expect(new Set(lagos).size).toBe(lagos.length)
  })
})

import CAPITAIS from '../data/capitaisRegioes.json'
import BANDEIRAS_REG from '../data/bandeirasRegioes.json'

describe('capitais e bandeiras de regiões', () => {
  it('cada região tem capital e nome em português', () => {
    for (const [pais, lista] of Object.entries(CAPITAIS)) {
      expect(lista.length, pais).toBeGreaterThan(0)
      for (const x of lista) expect(x.capital.pt && x.regiao.pt, pais).toBeTruthy()
    }
  })
  it('cada bandeira tem arquivo de país CA ou IT', () => {
    expect(BANDEIRAS_REG.every((x) => ['CA', 'IT'].includes(x.pais) && x.pt)).toBe(true)
  })
})

import QUIZ_PAISES from '../data/quizPaises.json'
import RELIGIAO from '../data/religiaoMajoritaria.json'

describe('dados de países dos quizzes 224 a 231', () => {
  it('cada país com forma de governo tem só valores com nome em português', () => {
    const comGoverno = QUIZ_PAISES.filter((p) => p.governo.length)
    expect(comGoverno.length).toBeGreaterThan(100)
    expect(comGoverno.every((p) => p.governo.every((g) => g.trim().length > 0))).toBe(true)
  })
  it('a religião majoritária tem percentual entre 0 e 100', () => {
    expect(RELIGIAO.every((r) => r.percentual >= 0 && r.percentual <= 100 && r.pt)).toBe(true)
  })
})

import IDIOMAS_PAISES from '../data/paisesIdiomas.json'

describe('fronteiras e idiomas (countries.json)', () => {
  it('cada país tem contagem de fronteiras e lista de idiomas', () => {
    expect(IDIOMAS_PAISES.length).toBeGreaterThan(200)
    expect(IDIOMAS_PAISES.every((p) => p.fronteiras >= 0 && Array.isArray(p.idiomas))).toBe(true)
    expect(IDIOMAS_PAISES.find((p) => p.cca2 === 'BR')?.idiomas).toContain('por')
  })
})

import FUSOS from '../data/fusosPaises.json'

describe('fusos horários (IANA)', () => {
  it('Rússia tem 11 deslocamentos e o Brasil tem 4', () => {
    expect(FUSOS.find((p) => p.cca2 === 'RU')?.fusos).toBe(11)
    expect(FUSOS.find((p) => p.cca2 === 'BR')?.fusos).toBe(4)
  })
})
