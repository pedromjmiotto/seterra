import { TEXTOS } from '../textos'
import { beforeAll, describe, expect, it } from 'vitest'
import { carregarEstadosLonLat, carregarPaises, type Item } from './geo'
import { QUIZZES } from './quizzes'
import { ALIASES } from './aliases'

let porId: Map<string, Item>

beforeAll(async () => {
  const todos = [...(await carregarPaises('pt')), ...(await carregarEstadosLonLat('pt'))]
  porId = new Map(todos.map((i) => [i.id, i]))
})

describe('quizzes', () => {
  for (const q of QUIZZES) {
    it(`${q.id}: geometria, nome e sem duplicados`, () => {
      const nomes = q.itens.map((id) => porId.get(id)?.properties.name ?? `<faltando: ${id}>`)
      console.log(`[${q.id}] ${TEXTOS.quizzes[q.id]} — ${q.itens.length} itens\n${nomes.join(', ')}`)
      const duplicados = q.itens.filter((id, i) => q.itens.indexOf(id) !== i)
      const semGeometria = q.itens.filter((id) => !porId.get(id)?.geometry)
      const semNome = q.itens.filter((id) => !porId.get(id)?.properties.name)
      expect(duplicados).toEqual([])
      expect(semGeometria).toEqual([])
      expect(semNome).toEqual([])
    })
  }

  it('contagens esperadas', () => {
    expect(QUIZZES.map((q) => q.itens.length)).toEqual([47, 35, 50])
  })

  it('apelidos apontam para itens existentes', () => {
    const invalidos = Object.entries(ALIASES).filter(([, id]) => !porId.has(id))
    expect(invalidos).toEqual([])
  })
})
