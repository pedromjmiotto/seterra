import { beforeAll, describe, expect, it } from 'vitest'
import { geoPath } from 'd3-geo'
import { carregarEstadosLonLat, carregarPaises, type Item } from '../data/geo'
import { QUIZZES } from '../data/quizzes'
import { ajustarVolta, enquadrarMapa } from './mapaGeometria'

let paises: Item[]
let estados: Item[]

beforeAll(async () => {
  paises = await carregarPaises('pt')
  estados = await carregarEstadosLonLat('pt')
})

// Itens de um quiz, na ordem do próprio quiz.
function itensDe(quizId: string, fonte: Item[]): Item[] {
  const ids = QUIZZES.find((q) => q.id === quizId)!.itens
  return ids.map((id) => fonte.find((f) => f.id === id)).filter((f): f is Item => !!f)
}

describe('quiz de continente: tudo dentro da área, arraste limitado a ela', () => {
  for (const quizId of ['europa', 'america']) {
    it(`${quizId}: cada país inteiro dentro do viewBox`, () => {
      const itens = itensDe(quizId, paises)
      const e = enquadrarMapa(itens, 'continente')
      const caminho = geoPath(e.projecao)
      for (const f of itens) {
        const [[x0, y0], [x1, y1]] = caminho.bounds(f)
        expect(x0, f.properties.name).toBeGreaterThanOrEqual(-0.5)
        expect(y0, f.properties.name).toBeGreaterThanOrEqual(-0.5)
        expect(x1, f.properties.name).toBeLessThanOrEqual(e.vbW + 0.5)
        expect(y1, f.properties.name).toBeLessThanOrEqual(e.vbH + 0.5)
      }
    })

    it(`${quizId}: o limite de arraste é a própria área do viewBox`, () => {
      const e = enquadrarMapa(itensDe(quizId, paises), 'continente')
      expect(e.limites).toEqual([
        [0, 0],
        [e.vbW, e.vbH],
      ])
    })

    it(`${quizId}: o quiz ocupa a tela, não um canto dela`, () => {
      const itens = itensDe(quizId, paises)
      const e = enquadrarMapa(itens, 'continente')
      const caminho = geoPath(e.projecao)
      let area = 0
      for (const f of itens) {
        const [[x0, y0], [x1, y1]] = caminho.bounds(f)
        area = Math.max(area, (x1 - x0) * (y1 - y0))
      }
      // Pelo menos um país ocupa uma parte visível do quadro, não um ponto.
      expect(area).toBeGreaterThan(1)
      expect(e.vbW).toBeGreaterThan(50)
      expect(e.vbH).toBeGreaterThan(50)
    })
  }
})

describe('mapa-múndi: repete a cada volta', () => {
  it('a volta do globo tem largura positiva', () => {
    const e = enquadrarMapa(paises, 'mundo')
    expect(e.periodo).toBeGreaterThan(0)
    expect(e.limites).toEqual([
      [0, 0],
      [960, 600],
    ])
  })
})

describe('estados dos EUA: sem repetição horizontal', () => {
  it('projeção Albers não repete a cada volta', () => {
    expect(enquadrarMapa(estados, 'eua').periodo).toBe(0)
  })
})

describe('EUA: Alasca no lugar verdadeiro e Havaí num quadro', () => {
  it('cabe tudo na tela, com o Alasca a noroeste e o quadro a sudoeste', () => {
    const e = enquadrarMapa(estados, 'eua')
    const [x, y, w, h] = e.quadros![0].caixa
    expect(x).toBeGreaterThanOrEqual(0)
    expect(y + h).toBeLessThanOrEqual(e.vbH)
    const centro = (id: string) => geoPath(e.projecao).centroid(estados.find((f) => f.id === id)!)
    const california = centro('06')
    const alasca = centro('02')
    expect(alasca[0]).toBeLessThan(california[0])
    expect(alasca[1]).toBeLessThan(california[1])
    const [[hx0, hy0], [hx1, hy1]] = geoPath(e.quadros![0].projecao).bounds(estados.find((f) => f.id === '15')!)
    expect(hx0).toBeGreaterThan(x)
    expect(hx1).toBeLessThan(x + w)
    expect(hy0).toBeGreaterThan(y)
    expect(hy1).toBeLessThan(y + h)
    expect(x + w / 2).toBeLessThan(california[0])
  })
})

describe('ajustarVolta: o desenho repetido fica igual a cada volta', () => {
  it('desloca para dentro de uma volta, de forma periódica', () => {
    const periodo = 900
    for (const k of [1, 2.5, 8]) {
      for (const x of [-7000, -1200, -1, 0, 300, 2400]) {
        const volta = periodo * k
        const base = ajustarVolta(x, periodo, k)
        expect(base).toBeLessThanOrEqual(0)
        expect(base).toBeGreaterThan(-volta - 1e-9)
        expect(ajustarVolta(x + volta, periodo, k)).toBeCloseTo(base, 6)
      }
    }
  })

  it('sem repetição (período 0), mantém o valor', () => {
    expect(ajustarVolta(-123, 0, 2)).toBe(-123)
  })
})

it('Portugal: Açores e Madeira em quadros próprios, dentro do mapa e sem cobrir o continente', () => {
  const caixa = (x: number, y: number): Item['geometry'] => ({ type: 'Polygon', coordinates: [[[x, y], [x, y + 2], [x + 2, y + 2], [x + 2, y], [x, y]]] })
  const itens: Item[] = [
    { type: 'Feature', id: 'PRT-1', properties: { name: 'continente' }, geometry: caixa(-9, 38) },
    { type: 'Feature', id: 'PRT-735', properties: { name: 'Açores' }, geometry: caixa(-29, 37) },
    { type: 'Feature', id: 'PRT-736', properties: { name: 'Madeira' }, geometry: caixa(-17, 31) },
  ]
  const e = enquadrarMapa(itens, 'continente')
  const [, [, fundo]] = geoPath(e.projecao).bounds(itens[0])
  expect(e.quadros!.map((q) => q.id)).toEqual(['PRT-735', 'PRT-736'])
  for (const q of e.quadros!) {
    const [x, y, w, h] = q.caixa
    expect(x).toBeGreaterThanOrEqual(0)
    expect(x + w).toBeLessThanOrEqual(e.vbW)
    expect(y).toBeGreaterThan(fundo)
    expect(y + h).toBeLessThanOrEqual(e.vbH)
  }
})
