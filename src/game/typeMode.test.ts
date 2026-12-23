import { describe, expect, it } from 'vitest'
import { ALIASES } from '../data/aliases'
import { concluido, desistir, faltantes, indiceNomes, iniciarDigitar, normalizar, tentar, type ItemDigitar } from './typeMode'

const guines: ItemDigitar[] = [
  { id: 'GW', nome: 'Guiné-Bissau' },
  { id: 'GN', nome: 'Guiné' },
  { id: 'GQ', nome: 'Guiné Equatorial' },
]
const africa: ItemDigitar[] = [
  { id: 'NE', nome: 'Níger' },
  { id: 'NG', nome: 'Nigéria' },
]
const congos: ItemDigitar[] = [
  { id: 'CG', nome: 'Congo' },
  { id: 'CD', nome: 'República Democrática do Congo' },
]

describe('normalizar', () => {
  it('minúsculas, sem acentos', () => {
    expect(normalizar('NÍGER')).toBe('niger')
    expect(normalizar('Côte d’Ivoire')).toBe('cote d ivoire')
  })
  it('pontuação vira espaço e espaços extras somem', () => {
    expect(normalizar('  Guiné-Bissau  ')).toBe('guine bissau')
    expect(normalizar('Guiné   Bissau.')).toBe('guine bissau')
    expect(normalizar('Guiné Bissau')).toBe(normalizar('Guiné-Bissau'))
  })
  it('vazio e só pontuação viram string vazia', () => {
    expect(normalizar('  ...  ')).toBe('')
  })
})

describe('aliases', () => {
  it('aceita apelido oficial do aliases.ts, em qualquer caixa e com acento', () => {
    const e = iniciarDigitar([{ id: 'NL', nome: 'Países Baixos' }], ALIASES)
    expect(tentar(e, 'holanda').resultado).toBe('acerto')
    expect(tentar(e, 'Países Baixos').resultado).toBe('acerto')
  })
  it('apelido de item fora do quiz é ignorado', () => {
    const indice = indiceNomes([{ id: 'FR', nome: 'França' }], { Holanda: 'NL' })
    expect(indice.has('holanda')).toBe(false)
  })
  it('nomes repetidos com ids diferentes geram erro explícito', () => {
    expect(() => indiceNomes([{ id: 'A', nome: 'Mesmo' }, { id: 'B', nome: 'mesmo' }])).toThrow(/ambíguo/)
  })
})

describe('nomes parecidos exigem correspondência exata', () => {
  it('Guiné só aceita Guiné, nunca Guiné-Bissau nem Guiné Equatorial por prefixo', () => {
    const e = iniciarDigitar(guines, {})
    const r = tentar(e, 'Guiné')
    expect(r.resultado).toBe('acerto')
    expect(r.id).toBe('GN')
  })
  it('Guiné-Bissau e Guiné Equatorial são aceitos com nome completo', () => {
    const e = iniciarDigitar(guines, {})
    expect(tentar(e, 'guiné bissau').id).toBe('GW')
    expect(tentar(e, 'Guiné Equatorial').id).toBe('GQ')
  })
  it('prefixo incompleto não é aceito', () => {
    const e = iniciarDigitar(guines, {})
    expect(tentar(e, 'Guiné Bis').resultado).toBe('erro')
    expect(tentar(e, 'Guin').resultado).toBe('erro')
  })
  it('Níger e Nigéria são distintos', () => {
    const e = iniciarDigitar(africa, {})
    expect(tentar(e, 'Níger').id).toBe('NE')
    expect(tentar(e, 'Nigéria').id).toBe('NG')
    expect(tentar(e, 'Nige').resultado).toBe('erro')
  })
  it('Congo e República Democrática do Congo são distintos', () => {
    const e = iniciarDigitar(congos, {})
    expect(tentar(e, 'Congo').id).toBe('CG')
    expect(tentar(e, 'República Democrática do Congo').id).toBe('CD')
    expect(tentar(e, 'Democrática do Congo').resultado).toBe('erro')
  })
})

describe('jogo', () => {
  it('acerto registra, repetido não conta de novo, ordem livre', () => {
    let e = iniciarDigitar(africa, {})
    let r = tentar(e, 'Nigéria')
    expect(r.resultado).toBe('acerto')
    e = r.estado
    expect(tentar(e, 'nigeria').resultado).toBe('repetido')
    expect(faltantes(e)).toEqual(['NE'])
  })
  it('vazio e erro não alteram o estado', () => {
    const e = iniciarDigitar(africa, {})
    expect(tentar(e, '   ').resultado).toBe('vazio')
    const r = tentar(e, 'Brasil')
    expect(r.resultado).toBe('erro')
    expect(r.estado).toBe(e)
  })
  it('termina ao encontrar todos', () => {
    let e = iniciarDigitar(africa, {})
    e = tentar(e, 'Níger').estado
    e = tentar(e, 'Nigéria').estado
    expect(concluido(e)).toBe(true)
    expect(tentar(e, 'Níger').resultado).toBe('encerrado')
  })
  it('desistir lista as faltantes e encerra', () => {
    let e = iniciarDigitar(guines, {})
    e = tentar(e, 'Guiné').estado
    e = desistir(e)
    expect(faltantes(e)).toEqual(['GW', 'GQ'])
    expect(tentar(e, 'Guiné-Bissau').resultado).toBe('encerrado')
  })
})

it('nome com apóstrofo vale com e sem ele', () => {
  const indice = indiceNomes([{ id: 'TD', nome: "N'Djamena" }, { id: 'UZ', nome: 'Oʻzbekiston' }], {})
  for (const [texto, id] of [["N'Djamena", 'TD'], ['ndjamena', 'TD'], ["O'zbekiston", 'UZ'], ['ozbekiston', 'UZ']]) expect(indice.get(normalizar(texto)), texto).toBe(id)
})

it('aceita "&" no lugar do "e", e St. no lugar de Saint', () => {
  const indice = indiceNomes([{ id: 'KN', nome: 'Saint Kitts and Nevis' }, { id: 'TT', nome: 'Trinidad e Tobago' }, { id: 'VC', nome: 'S:t Vincent och Grenadinerna' }], {})
  for (const [texto, id] of [['St. Kitts & Nevis', 'KN'], ['St Kitts and Nevis', 'KN'], ['Trinidad & Tobago', 'TT'], ['Saint Vincent och Grenadinerna', 'VC']]) expect(indice.get(normalizar(texto)), texto).toBe(id)
  expect(indice.get('trinidad')).toBeUndefined()
})

it('variante não toma o lugar do nome de outro item', () => {
  expect(indiceNomes([{ id: 'A', nome: "N'Ora" }, { id: 'B', nome: 'Nora' }], {}).get('nora')).toBe('B')
})
