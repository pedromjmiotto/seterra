// Quizzes do mundo, gerados de world.json: um por sub-região, um por continente e um com o mundo inteiro.
// Centro de cada quiz vem de enquadramentos.json (scripts/build-mapa.mjs). Países sem forma usam ponto na capital.
import mundo from './world.json'
import enquadramentos from './enquadramentos.json'
import semGeometria from './semGeometria.json'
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
export const FAIXA_LAT_EUROPA: [number, number] = [36, 72]
const FAIXA_LAT: Record<string, [number, number]> = { 'cont:Europa': FAIXA_LAT_EUROPA }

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

// Pontos de capital para os países sem forma no countries-50m que pertencem ao quiz.
export function pontosDe(q: QuizMundo): Ponto[] {
  return SEM_FORMA.filter((p) => q.itens.includes(p.alpha2)).map((p) => ({
    id: p.alpha2,
    nome: nomeDoPais(p.alpha2, p.nome),
    lon: p.capital.lon,
    lat: p.capital.lat,
  }))
}
