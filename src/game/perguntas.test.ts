import { describe, expect, it } from 'vitest'
import { PAISES, type Pais } from '../data/paises'
import { aliasesDe } from '../data/aliases'
import { nomeDoPais } from '../data/nomesPaises'
import { definirIdioma, IDIOMAS } from '../i18n/idiomas'
import { iniciarDigitar, tentar } from './typeMode'
import { aliasesBandeira, capitalEntrega, montarRodada, opcoesEscolha, poolDe, repetir } from './perguntas'

const pais = (alpha2: string, sub: string, cont = 'Europa'): Pais => ({ alpha2, nome: alpha2, capitais: [`Cap${alpha2}`], continente: cont, subregiao: sub })
const mundo: Pais[] = [
  ...['A', 'B', 'C', 'D', 'E'].map((x) => pais(x, 'Sub1')),
  ...['F', 'G'].map((x) => pais(x, 'Sub2', 'Europa')),
  { ...pais('H', 'Sub3'), capitais: [] },
]
const sorte = () => 0.42

describe('opcoesEscolha', () => {
  it('tem o alvo e três distratores da mesma sub-região, sem repetição', () => {
    const alvo = mundo[0]
    const ops = opcoesEscolha(alvo, mundo, sorte)
    expect(ops).toHaveLength(4)
    expect(ops).toContain(alvo)
    expect(new Set(ops.map((o) => o.alpha2)).size).toBe(4)
    expect(ops.filter((o) => o !== alvo).every((o) => o.subregiao === 'Sub1')).toBe(true)
  })

  it('sub-região com menos de 4 países usa o continente', () => {
    const alvo = mundo[5] // F, Sub2 tem só 2 países
    expect(poolDe(alvo, mundo).map((p) => p.alpha2).sort()).toEqual(['A', 'B', 'C', 'D', 'E', 'F', 'G', 'H'])
  })
})

describe('montarRodada', () => {
  it('sorteia alvos distintos, só com capital, e no máximo n', () => {
    const rodada = montarRodada(mundo, 'capital-pais', 10, sorte)
    expect(rodada.length).toBeLessThanOrEqual(7)
    const alvos = rodada.map((r) => r.alvo.alpha2)
    expect(new Set(alvos).size).toBe(alvos.length)
    expect(alvos).not.toContain('H')
  })

  it('capital que já diz o país só é perguntada se faltarem outras', () => {
    const mexico = PAISES.find((p) => p.alpha2 === 'MX')!
    expect(capitalEntrega(mexico)).toBe(true)
    for (let i = 0; i < 40; i++) {
      expect(montarRodada(PAISES, 'capital-pais', 10).some((r) => capitalEntrega(r.alvo))).toBe(false)
      expect(montarRodada(PAISES, 'misto', 10).some((r) => r.tipo === 'capital-pais' && capitalEntrega(r.alvo))).toBe(false)
    }
    expect(montarRodada([mexico], 'capital-pais', 10)).toHaveLength(1)
  })

  it('no modo misto cada pergunta tem um dos quatro tipos', () => {
    const rodada = montarRodada(mundo, 'misto', 5, sorte)
    for (const r of rodada) {
      expect(['capital-pais', 'pais-capital', 'bandeira-pais', 'pais-bandeira']).toContain(r.tipo)
      if (r.tipo.includes('bandeira')) expect(r).toHaveProperty('opcoes')
    }
  })
})

it('treino dos erros troca as opções de lugar, menos as de ordem fixa', () => {
  const p = { opcoes: ['a', 'b', 'c', 'd'] }
  const fixa = { opcoes: ['1810', '1822'], ordemFixa: true as const }
  // Gerador que sempre dá 0: a lista gira uma posição.
  expect(repetir([p], () => 0)[0].opcoes).toEqual(['b', 'c', 'd', 'a'])
  expect(p.opcoes).toEqual(['a', 'b', 'c', 'd'])
  expect(repetir([fixa], () => 0)[0]).toBe(fixa)
})

it('digitar a bandeira: Chade e Romênia, e Mônaco e Indonésia, valem um pelo outro em todos os idiomas', () => {
  const vale = (alvo: string, digitado: string) => {
    const nome = (id: string) => nomeDoPais(id, PAISES.find((p) => p.alpha2 === id)!.nome)
    return tentar(iniciarDigitar([{ id: alvo, nome: nome(alvo) }], aliasesBandeira(alvo, PAISES, aliasesDe(l)).aliases), nome(digitado)).resultado
  }
  let l = IDIOMAS[0]
  for (l of IDIOMAS) {
    definirIdioma(l)
    for (const [a, b] of [['TD', 'RO'], ['RO', 'TD'], ['MC', 'ID'], ['ID', 'MC']]) expect([vale(a, a), vale(a, b), vale(a, 'FR')], `${l} ${a}`).toEqual(['acerto', 'acerto', 'erro'])
    expect(vale('FR', 'RO')).toBe('erro')
  }
  definirIdioma('pt')
})
