import { describe, expect, it } from 'vitest'
import dados from './estadosAmerica.json'
import { nomeEstadoAmerica } from './nomesEstadosAmerica'

const estados = Object.values(dados.paises).flatMap((p) => p.estados)

describe('estados da América', () => {
  it('não repete nome de cidade dentro do estado', () => {
    for (const e of estados) expect(new Set(e.cidades.map((c) => c.nome)).size, e.nome).toBe(e.cidades.length)
  })
  it('todo estado tem nome nos três idiomas, sem repetir dentro do país', () => {
    for (const idioma of ['pt', 'es', 'en'] as const)
      for (const p of Object.values(dados.paises)) {
        const nomes = p.estados.map((e) => nomeEstadoAmerica(e.id, idioma))
        expect(nomes.every(Boolean), p.nome).toBe(true)
        expect(new Set(nomes).size, `${p.nome} ${idioma}`).toBe(nomes.length)
      }
  })
})
