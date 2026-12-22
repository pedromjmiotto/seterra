import { afterEach, expect, it } from 'vitest'
import { definirIdioma } from '../i18n/idiomas'
import { montar } from './Extras'

afterEach(() => definirIdioma('pt'))
const todas = (t: 'canalPais' | 'ferrovias' | 'estreitos') => Array.from({ length: 60 }, () => montar(t, new Map())).flat()

it('canais, ferrovias e estreitos saem no idioma do app', () => {
  for (const [idioma, tipo, nome] of [
    ['pt', 'canalPais', 'Canal de Kiel'], ['de', 'canalPais', 'Nord-Ostsee-Kanal'], ['es', 'canalPais', 'Canal de Jerjes'],
    ['en', 'ferrovias', 'Semmering railway'], ['fr', 'ferrovias', 'Ligne de Semmering'], ['de', 'estreitos', 'Bosporus'],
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
