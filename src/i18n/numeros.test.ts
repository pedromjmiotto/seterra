import { afterEach, expect, test } from 'vitest'
import { definirIdioma, IDIOMAS, LOCALE_NUMEROS } from './idiomas'

afterEach(() => definirIdioma('pt'))

// O Node traz todos os idiomas; o navegador, não. Os dois precisam mostrar o mesmo número.
test('números: cada idioma tem a pontuação do CLDR', () => {
  for (const l of IDIOMAS) {
    definirIdioma(l)
    for (const v of [1234567.8, 12345, 0.5]) expect(v.toLocaleString(LOCALE_NUMEROS), l).toBe(v.toLocaleString(l))
  }
})
