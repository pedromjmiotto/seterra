import { expect, it } from 'vitest'
import { TROCAS, trocarCores } from './daltonico'
import { definirIdioma, TEXTOS, type Idioma } from './i18n/idiomas'

it('no modo daltonismo, os textos de cor trocam verde e vermelho em todos os idiomas', () => {
  for (const idioma of Object.keys(TROCAS) as Idioma[]) {
    const [[verde, azul], [vermelho, laranja]] = TROCAS[idioma]
    definirIdioma(idioma)
    const T = TEXTOS
    for (const texto of [T.dominioInstrucaoPais, T.legendaDominio]) {
      expect(texto, idioma).toContain(verde)
      expect(trocarCores(texto, idioma), idioma).toContain(azul)
    }
    const comVermelho = T.ajuda.itens.filter((i) => i.texto.includes(vermelho))
    expect(comVermelho, idioma).toHaveLength(1)
    expect(trocarCores(comVermelho[0].texto, idioma), idioma).toContain(laranja)
  }
})
