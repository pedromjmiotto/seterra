import { afterEach, expect, it } from 'vitest'
import LOTE3 from '../data/lote3.json'
import NOMES_PICOS from '../data/nomesPicos.json'
import { definirIdioma, IDIOMAS, TEXTOS } from '../i18n/idiomas'
import { montar } from './Extras'

afterEach(() => definirIdioma('pt'))

it('todo pico dos dois quizzes tem nome em português e inglês', () => {
  const nomes = NOMES_PICOS as Record<string, { pt?: string; en?: string }>
  for (const m of [...LOTE3.altos, ...LOTE3.continentes].map((x) => x.montanha)) {
    expect(nomes[m]?.pt, m).toBe(m.replace('Quénia', 'Quênia'))
    expect(nomes[m]?.en, m).toBeTruthy()
  }
})

it('pico e continente saem no idioma do app, sem opção repetida', () => {
  for (const idioma of IDIOMAS) {
    definirIdioma(idioma)
    const regioes = TEXTOS.regioes as Record<string, string>
    const perguntas = montar('picoContinente', new Map())
    for (const { continente } of LOTE3.continentes) {
      expect(regioes[continente], `${idioma} ${continente}`).toBeTruthy()
      expect(perguntas.map((p) => p.texto)).toContain(TEXTOS.extras.quizPaises.picoContinente(regioes[continente]))
    }
    for (const p of [...perguntas, ...montar('montanhaAlta', new Map())]) expect(new Set(p.opcoes.map((o) => o.rotulo)).size, p.texto).toBe(4)
  }
  definirIdioma('de')
  const everest = montar('picoContinente', new Map()).flatMap((p) => p.opcoes).find((o) => o.id === 'Evereste')
  expect(everest?.rotulo).toBe('Mount Everest')
})
