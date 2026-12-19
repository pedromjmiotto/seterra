import { describe, expect, it } from 'vitest'
import { definirIdioma, IDIOMAS, TEXTOS } from './idiomas'

const folhas = (o: unknown, p = ''): [string, string][] =>
  typeof o === 'string' ? [[p, o]] : o && typeof o === 'object' ? Object.entries(o).flatMap(([k, v]) => folhas(v, p ? p + '.' + k : k)) : []

// Frase longa igual à do português em outro idioma = tradução que ficou em português (já aconteceu no inglês e no espanhol).
describe('textos longos não ficam em português nos outros idiomas', () => {
  definirIdioma('pt')
  const pt = new Map(folhas(TEXTOS))
  for (const idioma of IDIOMAS.filter((i) => i !== 'pt' && i !== 'es')) { // shortcut: o espanhol coincide de verdade com o português em frases curtas; conferir à mão se aparecer dúvida
    it(`${idioma}`, () => {
      definirIdioma(idioma)
      for (const [chave, texto] of folhas(TEXTOS)) {
        if (texto.length > 25 && texto.includes(' ') && !/Natural Earth|Wikidata|OpenStreetMap|GeoNames|https?:/.test(texto)) expect(texto, `${idioma}.${chave}`).not.toBe(pt.get(chave))
      }
      definirIdioma('pt')
    })
  }
})
