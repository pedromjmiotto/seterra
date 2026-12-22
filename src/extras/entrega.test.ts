import { afterEach, expect, it } from 'vitest'
import { nomeDoPais } from '../data/nomesPaises'
import { PAISES } from '../data/paises'
import { definirIdioma, TEXTOS } from '../i18n/idiomas'
import { entrega } from './entrega'
import { montar } from './Extras'

afterEach(() => definirIdioma('pt'))

it('reconhece o nome do país e o gentílico', () => {
  expect(entrega('Peso chileno', ['Chile'])).toBe(true)
  expect(entrega('Grande Muralha da China', ['China'])).toBe(true)
  expect(entrega('polonês', ['Polônia'])).toBe(true)
  expect(entrega('Euro', ['França'])).toBe(false)
  expect(entrega('Estátua da Liberdade', ['Estados Unidos'])).toBe(false)
  expect(entrega('Statue of Liberty', ['United States of America'])).toBe(false)
  expect(entrega('Monte Branco', ['Montenegro'])).toBe(false)
})

it('moedas e idiomas não trazem o nome do país na resposta, e sobra quiz', () => {
  for (const idioma of ['pt', 'en', 'de'] as const) {
    definirIdioma(idioma)
    for (const tipo of ['moedas', 'idiomas'] as const) {
      const pergunta = tipo === 'moedas' ? TEXTOS.extras.qualMoeda : TEXTOS.extras.qualIdioma
      const paises = new Map(PAISES.map((p) => [pergunta(nomeDoPais(p.alpha2, p.nome)), nomeDoPais(p.alpha2, p.nome)]))
      const vistas = new Set<string>()
      const respostas = new Map<string, string>()
      for (let i = 0; i < 40; i++) {
        const rodada = montar(tipo, new Map())
        expect(rodada).toHaveLength(10)
        for (const p of rodada) {
          vistas.add(p.texto)
          const certa = p.opcoes.find((o) => o.id === p.certo)!.rotulo
          if (tipo === 'moedas') expect(respostas.get(p.texto) ?? certa, p.texto).toBe(certa)
          respostas.set(p.texto, certa)
          expect(entrega(certa, [paises.get(p.texto)!]), `${p.texto} ${certa}`).toBe(false)
        }
      }
      expect(vistas.size, `${idioma} ${tipo}`).toBeGreaterThan(50)
    }
  }
})
