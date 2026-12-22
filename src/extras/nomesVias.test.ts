import { afterEach, expect, it } from 'vitest'
import NOMES_LUGARES from '../data/nomesLugares.json'
import NOMES_PICOS from '../data/nomesPicos.json'
import NOMES_VIAS from '../data/nomesVias.json'
import { definirIdioma } from '../i18n/idiomas'
import { montar } from './Extras'

afterEach(() => definirIdioma('pt'))
const todas = (t: Parameters<typeof montar>[0]) => Array.from({ length: 60 }, () => montar(t, new Map())).flat()

it('canais, ferrovias, estreitos, pontos famosos e sítios saem no idioma do app', () => {
  for (const [idioma, tipo, nome] of [
    ['pt', 'canalPais', 'Canal de Kiel'], ['de', 'canalPais', 'Nord-Ostsee-Kanal'], ['es', 'canalPais', 'Canal de Jerjes'],
    ['en', 'ferrovias', 'Semmering railway'], ['fr', 'ferrovias', 'Ligne de Semmering'], ['de', 'estreitos', 'Bosporus'],
    ['pt', 'pontosFamosos', 'Torre Eiffel'], ['pl', 'pontosFamosos', 'Wieża Eiffla'], ['de', 'sitiosPatrimonio', 'Venedig'], ['en', 'sitiosPatrimonio', 'Potala Palace'],
  ] as const) {
    definirIdioma(idioma)
    expect(todas(tipo).some((p) => p.texto.includes(nome)), `${idioma} ${nome}`).toBe(true)
  }
})

it('Canal du Centre existe na França e na Bélgica: a outra não aparece como erro', () => {
  definirIdioma('fr')
  const p = todas('canalPais').filter((x) => x.texto.includes('Canal du Centre'))
  expect(p.length).toBeGreaterThan(0)
  for (const x of p) expect(x.opcoes.map((o) => o.id)).not.toContain(x.certo === 'FR' ? 'BE' : 'FR')
})

it('nenhum nome vem em outro alfabeto', () => {
  for (const [lugar, nomes] of Object.entries({ ...NOMES_VIAS, ...NOMES_LUGARES, ...NOMES_PICOS })) expect(Object.values(nomes).join(' '), lugar).not.toMatch(/[\u0370-\u1dff\u2c00-\uffff]/)
})
