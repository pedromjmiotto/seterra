import { afterEach, expect, it } from 'vitest'
import RELIGIAO from '../data/religiaoMajoritaria.json'
import { definirIdioma, IDIOMAS, TEXTOS } from '../i18n/idiomas'
import { montar } from './Extras'

afterEach(() => definirIdioma('pt'))

it('rodada de religião: 10 países, no máximo 4 cristãos e 3 muçulmanos', () => {
  for (let i = 0; i < 40; i++) {
    const r = montar('religiao', new Map())
    expect(new Set(r.map((p) => p.texto)).size).toBe(10)
    expect(r.filter((p) => p.certo === 'Christians')).toHaveLength(4)
    expect(r.filter((p) => p.certo === 'Muslims')).toHaveLength(3)
    for (const p of r) expect(p.opcoes.map((o) => o.id)).toContain(p.certo)
  }
})

it('toda religião da fonte tem nome próprio em cada idioma', () => {
  const categorias = [...new Set(RELIGIAO.map((r) => r.categoria))]
  for (const idioma of IDIOMAS) {
    definirIdioma(idioma)
    const nomes = categorias.map((c) => (TEXTOS.extras.quizPaises.religioes as Record<string, string>)[c])
    expect(nomes.every(Boolean), idioma).toBe(true)
    expect(new Set(nomes).size, idioma).toBe(categorias.length)
  }
})
