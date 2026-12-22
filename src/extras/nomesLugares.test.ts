import { afterEach, expect, it } from 'vitest'
import { definirIdioma } from '../i18n/idiomas'
import { montar } from './Extras'

afterEach(() => definirIdioma('pt'))

const rodadas = (tipo: 'rios' | 'pontos') => Array.from({ length: 60 }, () => montar(tipo, new Map())).flat()

it('rios e pontos turísticos saem no idioma do app', () => {
  definirIdioma('de')
  expect(rodadas('rios').flatMap((p) => p.opcoes.map((o) => o.rotulo))).toContain('Donau')
  expect(rodadas('pontos').some((p) => p.texto.includes('Freiheitsstatue'))).toBe(true)
  definirIdioma('id')
  expect(rodadas('pontos').some((p) => p.texto.includes('Patung Liberty') || p.texto.includes('Patung Libertas'))).toBe(true)
})

it('nenhum ponto turístico traz o nome do país na pergunta', () => {
  const textos = rodadas('pontos').map((p) => p.texto).join('\n')
  expect(textos).toContain('Taj Mahal')
  for (const x of ['Grande Zimbabwe', 'Canal da China', 'Ilha de Moçambique']) expect(textos).not.toContain(x)
})
