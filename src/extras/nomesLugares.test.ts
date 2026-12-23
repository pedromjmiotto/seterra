import { afterEach, expect, it } from 'vitest'
import { definirIdioma } from '../i18n/idiomas'
import { montar } from './Extras'

afterEach(() => definirIdioma('pt'))

const rodadas = () => Array.from({ length: 60 }, () => montar('pontos', new Map())).flat()
// Sorteia até achar (média de 17 rodadas): com número fixo de 60, um ponto entre 170 faltava em 3% das vezes.
const aparece = (tipo: 'rios' | 'pontos', nomes: string[]) => {
  for (let i = 0; i < 400; i++) if (montar(tipo, new Map()).some((p) => nomes.some((n) => p.texto.includes(n) || p.opcoes.some((o) => o.rotulo === n)))) return true
  return false
}

it('rios e pontos turísticos saem no idioma do app', () => {
  definirIdioma('de')
  expect(aparece('rios', ['Donau'])).toBe(true)
  expect(aparece('pontos', ['Freiheitsstatue'])).toBe(true)
  definirIdioma('id')
  expect(aparece('pontos', ['Patung Liberty', 'Patung Libertas'])).toBe(true)
})

it('nenhum ponto turístico traz o nome do país na pergunta', () => {
  expect(aparece('pontos', ['Taj Mahal'])).toBe(true)
  const textos = rodadas().map((p) => p.texto).join('\n')
  for (const x of ['Grande Zimbabwe', 'Canal da China', 'Ilha de Moçambique']) expect(textos).not.toContain(x)
})

it('todo rio leva a palavra "Rio" em português e em espanhol: "Congo" sozinho parecia o país', () => {
  for (const [idioma, comeco] of [['pt', /^(Rio|Nilo) /], ['es', /^(Río|Nilo) /]] as const) {
    definirIdioma(idioma)
    for (let i = 0; i < 20; i++) for (const p of montar('rios', new Map())) for (const o of p.opcoes) expect(o.rotulo).toMatch(comeco)
  }
  definirIdioma('pt')
})
