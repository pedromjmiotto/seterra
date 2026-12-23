import { expect, test } from 'vitest'
import { geoCentroid } from 'd3-geo'
import { agrupar } from '../game/grupos'
import { carregarEstadosLonLat } from './geo'
import { juntarPequenas } from '../game/pequenas'
import { ESTADOS_EN } from './geo'
import { CIDADES_POR_FIPS } from './cidadesEua'
import CAPITAIS from './capitaisEstados.json'

type Arquivo = { estados: { id: string; nome: string; geo: { geometry: GeoJSON.Geometry }; cidades: { nome: string; pop: number; lat: number; lon: number }[] }[] }
const ponto = (id: string, g: GeoJSON.Geometry) => {
  const [lon, lat] = geoCentroid(g)
  return { id, lon, lat }
}
const ARQUIVOS = import.meta.glob<Arquivo>('./estadosAmerica/*.json', { eager: true, import: 'default' })

// partesPaises.json é gerado daqui (npx vitest run partesPaises -u): quais quizzes cada país tem no modo domínio.
test('partes de cada país estão em dia com os dados', async () => {
  type Parte = { estados: boolean; total: number; capitais: boolean; cidades: string[]; grupos?: string[][]; gruposCapitais?: number[] }
  const partes: Record<string, Parte> = {}
  // Capitais de cada grupo, para o peso dele na porcentagem.
  const comGrupos = (parte: Parte, grupos: string[][], temCapital: (id: string) => boolean) => {
    if (grupos.length) Object.assign(parte, { grupos, gruposCapitais: grupos.map((g) => g.filter(temCapital).length) })
  }
  for (const [caminho, { estados }] of Object.entries(ARQUIVOS)) {
    const pais = caminho.split('/').pop()!.replace('.json', '')
    const juntas = juntarPequenas(estados)
    const nomes = estados.map((e) => (CAPITAIS as Record<string, { pt: string }>)[e.id]?.pt)
    partes[pais] = {
      estados: estados.length > 1,
      total: estados.length,
      capitais: nomes.filter((n) => n && nomes.indexOf(n) === nomes.lastIndexOf(n)).length > 1,
      cidades: [...estados.filter((e) => e.cidades.length > 0 && !juntas?.ids.includes(e.id)).map((e) => e.id), ...(juntas ? [`${pais}-pequenas`] : [])],
    }
    const unica = (id: string) => {
      const n = (CAPITAIS as Record<string, { pt: string }>)[id]?.pt
      return !!n && nomes.indexOf(n) === nomes.lastIndexOf(n)
    }
    comGrupos(partes[pais], agrupar(estados.map((e) => ponto(e.id, e.geo.geometry))), unica)
  }
  partes.US = { estados: true, total: 0, capitais: true, cidades: [...CIDADES_POR_FIPS.keys()].filter((f) => f in ESTADOS_EN).sort() }
  const eua = await carregarEstadosLonLat('pt')
  comGrupos(partes.US, agrupar(eua.map((e) => ponto(e.id, e.geometry))), (id) => id in CAPITAIS)
  partes.US.total = eua.length
  await expect(JSON.stringify(partes) + '\n').toMatchFileSnapshot('./partesPaises.json')
})

// cidadesRepetidas.json também é gerado daqui: por país, os nomes de cidade que existem em mais de um estado.
test('cidades de mesmo nome estão em dia com os dados', async () => {
  const paises: [string, { id: string; cidades: { nome: string }[] }[]][] = [
    ...Object.entries(ARQUIVOS).map(([caminho, { estados }]): [string, typeof estados] => [caminho.split('/').pop()!.replace('.json', ''), estados]),
    ['US', [...CIDADES_POR_FIPS].map(([id, { cidades }]) => ({ id, cidades })).sort((a, b) => a.id.localeCompare(b.id))],
  ]
  const repetidas: Record<string, Record<string, string[]>> = {}
  for (const [pais, estados] of paises) {
    const donos = new Map<string, Set<string>>()
    for (const e of estados) for (const c of e.cidades) donos.set(c.nome, (donos.get(c.nome) ?? new Set()).add(e.id))
    const varios = [...donos].filter(([, ids]) => ids.size > 1).map(([nome, ids]) => [nome, [...ids]])
    if (varios.length) repetidas[pais] = Object.fromEntries(varios)
  }
  await expect(JSON.stringify(repetidas) + '\n').toMatchFileSnapshot('./cidadesRepetidas.json')
})

// cidadesGrandes.json também: por país, as cidades de 300 mil habitantes ou mais, para a busca achar sem carregar os arquivos dos países.
test('cidades grandes estão em dia com os dados', async () => {
  const grandes: Record<string, string[]> = {}
  const juntar = (pais: string, cidades: { nome: string; pop: number }[]) => {
    const nomes = [...new Set(cidades.filter((c) => c.pop >= 300_000).sort((a, b) => b.pop - a.pop).map((c) => c.nome))]
    if (nomes.length) grandes[pais] = nomes
  }
  for (const [caminho, { estados }] of Object.entries(ARQUIVOS)) juntar(caminho.split('/').pop()!.replace('.json', ''), estados.flatMap((e) => e.cidades))
  juntar('US', [...CIDADES_POR_FIPS.values()].flatMap((e) => e.cidades.map((c) => ({ nome: c.nome, pop: c.populacao }))))
  await expect(JSON.stringify(grandes) + '\n').toMatchFileSnapshot('./cidadesGrandes.json')
})

test('museu, hotel, condado e distrito não contam como cidade', async () => {
  for (const [pais, estado, nome] of [['LY', '', 'Museum'], ['CN', 'Qinghai', 'Maqin County'], ['CH', 'Zürich', 'Seen (Kreis 3)'], ['RO', '', 'Bucharest metropolitan area'], ['CD', '', 'Bandundu Province'], ['LY', '', 'Village'], ['RU', '', 'MTF'], ['BG', '', 'm. Blazna']]) {
    const estados = (await import(`./estadosAmerica/${pais}.json`)).default.estados as { nome: string; cidades: { nome: string }[] }[]
    expect(estados.length, pais).toBeGreaterThan(1)
    expect(estados.filter((e) => e.nome.includes(estado)).flatMap((e) => e.cidades.map((c) => c.nome)), pais).not.toContain(nome)
  }
  // Nome começa com maiúscula, menos o prefixo zulu ("eMbalenhle"), e vem sem o resto do cadastro ("Tobruk city").
  const malEscritos = Object.values(ARQUIVOS).flatMap(({ estados }) => estados.flatMap((e) => e.cidades.map((c) => c.nome))).filter((n) => /^\p{Ll}(?!\p{Lu})| (city|village)$|^Inspección de Policía /u.test(n))
  expect(malEscritos).toEqual([])
  // Onde o estado é uma cidade só, os distritos ficam: sem eles o quiz não teria o que perguntar.
  const hungria = (await import('./estadosAmerica/HU.json')).default.estados
  expect(hungria.find((e) => e.nome === 'Budapest')!.cidades.length).toBeGreaterThan(20)
})
