import { expect, it } from 'vitest'
import ICONES from '../data/iconesContinentes.json'
import { CONTINENTES, QUIZZES_AMERICAS } from '../data/quizzesMundo'
import { SUBREGIOES_ESTUDO } from '../data/study'
import { IconeContinente } from './IconeContinente'
import { iconeQuiz } from './icones'

it('todo continente e toda sub-região do modo estudo têm ícone', () => {
  const icones = ICONES as Record<string, { terra: string; subs: Record<string, string> }>
  for (const s of SUBREGIOES_ESTUDO) for (const d of [icones[s.continente].terra, icones[s.continente].subs[s.subregiao]]) expect(d, s.subregiao).toMatch(/^M[\d.]/)
})

it('quiz de continente, sub-região e grupo das Américas mostra o contorno, não o ícone genérico', () => {
  const ids = [...QUIZZES_AMERICAS.map((q) => q.id), ...CONTINENTES.flatMap((c) => [c.quiz.id, ...(c.subregioes.length > 1 ? c.subregioes.map((s) => s.id) : [])])]
  for (const id of ids) expect((iconeQuiz(id) as { type: unknown }).type, id).toBe(IconeContinente)
})
