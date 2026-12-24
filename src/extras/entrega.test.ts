import { afterEach, expect, it } from 'vitest'
import { nomeDoPais } from '../data/nomesPaises'
import { PAISES } from '../data/paises'
import { definirIdioma, IDIOMAS, TEXTOS } from '../i18n/idiomas'
import NOMES_MOEDAS from '../data/nomesMoedas.json'
import { entrega } from './entrega'
import { montar } from './Extras'

afterEach(() => definirIdioma('pt'))

it('reconhece o nome do país e o gentílico', () => {
  expect(entrega('Peso chileno', ['Chile'])).toBe(true)
  expect(entrega('Grande Muralha da China', ['China'])).toBe(true)
  expect(entrega('polonês', ['Polônia'])).toBe(true)
  expect(entrega('Tigre-malaio', ['Malásia'])).toBe(true)
  expect(entrega('Afegane', ['Afeganistão'])).toBe(true)
  expect(entrega('Euro', ['França'])).toBe(false)
  expect(entrega('Estátua da Liberdade', ['Estados Unidos'])).toBe(false)
  expect(entrega('Statue of Liberty', ['United States of America'])).toBe(false)
  expect(entrega('Monte Branco', ['Montenegro'])).toBe(false)
  expect(entrega('Canal Rideau', ['Canadá'])).toBe(false)
  expect(entrega('Statua della Libertà', ['Stati Uniti'])).toBe(false)
  expect(entrega('dollaro statunitense', ['Stati Uniti'])).toBe(true)
  expect(entrega('Canal do Panamá', ['Panamá'])).toBe(true)
})

it('moedas e idiomas têm rodada completa nos 19 idiomas, com nomes que não vêm do navegador', () => {
  for (const idioma of IDIOMAS) {
    definirIdioma(idioma)
    for (const tipo of ['moedas', 'idiomas'] as const) {
      const rodada = montar(tipo, new Map())
      expect(rodada, `${idioma} ${tipo}`).toHaveLength(10)
      for (const p of rodada) expect(p.opcoes, `${idioma} ${p.texto}`).toHaveLength(4)
    }
  }
  expect((NOMES_MOEDAS as Record<string, Record<string, string>>).JPY.ha).not.toBe(NOMES_MOEDAS.JPY.pt)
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

it('moeda de um país só aparece sem o gentílico, e nenhuma errada é do mesmo tipo da certa', () => {
  definirIdioma('pt')
  const nomeDe = new Map(PAISES.map((p) => [TEXTOS.extras.qualMoeda(nomeDoPais(p.alpha2, p.nome)), p.alpha2]))
  const certas = new Map<string, string>()
  // Sorteio: em 100 rodadas Portugal às vezes não saía, e o teste falhava sem erro no jogo.
  const faltaSair = () => ['MZ', 'JP', 'CL', 'PT'].some((c) => !certas.has(c))
  for (let i = 0; i < 100 || (i < 2000 && faltaSair()); i++) for (const p of montar('moedas', new Map())) {
    const certa = p.opcoes.find((o) => o.id === p.certo)!.rotulo
    certas.set(nomeDe.get(p.texto)!, certa)
    if (certa === 'Dólar') expect(p.opcoes.filter((o) => o.rotulo.startsWith('Dólar')), p.texto).toHaveLength(1)
  }
  expect([certas.get('MZ'), certas.get('JP'), certas.get('CL'), certas.get('PT')]).toEqual(['Metical', 'Iene', 'Peso', 'Euro'])
})

it('idioma com o nome do próprio país não vira pergunta, em nenhum idioma do app', () => {
  for (const idioma of ['pt', 'sw', 'yo'] as const) {
    definirIdioma(idioma)
    const certas = new Set<string>()
    // Sorteio: em 100 rodadas a Índia com hindi às vezes não saía, e o teste falhava sem erro no jogo.
    const devemSair = ['BR por', 'IN hin', 'IR fas']
    for (let i = 0; i < 100 || (i < 2000 && !devemSair.every((c) => certas.has(c))); i++) for (const p of montar('idiomas', new Map())) certas.add(`${p.sobre![0]} ${p.certo}`)
    for (const c of ['JP jpn', 'LV lav', 'CZ ces', 'TR tur', 'DE deu', 'UZ uzb', 'KZ kaz']) expect(certas.has(c), `${idioma} ${c}`).toBe(false)
    for (const c of devemSair) expect(certas.has(c), `${idioma} ${c}`).toBe(true)
  }
})
