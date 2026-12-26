import { expect, it } from 'vitest'
import { PAISES_COM_BANDEIRAS } from '../extras/Extras'
import { PAISES_BANDEIRAS } from '../extras/tipos'
import { paisesDoGrupo } from '../perguntas/GruposRegiao'
import { TEXTOS } from '../textos'
import { CATALOGO, CATEGORIAS, feitosDe, quizzesFeitos, TOTAL_QUIZZES } from './catalogo'
import { atualizar, todasAsConquistas } from './estatisticas'

it('a lista leve de países com bandeiras de estados é a do quiz', () => {
  expect([...PAISES_BANDEIRAS].sort()).toEqual(PAISES_COM_BANDEIRAS.map((p) => p.alpha2).sort())
})

it('cada quiz conta uma vez, e os grupos de bandeiras e capitais são os da tela', () => {
  const ids = CATEGORIAS.flatMap((c) => CATALOGO[c])
  expect(new Set(ids).size).toBe(ids.length)
  expect(TOTAL_QUIZZES).toBe(ids.length)
  const grupos = CATALOGO.bandeiras.filter((id) => id.startsWith('perg:')).map((id) => Number(id.split(':')[2]))
  expect(grupos).toEqual(TEXTOS.gruposRegiao.map((_, i) => i + 1))
  for (const g of grupos) expect(paisesDoGrupo(g).length).toBeGreaterThan(0)
})

it('quiz feito é o que foi até o fim, em qualquer modo, uma vez só', () => {
  const r = { tempoMs: 3_600_000, acertos: 10, total: 10, completo: true }
  let s = atualizar(atualizar({}, 'dom:estados:BR', 'clicar', r), 'dom:estados:BR', 'digitar', r)
  s = atualizar(s, 'mundo', 'clicar', { ...r, completo: false })
  expect(feitosDe('estados', quizzesFeitos(s))).toBe(1)
  expect(feitosDe('mapas', quizzesFeitos(s))).toBe(0)
  const horas = todasAsConquistas(s, []).filter((c) => c.tipo === 'meta' && c.id === 'horas')
  expect(horas.map((c) => c.feita)).toEqual([true, false, false, false, false])
  // Quiz de versão passada vale o de hoje, sem contar duas vezes.
  s = atualizar(atualizar(s, 'estados-eua', 'clicar', r), 'dom:estados:US', 'clicar', r)
  expect(feitosDe('estados', quizzesFeitos(s))).toBe(2)
})

it('toda conquista de quizzes dá para alcançar', () => {
  for (const c of todasAsConquistas({}, [])) {
    if (c.tipo === 'meta' && c.id in CATALOGO) expect(c.meta).toBeLessThanOrEqual(CATALOGO[c.id as keyof typeof CATALOGO].length)
  }
})
