import { afterEach, expect, it } from 'vitest'
import NOMES_LUGARES from '../data/nomesLugares.json'
import NOMES_PICOS from '../data/nomesPicos.json'
import NOMES_VIAS from '../data/nomesVias.json'
import { definirIdioma } from '../i18n/idiomas'
import { montar } from './Extras'

afterEach(() => definirIdioma('pt'))
// Sorteia até o nome aparecer: com um número fixo de rodadas, o teste falhava de vez em quando.
const aparece = (t: Parameters<typeof montar>[0], nome: string) => {
  for (let i = 0; i < 1000; i++) if (montar(t, new Map()).some((p) => p.texto.includes(nome))) return true
  return false
}
const todas = (t: Parameters<typeof montar>[0]) => Array.from({ length: 60 }, () => montar(t, new Map())).flat()

it('canais, ferrovias, estreitos, pontos famosos e sítios saem no idioma do app', () => {
  for (const [idioma, tipo, nome] of [
    ['pt', 'canalPais', 'Canal de Kiel'], ['de', 'canalPais', 'Nord-Ostsee-Kanal'], ['es', 'canalPais', 'Canal de Jerjes'],
    ['en', 'ferrovias', 'Semmering railway'], ['fr', 'ferrovias', 'Ligne de Semmering'], ['de', 'estreitos', 'Bosporus'],
    ['pt', 'pontosFamosos', 'Torre Eiffel'], ['pl', 'pontosFamosos', 'Wieża Eiffla'], ['de', 'sitiosPatrimonio', 'Venedig'], ['en', 'sitiosPatrimonio', 'Potala Palace'],
  ] as const) {
    definirIdioma(idioma)
    expect(aparece(tipo, nome), `${idioma} ${nome}`).toBe(true)
  }
})

it('canais: só os conhecidos, também os que não começam com "Canal"', () => {
  const textos = new Set(todas('canalPais').map((p) => p.texto))
  const tem = (n: string) => [...textos].some((t) => t.includes(n))
  for (const n of ['Canal de Kiel', 'Grande Canal de Veneza', 'Canal Welland', 'Canal Rideau', 'Canal Alberto']) expect(tem(n), n).toBe(true)
  for (const n of ['Canal du Loing', 'Canal de Berry', 'Canal through Walcheren']) expect(tem(n), n).toBe(false)
})

it('nenhum nome vem em outro alfabeto', () => {
  for (const [lugar, nomes] of Object.entries({ ...NOMES_VIAS, ...NOMES_LUGARES, ...NOMES_PICOS })) expect(Object.values(nomes).join(' '), lugar).not.toMatch(/[\u0370-\u1dff\u2c00-\uffff]/)
})
