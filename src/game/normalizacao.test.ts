import { describe, expect, it } from 'vitest'
import { ALIASES } from '../data/aliases'
import { PAISES } from '../data/paises'
import { indiceNomes, iniciarDigitar, normalizar, tentar } from './typeMode'

describe('normalizar', () => {
  it('ignora caixa, acento, espaços extras e pontuação comum', () => {
    expect(normalizar('  São   Tomé  ')).toBe(normalizar('sao tome'))
    expect(normalizar('Brasília')).toBe(normalizar('BRASILIA'))
    expect(normalizar("Côte d'Ivoire")).toBe(normalizar('cote d ivoire'))
  })

  it('mantém palavras diferentes diferentes', () => {
    expect(normalizar('Guiné')).not.toBe(normalizar('Guiné-Bissau'))
  })
})

describe('aliases', () => {
  it('todo apelido aponta para um país existente', () => {
    const ids = new Set(PAISES.map((p) => p.alpha2))
    for (const [apelido, id] of Object.entries(ALIASES)) {
      expect(ids.has(id), `${apelido} -> ${id}`).toBe(true)
    }
  })

  it('apelido aceito e nome oficial dão o mesmo item', () => {
    const itens = [{ id: 'US', nome: 'Estados Unidos' }]
    const e = iniciarDigitar(itens, { EUA: 'US' })
    const r = tentar(e, 'eua')
    expect(r.resultado).toBe('acerto')
    expect(r.id).toBe('US')
  })

  it('índice de nomes resolve o nome normalizado', () => {
    const idx = indiceNomes([{ id: 'BR', nome: 'Brasil' }], {})
    expect(idx.get(normalizar('BRASIL'))).toBe('BR')
  })
})
