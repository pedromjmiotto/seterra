import NOMES from './estadosAmericaNomes.json'
import { describe, expect, it } from 'vitest'
import CAPITAIS from './capitaisEstados.json'
import { CIDADES_POR_FIPS } from './cidadesEua'
import paises from './estadosAmericaPaises.json'
import { nomeEstadoAmerica } from './nomesEstadosAmerica'
import { aliasesCidades, aliasesSemTipo, semRepetidos } from '../game/dominio'
import { coladas, juntarPequenas } from '../game/pequenas'
import { iniciarDigitar, normalizar, tentar } from '../game/typeMode'
import { IDIOMAS, porIdioma } from '../i18n/idiomas'

type Arquivo = { estados: { id: string; nome: string; cidades: { nome: string; a?: string; pop: number; lat: number; lon: number }[] }[] }
const arquivos = import.meta.glob<Arquivo>('./estadosAmerica/*.json', { eager: true, import: 'default' })
const dados = { paises: Object.fromEntries(Object.entries(paises).map(([a, nome]) => [a, { nome, estados: arquivos[`./estadosAmerica/${a}.json`].estados }])) }
const estados = Object.values(dados.paises).flatMap((p) => p.estados)

describe('estados da América', () => {
  it('não repete nome de cidade dentro do estado', () => {
    for (const e of estados) expect(new Set(e.cidades.map((c) => c.nome)).size, e.nome).toBe(e.cidades.length)
  })
  it('todo quiz de cidades abre no modo digitar e aceita o nome de cada uma', () => {
    for (const p of Object.values(dados.paises))
      for (const cidades of [...p.estados.map((e) => e.cidades), juntarPequenas(p.estados)?.cidades ?? []]) {
        const itens = cidades.map((c) => ({ id: c.nome, nome: c.nome, outros: c.a ? [c.a] : [] }))
        const jogo = iniciarDigitar(itens, aliasesCidades(itens))
        for (const i of itens) expect(tentar(jogo, i.nome).id, i.nome).toBe(i.id)
      }
  }, 120_000)
  it('duas cidades do mesmo quiz nunca ficam no mesmo ponto do mapa', () => {
    const pares: string[] = []
    for (const { cidades } of [...estados, ...CIDADES_POR_FIPS.values(), ...Object.values(dados.paises).flatMap((p) => juntarPequenas(p.estados) ?? [])])
      cidades.forEach((a, i) => {
        for (const b of cidades.slice(0, i)) if (coladas(a, b)) pares.push(`${b.nome} / ${a.nome}`)
      })
    expect(pares).toEqual([])
  })
  it('cidade não tem símbolo solto no nome nem é distrito numerado de Zurique, Paris, Lyon ou Marselha', () => {
    const ruins = estados.flatMap((e) => e.cidades.map((c) => c.nome)).filter((n) => /[?#*;,[\]]|\( |^[^\p{L}]*$|^Zürich \(|^(Paris|Lyon|Marseille) \d\d/u.test(n))
    expect(ruins).toEqual([])
  })
  it('todo estado tem nome nos três idiomas, sem repetir dentro do país', () => {
    for (const idioma of ['pt', 'es', 'en'] as const)
      for (const p of Object.values(dados.paises)) {
        const nomes = p.estados.map((e) => nomeEstadoAmerica(e.id, idioma))
        expect(nomes.every(Boolean), p.nome).toBe(true)
        expect(new Set(nomes).size, `${p.nome} ${idioma}`).toBe(nomes.length)
      }
  })
  // Dois estados com o mesmo nome aceito fariam o modo digitar parar com erro.
  it('o modo digitar abre em todo país e idioma, e aceita também o nome local da região', () => {
    for (const idioma of IDIOMAS)
      for (const p of Object.values(dados.paises)) {
        const itens = p.estados.map((e) => ({ id: e.id, nome: nomeEstadoAmerica(e.id, idioma), ingles: nomeEstadoAmerica(e.id, 'en') }))
        expect(() => iniciarDigitar(itens, aliasesSemTipo(itens)), `${p.nome} ${idioma}`).not.toThrow()
      }
    const franca = dados.paises.FR.estados.map((e) => ({ id: e.id, nome: nomeEstadoAmerica(e.id, 'pt') }))
    for (const nome of ['Bretanha', 'Bretagne']) expect(tentar(iniciarDigitar(franca, aliasesSemTipo(franca)), nome).id).toBe('FR-R-Bretagne')
  })
  it('o quiz de capitais abre no modo digitar em todo país e idioma', () => {
    for (const idioma of IDIOMAS)
      for (const p of Object.values(dados.paises)) {
        const comCapital = p.estados.flatMap((e) => (e.id in CAPITAIS ? [{ id: e.id, properties: { name: porIdioma((CAPITAIS as Record<string, { pt: string; en: string; es: string }>)[e.id], idioma) as string } }] : []))
        const itens = semRepetidos(comCapital).map((i) => ({ id: i.id, nome: i.properties.name, ingles: (CAPITAIS as Record<string, { en: string }>)[i.id].en }))
        expect(() => iniciarDigitar(itens, aliasesSemTipo(itens)), `${p.nome} ${idioma}`).not.toThrow()
      }
  })
  it('o modo digitar aceita também o nome em inglês, sem roubar o de outro estado', () => {
    const itens = [{ id: 'a', nome: 'Carcóvia', ingles: 'Kharkiv' }, { id: 'b', nome: 'Córdova', ingles: 'Lima' }, { id: 'c', nome: 'Lima', ingles: 'Lima' }]
    const e = iniciarDigitar(itens, aliasesSemTipo(itens))
    expect(['Kharkiv', 'Carcovia', 'Lima'].map((n) => tentar(e, n).id)).toEqual(['a', 'a', 'c'])
  })
  // A Natural Earth trocou os nomes entre polígonos no Equador, na Eritreia e na Guiana: a capital tem que estar entre as cidades do estado.
  it('a capital fica dentro do próprio estado onde a fonte trocou os nomes', () => {
    const c = CAPITAIS as Record<string, { en: string } | undefined>
    for (const [pais, ids] of [['EC', ['ECU-1289', 'ECU-1290']], ['ER', ['ERI-1561', 'ERI-1563', 'ERI-1564']], ['GY', ['GUY-671', 'GUY-673', 'GUY-674', 'GUY-676', 'GUY-677', 'GUY-678', 'GUY-680']]] as const)
      for (const id of ids) expect(dados.paises[pais].estados.find((e) => e.id === id)!.cidades.map((x) => normalizar(x.nome)), id).toContain(normalizar(c[id]!.en))
    expect(nomeEstadoAmerica('ECU-1289', 'pt')).toBe('Tungurahua')
  })
  it('usa a forma brasileira nas capitais e nos estados', () => {
    const c = CAPITAIS as Record<string, { pt: string } | undefined>
    expect([c['IRN-3216']!.pt, c['FIN-3193']!.pt, c['DEU-1573']!.pt, c['TUN-108']!.pt]).toEqual(['Teerã', 'Helsinque', 'Stuttgart', 'Túnis'])
    expect(nomeEstadoAmerica('DEU-1601', 'pt')).toBe('Saxônia')
  })
  // O Irã renumerou os códigos ISO, e as capitais saíam trocadas.
  it('a capital é a do próprio estado onde a fonte usa código antigo', () => {
    const c = CAPITAIS as Record<string, { pt: string; en: string; es: string } | undefined>
    for (const [id, en] of [['IRN-3216', 'Tehran'], ['IRN-3238', 'Tabriz'], ['IRN-3212', 'Shiraz'], ['AFG-3413', 'Gardez'], ['RUS-2399', 'Barnaul'], ['VNM-478', 'Pleiku']]) expect(c[id]?.en, id).toBe(en)
    expect(c['RUS-2365']).toBeUndefined()
    expect(Object.values(c).flatMap((n) => Object.values(n!)).filter((n) => n.includes('('))).toEqual([])
    expect(nomeEstadoAmerica('VNM-497', 'en')).toBe('Đồng Nai')
  })
})

it('capital de estado sem o tipo do município no nome', () => {
  const c = CAPITAIS as Record<string, Record<string, string>>
  expect(['CYP-3489', 'KOR-2506', 'TWN-1177', 'EGY-1550'].map((id) => c[id].pt)).toEqual(['Limassol', 'Muan', 'Taitung', 'El-Kharga'])
  for (const [id, nomes] of Object.entries(c)) for (const n of Object.values(nomes)) expect(n, id).not.toMatch(/ (Municipality|County|Township|District)$/)
})

it('nome de estado e de capital só em alfabeto latino, sem o país colado e com inicial maiúscula', () => {
  for (const lista of [NOMES, CAPITAIS])
    for (const [id, nomes] of Object.entries(lista)) for (const [idioma, nome] of Object.entries(nomes)) {
      expect(nome, `${id} ${idioma}`).not.toMatch(/[\u0370-\u1dff]/)
      expect(nome, `${id} ${idioma}`).not.toMatch(/^\p{Ll}/u)
      expect(nome, `${id} ${idioma}`).not.toMatch(/, (Barbados|Kamerun|Botswana|Togo|Sierra Leone)$/)
    }
})

it('país de uma região só usa na região o nome do país', () => {
  expect(['KIR+00?', 'SAH+00?', 'MCO+00?'].map((id) => nomeEstadoAmerica(id, 'pt'))).toEqual(['Kiribati', 'Saara Ocidental', 'Mônaco'])
  expect(['SAH+00?', 'MCO+00?'].map((id) => nomeEstadoAmerica(id, 'fr'))).toEqual(['Sahara occidental', 'Monaco'])
})
