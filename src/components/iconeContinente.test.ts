import { expect, it } from 'vitest'
import ICONES from '../data/iconesContinentes.json'
import { SUBREGIOES_ESTUDO } from '../data/study'

it('todo continente e toda sub-região do modo estudo têm ícone', () => {
  const icones = ICONES as Record<string, { terra: string; subs: Record<string, string> }>
  for (const s of SUBREGIOES_ESTUDO) for (const d of [icones[s.continente].terra, icones[s.continente].subs[s.subregiao]]) expect(d, s.subregiao).toMatch(/^M[\d.]/)
})
