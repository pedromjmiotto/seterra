import { describe, expect, it } from 'vitest'
import { TIPOS } from '../extras/Extras'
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

// Português, inglês e espanhol são escritos à mão e já saíram trocados entre si (capitais e bandeiras de regiões).
describe('nomes dos quizzes não são cópia de outro idioma', () => {
  it('o inglês não repete o português nem o espanhol (pt e es podem coincidir de verdade)', () => {
    const nomes = (i: 'pt' | 'en' | 'es') => {
      definirIdioma(i)
      return { ...TEXTOS.extras.tipos } as Record<string, string>
    }
    const pt = nomes('pt')
    const en = nomes('en')
    const es = nomes('es')
    definirIdioma('pt')
    for (const k of Object.keys(pt).filter((x) => pt[x].includes(' '))) { // palavras soltas ("Idiomas") podem coincidir de verdade
      expect(en[k], `en=pt em ${k}`).not.toBe(pt[k])
      expect(es[k], `es=en em ${k}`).not.toBe(en[k])
    }
  })
})

// Quiz apagado deixava o nome para trás nos 19 idiomas.
it('todo nome de quiz tem quiz, e todo quiz tem nome', () => {
  expect(Object.keys(TEXTOS.extras.tipos).sort()).toEqual([...TIPOS].sort())
})
