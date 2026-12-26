import PARTES from '../data/partesPaises.json'
import gruposRegiao from '../data/gruposRegiao.json'
import { QUIZZES_MUNDO } from '../data/quizzesMundo'
import { PAISES_BANDEIRAS, TIPOS } from '../extras/tipos'
import type { Estatisticas } from './estatisticas'

// Todos os quizzes do jogo, pelo id das estatísticas. Sai das mesmas listas que montam as telas: quiz novo entra na conta sozinho.
const paises = Object.entries(PARTES as Record<string, { estados: boolean; capitais: boolean; cidades: string[] }>)
const grupos = [...new Set(Object.values(gruposRegiao as Record<string, number>))].sort((a, b) => a - b)
export const CATALOGO = {
  mapas: QUIZZES_MUNDO.map((q) => q.id).filter((id) => id !== 'sub:Oceania'),
  estados: paises.filter(([, p]) => p.estados).map(([a]) => `dom:estados:${a}`),
  capitais: [...grupos.map((g) => `perg:capitais:${g}`), ...paises.filter(([, p]) => p.capitais).map(([a]) => `dom:capitais:${a}`)],
  cidades: ['cidades:mundo', ...paises.flatMap(([a, p]) => p.cidades.map((c) => `dom:${a === 'US' ? 'eua' : 'am'}:${c}`))],
  bandeiras: [...grupos.map((g) => `perg:bandeiras:${g}`), ...PAISES_BANDEIRAS.map((a) => `bandeiras:${a}`)],
  extras: TIPOS.map((t) => `extra:${t}`),
}
export type Categoria = keyof typeof CATALOGO
export const CATEGORIAS = Object.keys(CATALOGO) as Categoria[]
export const TOTAL_QUIZZES = CATEGORIAS.reduce((n, c) => n + CATALOGO[c].length, 0)

// Ids de versões passadas, com o quiz que hoje está no lugar.
const ANTIGOS: Record<string, string> = { 'sub:Oceania': 'cont:Oceania', 'estados-eua': 'dom:estados:US' }

// Quizzes já levados até o fim ao menos uma vez, em qualquer modo.
export function quizzesFeitos(stats: Estatisticas): Set<string> {
  const ids = Object.entries(stats).filter(([, e]) => e.completas > 0).map(([k]) => k.slice(0, k.lastIndexOf(':')))
  return new Set(ids.map((id) => ANTIGOS[id] ?? id))
}
export const feitosDe = (c: Categoria, feitos: Set<string>) => CATALOGO[c].filter((id) => feitos.has(id)).length
