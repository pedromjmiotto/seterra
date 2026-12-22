import { afterEach, expect, it } from 'vitest'
import FISICA from '../data/fisica.json'
import LUGARES from '../data/lugares.json'
import { definirIdioma } from '../i18n/idiomas'
import { montar, TIPOS } from './Extras'

afterEach(() => definirIdioma('pt'))

// `id` é o identificador dos lugares e também o código do indonésio: já apareceram "Q200952" e "lago-5" no lugar do nome.
it('em indonésio, nenhum quiz mostra o identificador no lugar do nome', () => {
  definirIdioma('id')
  for (const tipo of TIPOS) {
    for (let i = 0; i < 3; i++) {
      for (const p of montar(tipo as Parameters<typeof montar>[0], new Map())) {
        for (const t of [p.texto, ...p.opcoes.map((o) => o.rotulo)]) expect(t, tipo).not.toMatch(/\bQ\d{2,}|\b[a-z]{1,6}-(r-)?\d+\b/)
      }
    }
  }
})

it('todo lugar tem identificador próprio, e só há mares e desertos de verdade', () => {
  for (const [grupo, itens] of Object.entries({ ...LUGARES, ...FISICA })) {
    expect(new Set(itens.map((x) => x.id)).size, grupo).toBe(itens.length)
    for (const x of itens) expect(x.id, grupo).toMatch(/^[a-z]+-\d+$/)
  }
  for (const m of FISICA.mares) expect(m.pt).toMatch(/^(Mar|Oceano) /)
  expect(FISICA.desertos.map((x) => x.pt)).not.toContain('Punjab')
})
