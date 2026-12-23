import { afterEach, expect, it } from 'vitest'
import { definirIdioma, IDIOMAS } from '../i18n/idiomas'
import { nomeRegiao } from './nomesRegioes'
import { CONTINENTES, QUIZZES_AMERICAS } from './quizzesMundo'
import { CONTINENTES_ESTUDO, SUBREGIOES_ESTUDO } from './study'

afterEach(() => definirIdioma('pt'))

const NOMES = [...new Set([
  ...CONTINENTES.flatMap((c) => [c.nome, ...c.subregioes.map((s) => s.titulo)]), ...QUIZZES_AMERICAS.map((q) => q.titulo),
  ...CONTINENTES_ESTUDO.map((c) => c.nome), ...SUBREGIOES_ESTUDO.map((s) => s.subregiao),
])]

it('nenhum nome de região sai em português em outro idioma', () => {
  for (const idioma of IDIOMAS.filter((i) => i !== 'pt')) {
    definirIdioma(idioma)
    // Letras que só o português usa nestes nomes; em espanhol, "América" e "África" são iguais.
    for (const n of NOMES) if (idioma !== 'es' && /[áéíóúâêôãõç]| d[eo] | e /i.test(n)) expect(nomeRegiao(n), idioma).not.toBe(n)
    for (const n of NOMES) expect(nomeRegiao(n), idioma).not.toMatch(/Setentrional$|América do|Austrália e|Ásia/)
  }
  definirIdioma('de')
  expect(nomeRegiao('América do Norte e Central')).toBe('Nord- und Mittelamerika')
  expect(nomeRegiao('África Setentrional')).toBe('Nordafrika')
  definirIdioma('pt')
  expect(nomeRegiao('África Setentrional')).toBe('África Setentrional')
})
