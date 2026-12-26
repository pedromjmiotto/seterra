import type { FeatureCollection } from 'geojson'
import type { GeometryCollection, Topology } from 'topojson-specification'
import { feature } from 'topojson-client'
import mundo from 'world-atlas/countries-50m.json'
import { geoBounds, geoContains } from 'd3-geo'
import { beforeAll, describe, expect, it } from 'vitest'
import { geoPath } from 'd3-geo'
import { carregarEstadosLonLat, carregarPaises, type Item } from '../data/geo'
import { QUIZZES } from '../data/quizzes'
import ec from '../data/estadosAmerica/EC.json'
import fm from '../data/estadosAmerica/FM.json'
import nz from '../data/estadosAmerica/NZ.json'
import tw from '../data/estadosAmerica/TW.json'
import ag from '../data/estadosAmerica/AG.json'
import fj from '../data/estadosAmerica/FJ.json'
import mu from '../data/estadosAmerica/MU.json'
import pw from '../data/estadosAmerica/PW.json'
import gq from '../data/estadosAmerica/GQ.json'
import es from '../data/estadosAmerica/ES.json'
import jp from '../data/estadosAmerica/JP.json'
import no from '../data/estadosAmerica/NO.json'
import to from '../data/estadosAmerica/TO.json'
import gd from '../data/estadosAmerica/GD.json'
import st from '../data/estadosAmerica/ST.json'
import ki from '../data/estadosAmerica/KI.json'
import pt from '../data/estadosAmerica/PT.json'
import sc from '../data/estadosAmerica/SC.json'
import { caberNaFaixa, ajustarVolta, alcanceLateral, alvoPerto, alvosSob, caixaComPontos, caixaEmGraus, cobrirPolos, enquadrarMapa, prenderNoQuiz, larguraDoQuiz, meioDoQuiz, prenderNosPolos, quemFoiTocado, subirDosBotoes, vizinhaColada, unirCaixas } from './mapaGeometria'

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

it('caixa em graus: igual à do d3, com folga de meio grau, também em quem cruza a linha de data', () => {
  for (const f of paises) {
    const nossa = caixaEmGraus(f).flat()
    // Fiji: o d3 dá a volta ao mundo (-180 a 180), e Samoa deixava de contar como ilha isolada.
    const certa = f.id === 'FJ' ? [[174.6, -21.7], [-178.2, -12.5]] : geoBounds(f)
    certa.flat().forEach((v, i) => expect(Math.abs(v - nossa[i]), f.properties.name).toBeLessThan(0.5))
  }
})

describe('toque em ilhota', () => {
  const alvos = [{ id: 'A', cx: 10, cy: 10 }, { id: 'B', cx: 20, cy: 10 }]

  it('vale a mais perto, só dentro do raio', () => {
    expect(alvoPerto(alvos, [14, 10], 12, 0)).toBe('A')
    expect(alvoPerto(alvos, [16, 10], 12, 0)).toBe('B')
    expect(alvoPerto(alvos, [10, 23], 12, 0)).toBeUndefined()
  })

  it('vale também nas cópias do mundo, dos dois lados', () => {
    expect(alvoPerto(alvos, [212, 10], 5, 200)).toBe('A')
    expect(alvoPerto(alvos, [-381, 10], 5, 200)).toBe('B')
    expect(alvoPerto(alvos, [212, 10], 5, 0)).toBeUndefined()
  })

  it('cidade colada em outra sem resposta pede para aproximar; sozinha, não', () => {
    const cidades = [{ id: 'A', cx: 10, cy: 10 }, { id: 'B', cx: 14, cy: 10 }, { id: 'C', cx: 90, cy: 10 }]
    expect(vizinhaColada(cidades, cidades, 'A', 8)).toEqual({ fator: 5 })
    // A tocada já foi respondida, mas a colada não: aproxima, senão o toque seria ignorado para sempre.
    expect(vizinhaColada(cidades, [cidades[1]], 'A', 8)).toEqual({ fator: 5 })
    expect(vizinhaColada(cidades, [cidades[0]], 'A', 8)).toBeUndefined()
    expect(vizinhaColada(cidades, cidades, 'C', 8)).toBeUndefined()
    expect(vizinhaColada(cidades, cidades, 'D', 8)).toBeUndefined()
    const juntas = [cidades[0], { id: 'E', cx: 10, cy: 10 }]
    expect(vizinhaColada(juntas, juntas, 'A', 8)).toEqual({ fator: 20 })
  })

  it('perto de uma ilhota, o país debaixo do dedo também vale', () => {
    expect(quemFoiTocado(alvos, [10, 18], 12, 0, 'GRANDE')).toEqual(['GRANDE', ['A', 'GRANDE']])
    expect(quemFoiTocado(alvos, [10, 13], 12, 0, 'GRANDE')).toEqual(['A', ['A', 'GRANDE']])
    expect(quemFoiTocado(alvos, [10, 13], 12, 0)).toEqual(['A'])
    expect(quemFoiTocado(alvos, [10, 40], 12, 0, 'GRANDE')).toBeUndefined()
  })

  it('todas as ilhotas debaixo do dedo contam, também na cópia do mundo', () => {
    const vizinhas = [{ id: 'SG', cx: 10, cy: 10 }, { id: 'ID', cx: 12, cy: 10 }, { id: 'MY', cx: 30, cy: 10 }]
    expect(alvosSob(vizinhas, [13, 10], 4, 0)).toEqual(['SG', 'ID'])
    expect(alvosSob(vizinhas, [113, 10], 4, 100)).toEqual(['SG', 'ID'])
  })
})

describe('mundo sem mar além dos polos', () => {
  it.each([['celular', [360, 656], [42, 740]], ['tablet', [768, 940], [42, 1024]], ['computador', [1280, 592], [-2, 676]], ['tela larga', [2560, 900], [0, 980]]] as const)('%s: polo Norte no topo e Sul na base', (_, [w, h], [topo, base]) => {
    const [vbW, vbH, norte, sul] = [960, 480, 12, 470]
    const c = cobrirPolos([vbW, vbH], [w, h], [topo, base], [norte, sul])
    const escala = Math.min(w / vbW, h / vbH)
    const naTela = (y: number) => h / 2 + (c.y + y * c.k - vbH / 2) * escala
    expect(naTela(norte)).toBeCloseTo(topo)
    expect(naTela(sul)).toBeCloseTo(base)
  })

  it('continente: anda só o que falta, e o mapa baixo demais encosta no topo', () => {
    // Polos em 0 e 100, tela de 0 a 50 e zoom 1: a posição vai de -50 a 0.
    expect(prenderNosPolos(-20, 1, [0, 50], [0, 100])).toBe(-20)
    expect(prenderNosPolos(30, 1, [0, 50], [0, 100])).toBe(0)
    expect(prenderNosPolos(-90, 1, [0, 50], [0, 100])).toBe(-50)
    expect(prenderNosPolos(-20, 1, [0, 150], [0, 100])).toBe(0)
  })
})

describe('largura que tem de caber na tela ao abrir', () => {
  // [oeste, leste] do quiz e do país, no mesmo desenho.
  const medir = (itens: Item[], id: string) => {
    const { projecao } = enquadrarMapa(itens, 'continente')
    return [larguraDoQuiz(itens, projecao), larguraDoQuiz(itens.filter((f) => f.id === id), projecao)]
  }

  it('Europa: Portugal, Espanha, Islândia e Ucrânia cabem; a Rússia não estica a tela', () => {
    const itens = itensDe('europa', paises)
    for (const id of ['PT', 'ES', 'IS', 'UA']) {
      const [[oeste, leste], [x0, x1]] = medir(itens, id)
      expect(x0, id).toBeGreaterThanOrEqual(oeste)
      expect(x1, id).toBeLessThanOrEqual(leste)
    }
    const [[, leste], [, russia]] = medir(itens, 'RU')
    expect(russia).toBeGreaterThan(leste)
  })

  it('América Central: o México é grande, mas cabe inteiro', () => {
    const itens = paises.filter((f) => ['MX', 'GT', 'BZ', 'HN', 'SV', 'NI', 'CR', 'PA', 'CU', 'HT', 'DO', 'JM', 'BB', 'TT'].includes(String(f.id)))
    const [[oeste], [mexico]] = medir(itens, 'MX')
    expect(mexico).toBeGreaterThanOrEqual(oeste)
  })
})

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
  it('cantos retos: a largura é a mesma em toda latitude, e o caminho de volta acha o lugar', () => {
    const { projecao } = enquadrarMapa(paises, 'mundo')
    const lon = -projecao.rotate()[0]
    const largura = (lat: number) => projecao([lon + 179, lat])![0] - projecao([lon - 179, lat])![0]
    for (const lat of [-90, -60, 0, 35, 80, 90]) {
      expect(largura(lat)).toBeCloseTo(largura(0))
      const volta = projecao.invert!(projecao([lon + 40, lat])!)!
      expect(Math.hypot(((volta[0] - lon - 40 + 540) % 360) - 180, volta[1] - lat), String(lat)).toBeLessThan(1e-4)
    }
  })

  it('a volta do globo tem largura positiva', () => {
    const e = enquadrarMapa(paises, 'mundo')
    expect(e.periodo).toBeGreaterThan(0)
    // A área do mapa é só a faixa do desenho: a mesma borda fina nos dois polos, sem mar acima e abaixo.
    const [norte, sul] = [90, -90].map((lat) => e.projecao([0, lat])![1])
    expect(norte).toBeLessThan(60)
    expect(e.vbH - sul).toBeCloseTo(norte)
    expect(e.limites).toEqual([
      [0, 0],
      [e.vbW, e.vbH],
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

it('quadros das ilhas: sobre o mar, sem cobrir uns aos outros, na direção verdadeira', () => {
  const terra = feature(mundo as unknown as Topology, (mundo as unknown as Topology).objects.land as GeometryCollection) as FeatureCollection
  for (const [pais, ilhas] of [[es, ['ES-R-Canary Is.']], [pt, ['PRT-735', 'PRT-736']], [ec, ['ECU-1270']], [sc, ['SYC-5197', 'SYC-5204', 'SYC-5211', 'SYC-5212']], [gq, ['GNQ-1467']], [jp, ['JPN-3502']], [no, ['NOR-901']], [to, ['TON-4947']], [gd, ['GRD-5069']], [st, ['STP-4862']], [fm, ['FSM-4943']], [tw, ['TWN-3415']], [mu, ['MUS-5180', 'MUS-5194']], [pw, ['PLW-5247', 'PLW-5259']], [ag, ['ATG-5091', 'ATG-5092']], [fj, ['FJI-2658']], [nz, ['NZL-5470', 'NZL-5471', 'NZL-5477', 'NZL-5478', 'NZL-5479']]] as const) {
    const dados = pais as unknown as { estados: { id: string; geo: Item }[] }
    const itens: Item[] = dados.estados.map((e) => ({ type: 'Feature', id: e.id, properties: { name: e.id }, geometry: e.geo.geometry }))
    const e = enquadrarMapa(itens, 'continente')
    const [[x0, y0], [x1, y1]] = geoPath(e.projecao).bounds({ type: 'FeatureCollection', features: itens.filter((f) => !(ilhas as readonly string[]).includes(f.id)) })
    // Os Açores não espremem mais os distritos de Portugal num canto.
    if (pais === pt) expect((x1 - x0) / e.vbW).toBeGreaterThan(0.3)
    expect(e.quadros!.flatMap((q) => q.ids).sort()).toEqual([...ilhas].sort())
    // Mahé, com 23 dos 26 distritos de Seicheles, ocupa boa parte do mapa.
    if (pais === sc) expect((y1 - y0) / e.vbH).toBeGreaterThan(0.45)
    for (const q of e.quadros!) {
      const [x, y, w, h] = q.caixa
      const id = q.ids[0]
      // As da Nova Zelândia ficam em volta do país, as de Maurício, ao norte e a nordeste, e Barbuda e Rotuma, ao norte; as outras, a oeste, e as do sul (Canárias, Madeira, Ilhas Exteriores, Annobón) também abaixo do meio dele.
      if (pais !== nz && pais !== mu && pais !== fj && id !== 'ATG-5091' && !['SYC-5204', 'JPN-3502', 'NOR-901', 'TON-4947', 'GRD-5069', 'STP-4862'].includes(id)) expect(x + w / 2).toBeLessThan(x0 + w / 2)
      if (!['PRT-735', 'ECU-1270', 'FSM-4943', 'TWN-3415', 'NZL-5470', 'NZL-5471', 'MUS-5180', 'MUS-5194', 'PLW-5247', 'PLW-5259', 'ATG-5091', 'FJI-2658', 'SYC-5204', 'NOR-901', 'TON-4947', 'GRD-5069', 'STP-4862'].includes(id)) expect(y + h / 2).toBeGreaterThan((y0 + y1) / 2)
      for (let i = 0; i <= 8; i++)
        for (let k = 0; k <= 8; k++) expect(geoContains(terra, e.projecao.invert!([x + (w * i) / 8, y + (h * k) / 8])!)).toBe(false)
      for (const o of e.quadros!.filter((o) => o !== q)) {
        const [a, b, c, d] = o.caixa
        expect(x < a + c && a < x + w && y < b + d && b < y + h).toBe(false)
      }
    }
  }
}, 30000)

it('arraste para os lados: parado se o quiz coube na tela, e só até o país que ficou fora', () => {
  const tela: [number, number] = [0, 200]
  // Zoom 2 com o desenho de 100 a 200 na tela: o deslocamento é -200.
  const parado = alcanceLateral([100, 200], [110, 190])
  expect([500, -200, -900].map((x) => prenderNosPolos(x, 2, tela, parado))).toEqual([-200, -200, -200])
  // Um país vai até 250: anda para o leste até ele (com 4% de respiro), e nada para o oeste.
  const leste = alcanceLateral([100, 200], [110, 250])
  expect(prenderNosPolos(500, 2, tela, leste)).toBe(-200)
  expect(prenderNosPolos(-900, 2, tela, leste)).toBe(200 - 254 * 2)
})

it('arraste: o meio da tela não sai da caixa do quiz', () => {
  // Caixa de 100 a 300, tela com o meio em 200, zoom 2: o deslocamento vai de -400 a 0.
  expect(prenderNoQuiz(500, 2, 200, [100, 300])).toBe(0)
  expect(prenderNoQuiz(-900, 2, 200, [100, 300])).toBe(-400)
  expect(prenderNoQuiz(-150, 2, 200, [100, 300])).toBe(-150)
})

it('as medidas feitas na escala padrão batem com o desenho final', () => {
  const e = enquadrarMapa(paises, 'mundo')
  const caminho = geoPath(e.projecao)
  for (const f of paises) {
    const [[a, b], [c, d]] = unirCaixas(e.partes!.get(f)!)
    const [[x0, y0], [x1, y1]] = caminho.bounds(f)
    // Meia unidade: num mapa de quase mil, não dá para ver.
    for (const [m, v] of [[a, x0], [b, y0], [c, x1], [d, y1]]) expect(Math.abs(m - v), f.id).toBeLessThan(0.5)
  }
})

it('o mapa sobe só quando um país do quiz abre embaixo dos botões de zoom', () => {
  const botoes: [[number, number], [number, number]] = [[310, 520], [350, 640]]
  const mexico: typeof botoes = [[10, 400], [150, 560]]
  // Barbados no meio dos botões: sobe até a ilha passar deles.
  expect(subirDosBotoes([mexico, [[325, 550], [329, 555]]], botoes, 740, 110)).toBe(43)
  expect(subirDosBotoes([mexico], botoes, 740, 110)).toBe(0)
  // Botões no alto (modo digitar): o mapa fica onde está.
  expect(subirDosBotoes([mexico, [[325, 550], [329, 555]]], [[310, 30], [350, 160]], 740, 110)).toBe(0)
  // Sem espaço em cima, o topo do quiz não é cortado.
  expect(subirDosBotoes([[[10, 120], [150, 300]], [[325, 550], [329, 555]]], botoes, 740, 110)).toBe(10)
})

it('meio do quiz: país enorme e ilha longe não puxam o ponto do botão +', () => {
  const enorme: [[number, number], [number, number]] = [[0, 0], [900, 200]]
  expect(meioDoQuiz([[enorme], [[[0, 300], [10, 320]], [[0, 0], [1, 1]]], [[[0, 400], [10, 420]]]])).toBe(310)
})

it('quiz de cidades: o mapa abre com todas as cidades na tela, mesmo em ilhas distantes (Kiribati)', async () => {
  const [{ id, nome, geo, cidades }] = ki.estados
  const item = { type: 'Feature', id, properties: { name: nome }, geometry: geo.geometry } as Item
  const { projecao, vbW, vbH } = enquadrarMapa([], 'pais', [item], undefined, cidades)
  for (const c of cidades) {
    const [x, y] = projecao([c.lon, c.lat])!
    expect(x > 0 && x < vbW && y > 0 && y < vbH, c.nome).toBe(true)
  }
  // EUA: a tela é a caixa do estado, com as cidades das Aleutas (Unalaska) dentro.
  const alasca = (await carregarEstadosLonLat('pt')).filter((f) => f.id === '02')
  const semCidade = enquadrarMapa([], 'eua', alasca)
  const unalaska = { lon: -166.529041, lat: 53.910255 }
  const comCidade = enquadrarMapa([], 'eua', alasca, undefined, [unalaska])
  expect(semCidade.projecao([unalaska.lon, unalaska.lat])![0]).toBeLessThan(0)
  expect(comCidade.projecao([unalaska.lon, unalaska.lat])![0]).toBeGreaterThan(0)
  // Cidades já dentro da caixa: nada muda.
  expect(caixaComPontos([[0, 0], [10, 10]], [[[0, 0], [10, 10]], [[50, 0], [51, 1]]], [[5, 5]])).toEqual([[0, 0], [10, 10]])
})

it('no fim do quiz, a caixa cabe inteira e no meio da faixa livre, sem afastar além do mínimo', () => {
  const tela: [number, number] = [360, 740]
  const vb: [number, number] = [980, 640]
  const escala = Math.min(tela[0] / vb[0], tela[1] / vb[1])
  const naTela = (v: number, i: 0 | 1) => (v - vb[i] / 2) * escala + tela[i] / 2
  const { x, y, k } = caberNaFaixa([[400, 100], [600, 500]], vb, tela, [90, 360], 1)
  const [oeste, leste] = [400, 600].map((v) => naTela(v * k + x, 0))
  const [norte, sul] = [100, 500].map((v) => naTela(v * k + y, 1))
  expect(oeste).toBeGreaterThan(0)
  expect(leste).toBeLessThan(360)
  expect(norte).toBeGreaterThan(90)
  expect(sul).toBeLessThan(360)
  expect((oeste + leste) / 2).toBeCloseTo(180)
  expect((norte + sul) / 2).toBeCloseTo(225)
  expect(sul - norte).toBeCloseTo(270 * 0.94)
  expect(caberNaFaixa([[400, 100], [600, 500]], vb, tela, [90, 360], 5).k).toBe(5)
})
