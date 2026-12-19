import { describe, expect, it } from 'vitest'
import { definirIdioma, IDIOMAS, TEXTOS } from './idiomas'

// Toda pergunta dos quizzes de países, em todo idioma, tem de citar o país recebido.
describe('perguntas traduzidas dos quizzes de países', () => {
  for (const idioma of IDIOMAS) {
    it(`${idioma}: cada pergunta com nome do país usa o nome`, () => {
      definirIdioma(idioma)
      const perguntas = Object.entries(TEXTOS.extras.quizPaises).filter(([, v]) => typeof v === 'function') as [string, (n: string) => string][]
      expect(perguntas.length).toBeGreaterThan(5)
      for (const [chave, f] of perguntas) expect(f('ZZQ'), `${idioma}.${chave}`).toContain('ZZQ')
      definirIdioma('pt')
    })
  }
})
