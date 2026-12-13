import { describe, expect, it } from 'vitest'
import dados from './estadosAmerica.json'
import nomes from './estadosAmericaNomes.json'

const estados = Object.values(dados.paises).flatMap((p) => p.estados)

describe('estados da América', () => {
  it('não repete nome de cidade dentro do estado', () => {
    for (const e of estados) expect(new Set(e.cidades.map((c) => c.nome)).size, e.nome).toBe(e.cidades.length)
  })
  it('todo estado tem nome para a revisão do dia', () => {
    for (const e of estados) expect((nomes as Record<string, string>)[e.id], e.id).toBeTruthy()
  })
})
