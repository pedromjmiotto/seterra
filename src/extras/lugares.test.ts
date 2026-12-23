import { describe, expect, it } from 'vitest'
import LUGARES from '../data/lugares.json'
import CARIBE from '../data/ilhasCaribe.json'
import GREGAS from '../data/ilhasGregas.json'
import PACIFICO from '../data/ilhasPacifico.json'
import FISICA from '../data/fisica.json'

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
  it('o lago Alberto tem o vizinho Vitória entre as opções erradas', () => {
    // Sorteia até achar (média de 36 rodadas; 400 sem achar é menos de 1 em 50 mil).
    const achou = () => montar('lagos', new Map()).some((p) => ['Lago Alberto', 'Lago Vitória'].every((n) => p.opcoes.some((o) => o.rotulo === n)) && p.opcoes.find((o) => o.id === p.certo)?.rotulo === 'Lago Alberto')
    expect(Array.from({ length: 400 }).some(achou)).toBe(true)
  }, 30000)
  it('cordilheiras e penínsulas ficam só com as conhecidas', () => {
    const nomes = (g: 'cordilheiras' | 'penisulas') => LUGARES[g].filter((x) => !('raro' in x)).map((x) => x.en)
    expect(nomes('cordilheiras')).toEqual(expect.arrayContaining(['Apennines', 'Serra da Mantiqueira', 'Aravalli Range']))
    expect(nomes('cordilheiras')).not.toContain('Yam-Alin Range')
    // Nenhuma cordilheira em dois pedaços; Serra Nevada são duas de verdade, na Espanha e na Califórnia.
    expect(nomes('cordilheiras').filter((n, i, todas) => todas.indexOf(n) !== i)).toEqual(['Sierra Nevada'])
    expect(nomes('cordilheiras')).not.toContain('Vatnajökull')
    expect(FISICA.montanhas.find((x) => x.en === 'Wuyi Mountains')?.pt).toBe('Montes Wuyi')
    expect(nomes('penisulas').length).toBeGreaterThan(30)
    expect(nomes('penisulas')).toEqual(expect.arrayContaining(['Iberian Peninsula', 'Anatolia', 'Jutland', 'Brittany']))
    expect(nomes('penisulas').filter((n) => n.startsWith('Cape ') && !n.endsWith('Peninsula'))).toEqual([])
    expect(FISICA.desertos.filter((x) => 'raro' in x).map((x) => x.pt)).toEqual(expect.arrayContaining(['Deserto de Murzuq']))
    expect(FISICA.desertos.filter((x) => !('raro' in x)).map((x) => x.pt)).toEqual(expect.arrayContaining(['Deserto do Saara', 'Deserto de Atacama']))
  })
  it('ilhas gregas: as famosas, com contorno e nome traduzido', () => {
    expect(GREGAS.map((x) => x.pt)).toEqual(expect.arrayContaining(['Creta', 'Rodes', 'Corfu', 'Santorini', 'Míconos', 'Lemnos']))
    expect(new Set(GREGAS.map((x) => x.pt)).size).toBe(GREGAS.length)
    expect(GREGAS.find((x) => x.en === 'Corfu')).toMatchObject({ fr: 'Corfou', es: 'Corfú' })
    for (const x of GREGAS) for (const n of [x.pt, x.en, x.es]) expect(n).not.toMatch(/^(Ilha|Isla) | Island$/)
  })
  it('ilhas do Caribe: as conhecidas, cada uma com o próprio contorno', () => {
    expect(CARIBE.map((x) => x.en)).toEqual(expect.arrayContaining(['Cuba', 'Puerto Rico', 'Barbados', 'Aruba', 'Martinique', 'Tobago']))
    expect(CARIBE.length).toBeGreaterThan(25)
    for (const c of [(x: (typeof CARIBE)[number]) => x.pt, (x: (typeof CARIBE)[number]) => x.en, (x: (typeof CARIBE)[number]) => JSON.stringify(x.geometry)]) expect(new Set(CARIBE.map(c)).size).toBe(CARIBE.length)
  })
  it('ilhas do Pacífico: as conhecidas viram pergunta, e as outras só aparecem no mapa', () => {
    const nomes = PACIFICO.filter((x) => !('raro' in x)).map((x) => x.pt)
    expect(nomes).toEqual(expect.arrayContaining(['Taiti', 'Ilha de Páscoa', 'Guam', 'Bora Bora', 'Ilha do Havaí', 'Vanua Levu', 'Tarawa']))
    expect(nomes).not.toContain('Nukufetau')
    expect(new Set(nomes).size).toBe(nomes.length)
  })
  it('lago pouco conhecido fica no mapa, mas não vira pergunta', () => {
    const raros = new Set(LUGARES.lagos.filter((x) => 'raro' in x).map((x) => x.id))
    expect(LUGARES.lagos.length - raros.size).toBeGreaterThan(80)
    expect(LUGARES.lagos.filter((x) => ['Baikal', 'Titicaca', 'Eyre North'].includes(x.en)).some((x) => raros.has(x.id))).toBe(false)
    for (let i = 0; i < 20; i++) for (const p of montar('lagos', new Map())) for (const o of p.opcoes) expect(raros.has(o.id)).toBe(false)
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

import { montar } from './Extras'
import IDIOMAS_PAISES from '../data/paisesIdiomas.json'

import FICHAS from '../data/fichasPaises.json'
import NOMES_LINGUAS from '../data/nomesLinguas.json'

describe('fronteiras e idiomas (countries.json)', () => {
  it('todo idioma da ficha tem nome em português', () => {
    const semNome = Object.values(FICHAS).flatMap((f) => (f.idiomas as string[][]).map(([c]) => c)).filter((c) => !(NOMES_LINGUAS as Record<string, { pt?: string }>)[c]?.pt)
    // Barwe (Zimbábue) não tem nome em português na Wikidata: usa o inglês.
    expect(semNome).toEqual(['bwg'])
  })
  it('cada país tem contagem de fronteiras e lista de idiomas', () => {
    expect(IDIOMAS_PAISES.length).toBeGreaterThan(200)
    expect(IDIOMAS_PAISES.every((p) => p.fronteiras >= 0 && Array.isArray(p.idiomas))).toBe(true)
    expect(IDIOMAS_PAISES.find((p) => p.cca2 === 'BR')?.idiomas).toContain('por')
  })
  it('idioma que só uma fonte traz não decide pergunta', () => {
    const de = (a: string) => IDIOMAS_PAISES.find((p) => p.cca2 === a)!
    // Mali, Burkina Faso e Níger tiraram o francês da lista de oficiais; countries.json ainda o traz.
    // Patoá não é oficial, e as duas escritas do norueguês são um idioma só.
    expect([de('JM').idiomas, de('NO').idiomas]).toEqual([['eng'], ['nor', 'smi']])
    for (const a of ['ML', 'BF', 'NE']) expect(de(a).duvida).toContain('fra')
    expect(de('SG').idiomas).toContain('zho')
    for (const a of ['AT', 'CH']) expect(de(a).idiomas).toContain('deu')
    expect(de('GR').idiomas).toEqual(['ell'])
    for (const p of IDIOMAS_PAISES) expect(p.duvida.filter((c) => p.idiomas.includes(c)), p.cca2).toEqual([])
    for (const tipo of ['idiomaPor', 'idiomaFra', 'idiomaAra', 'idiomaSpa', 'doisIdiomas', 'maisDeTresIdiomas'] as const) {
      const codigo = { idiomaPor: 'por', idiomaFra: 'fra', idiomaAra: 'ara', idiomaSpa: 'spa', doisIdiomas: '', maisDeTresIdiomas: '' }[tipo]
      for (let i = 0; i < 30; i++) {
        const rodada = montar(tipo, new Map())
        expect(rodada, tipo).toHaveLength(10)
        for (const q of rodada) if (codigo) expect(de(q.sobre![0]).duvida, q.texto).not.toContain(codigo)
      }
    }
  })
})

import FUSOS from '../data/fusosPaises.json'

describe('fusos horários (IANA)', () => {
  it('Rússia tem 11 deslocamentos e o Brasil tem 4', () => {
    expect(FUSOS.find((p) => p.cca2 === 'RU')?.fusos).toBe(11)
    expect(FUSOS.find((p) => p.cca2 === 'BR')?.fusos).toBe(4)
  })
})
