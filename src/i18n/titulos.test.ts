import { describe, expect, it } from 'vitest'
import { definirIdioma, IDIOMAS, TEXTOS } from './idiomas'

// Dois quizzes com o mesmo nome no menu confundem o jogador.
describe('nomes dos quizzes extras no menu', () => {
  for (const idioma of IDIOMAS) {
    it(`${idioma}: nomes não vazios e sem repetição`, () => {
      definirIdioma(idioma)
      const nomes = Object.entries(TEXTOS.extras.tipos)
      const vistos = new Map<string, string>()
      for (const [chave, nome] of nomes) {
        expect(nome.trim(), `${idioma}.${chave}`).not.toBe('')
        expect(vistos.get(nome), `${idioma}: "${nome}" em ${chave} e ${vistos.get(nome)}`).toBeUndefined()
        vistos.set(nome, chave)
      }
      definirIdioma('pt')
    })
  }
})
