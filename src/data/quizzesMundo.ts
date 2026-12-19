// Quizzes do mundo, gerados de world.json: um por sub-região, um por continente e um com o mundo inteiro.
// Centro de cada quiz vem de enquadramentos.json (scripts/dados/build-mapa.mjs). Países sem forma usam ponto na capital.
import mundo from './world.json'
import enquadramentos from './enquadramentos.json'
import semGeometria from './semGeometria.json'
import gruposRegiao from './gruposRegiao.json'
import type { Ponto } from '../components/GeoMap'
import { nomeDoPais } from './nomesPaises'

export interface QuizMundo {
  id: string
  titulo: string
  itens: string[] // ids alpha-2
  centro: [number, number]
  // Faixa de latitude do zoom inicial (só quiz de continente que pede).
  faixaLat?: [number, number]
}

export interface Continente {
  nome: string
  quiz: QuizMundo
  subregioes: QuizMundo[]
}

// Ordem de estudo pedida. Ásia 1 a 5 montada por mim: Central, Oriental, do Sul, Sudeste, Ocidental.
const ORDEM_SUBREGIOES = [
  'América do Sul',
  'América Central (incl. Caribe)',
  'América do Norte',
  'Europa Ocidental',
  'Europa Oriental',
  'África (do centro ao norte)',
  'África (do centro ao sul)',
  'Ásia Central',
  'Ásia Oriental',
  'Ásia do Sul',
  'Sudeste Asiático',
  'Ásia Ocidental',
  'Oceania',
]
const ORDEM_CONTINENTES = ['Américas', 'Europa', 'África', 'Ásia', 'Oceania']

interface Cont {
  continente: string
  subregioes: { nome: string; paises: { alpha2: string }[] }[]
}
const dados = mundo as Cont[]
const CENTROS = enquadramentos as Record<string, { centro: number[] }>
const SEM_FORMA = semGeometria as { alpha2: string; nome: string; capital: { lat: number; lon: number } }[]

// Europa abre da ponta da Itália (Sicília) até o norte da Noruega (71°N); o resto a pessoa alcança com zoom.
export const FAIXA_LAT_EUROPA: [number, number] = [36, 90]
// Faixa de latitude de cada mapa (sul, norte), calculada das partes principais dos países (sem ilhas distantes, como a Terra Adélie da França). Sul abaixo de -50 vira polo sul.
const FAIXA_LAT: Record<string, [number, number]> = {
  'cont:Europa': FAIXA_LAT_EUROPA,
  'sub:Europa Ocidental': [25, 90],
  'sub:Europa Oriental': [39, 90],
  'sub:Ásia do Sul': [1, 90],
  'sub:Ásia Ocidental': [10, 90],
  'sub:Sudeste Asiático': [-13, 90],
  'sub:Ásia Oriental': [16, 90],
  'sub:Ásia Central': [33, 90],
  'sub:África (do centro ao norte)': [-20, 90],
  'sub:África (do centro ao sul)': [-49, 90],
  'sub:América do Sul': [-90, 90],
  'sub:América Central (incl. Caribe)': [5, 90],
  'sub:América do Norte': [22, 90],
  'sub:Oceania': [-90, 90],
  'cont:Ásia': [-13, 90],
  'cont:África': [-49, 90],
  'cont:Américas': [-90, 90],
  'grupo:norte-central': [5, 90],
  'grupo:sul-caribe': [-90, 90],
  'cont:Oceania': [-90, 90],
}

const quiz = (id: string, titulo: string, chave: string, itens: string[]): QuizMundo => ({
  id,
  titulo,
  itens,
  centro: [CENTROS[chave].centro[0], CENTROS[chave].centro[1]],
  faixaLat: FAIXA_LAT[id],
})

export const QUIZ_MUNDO = quiz(
  'mundo',
  'Mundo inteiro',
  'Mundo inteiro',
  dados.flatMap((c) => c.subregioes.flatMap((s) => s.paises.map((p) => p.alpha2))),
)

export const CONTINENTES: Continente[] = ORDEM_CONTINENTES.map((nome) => {
  const cont = dados.find((c) => c.continente === nome)!
  const subregioes = ORDEM_SUBREGIOES.flatMap((s) => {
    const sub = cont.subregioes.find((x) => x.nome === s)
    return sub ? [quiz(`sub:${s}`, s, s, sub.paises.map((p) => p.alpha2))] : []
  })
  return {
    nome,
    quiz: quiz(`cont:${nome}`, nome, nome, subregioes.flatMap((s) => s.itens)),
    subregioes,
  }
})

// Américas em dois quizzes de países, pelos grupos de gruposRegiao.json (1 = norte e centro; 2 e 3 = sul e Caribe).
const GRUPO_REGIAO = gruposRegiao as Record<string, number>
const doGrupos = (...g: number[]) => Object.keys(GRUPO_REGIAO).filter((a) => g.includes(GRUPO_REGIAO[a]))
export const QUIZZES_AMERICAS: QuizMundo[] = [
  quiz('grupo:norte-central', 'América do Norte e Central', 'Américas', doGrupos(1)),
  quiz('grupo:sul-caribe', 'América do Sul e Caribe', 'Américas', doGrupos(2, 3)),
]

// Pontos de capital para os países sem forma no countries-50m que pertencem ao quiz.
export function pontosDe(q: QuizMundo): Ponto[] {
  return SEM_FORMA.filter((p) => q.itens.includes(p.alpha2)).map((p) => ({
    id: p.alpha2,
    nome: nomeDoPais(p.alpha2, p.nome),
    lon: p.capital.lon,
    lat: p.capital.lat,
  }))
}
