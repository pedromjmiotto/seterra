import { describe, expect, it } from 'vitest'
import { indiceNomes } from '../game/typeMode'
import { aliasesDe } from './aliases'
import { nomeDoPais } from './nomesPaises'
import { PAISES } from './paises'

describe('apelidos por idioma', () => {
  it('não criam nome ambíguo com os países', () => {
    for (const idioma of ['pt', 'en', 'es'] as const) {
      const itens = PAISES.map((p) => ({ id: p.alpha2, nome: nomeDoPais(p.alpha2, p.nome, idioma) }))
      expect(() => indiceNomes(itens, aliasesDe(idioma))).not.toThrow()
    }
  })
})
