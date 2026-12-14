import { esquecerRevisao } from './leitner'
import { zerarQuiz } from './zerar'

// Progresso, estatísticas e revisão de todos os quizzes do país. `prefixo`: o das estatísticas das cidades.
export function apagarDadosPais(pais: string, unidades: string[], prefixo: 'dom:am' | 'dom:eua'): void {
  const progresso = [`estados:${pais}`, `capitais:${pais}`, ...unidades]
  for (const k of Object.keys(localStorage)) if (progresso.some((i) => k.startsWith(`seterra:dominio:${i}:`))) localStorage.removeItem(k)
  for (const q of [`dom:estados:${pais}`, `dom:capitais:${pais}`, ...unidades.map((i) => `${prefixo}:${i}`)]) zerarQuiz(q)
  esquecerRevisao(unidades.map((i) => `cidade:${i}:`))
}
