import { describe, expect, it } from 'vitest'
import QUIZ_PAISES from '../data/quizPaises.json'
import { nomeDoPais } from '../data/nomesPaises'
import { PAISES } from '../data/paises'
import { definirIdioma, IDIOMAS, TEXTOS } from '../i18n/idiomas'
import { montar } from './Extras'
import { GOVERNOS, governoDe } from './governo'

describe('governoDe', () => {
  it('um valor, ou dois da mesma categoria, dão a categoria', () => {
    expect(governoDe('BR', ['presidencialismo'])).toBe('presidencialista')
    expect(governoDe('GB', ['monarquia constitucional', 'monarquia parlamentarista'])).toBe('constitucional')
  })
  it('conflito, só valor ignorado ou país fora dão null', () => {
    expect(governoDe('BR', ['presidencialismo', 'república parlamentarista'])).toBeNull()
    expect(governoDe('BR', ['república'])).toBeNull()
    expect(governoDe('QA', ['monarquia absoluta'])).toBeNull()
  })
})

describe('quiz de forma de governo', () => {
  it('10 perguntas, as cinco categorias em ordem e a certa igual à dos dados', () => {
    const porPergunta = new Map(QUIZ_PAISES.flatMap((q) => {
      const p = PAISES.find((x) => x.alpha2 === q.cca2)
      return p ? [[TEXTOS.extras.quizPaises.governo(nomeDoPais(q.cca2, p.nome)), governoDe(q.cca2, q.governo)] as const] : []
    }))
    for (let i = 0; i < 20; i++) {
      const rodada = montar('governo', new Map())
      expect(rodada).toHaveLength(10)
      for (const p of rodada) {
        expect(p.opcoes.map((o) => o.id)).toEqual(GOVERNOS)
        expect(p.certo, p.texto).toBe(porPergunta.get(p.texto))
      }
    }
  })
  it('os cinco rótulos são diferentes em cada idioma', () => {
    for (const idioma of IDIOMAS) {
      definirIdioma(idioma)
      expect(new Set(GOVERNOS.map((g) => TEXTOS.extras.quizPaises.governos[g])).size, idioma).toBe(5)
    }
    definirIdioma('pt')
  })
})
