import { beforeEach, describe, expect, it } from 'vitest'
import { lerRecorde, registrarRecorde } from './recordes'

let memoria: Map<string, string>

beforeEach(() => {
  memoria = new Map()
  globalThis.localStorage = {
    getItem: (k: string) => memoria.get(k) ?? null,
    setItem: (k: string, v: string) => void memoria.set(k, String(v)),
  } as unknown as Storage
})

describe('recordes', () => {
  it('vazio devolve null', () => {
    expect(lerRecorde('europa', 'clicar')).toBeNull()
  })

  it('grava só tempo menor e separa quiz e modo', () => {
    registrarRecorde('europa', 'clicar', 5000)
    registrarRecorde('europa', 'clicar', 7000)
    expect(lerRecorde('europa', 'clicar')).toBe(5000)
    registrarRecorde('europa', 'clicar', 4000)
    expect(lerRecorde('europa', 'clicar')).toBe(4000)
    expect(lerRecorde('europa', 'digitar')).toBeNull()
    expect(lerRecorde('america', 'clicar')).toBeNull()
  })

  it('valor guardado inválido conta como sem recorde', () => {
    memoria.set('seterra:recorde:europa:clicar', 'lixo')
    expect(lerRecorde('europa', 'clicar')).toBeNull()
  })

  it('armazenamento que falha não derruba o jogo', () => {
    globalThis.localStorage = {
      getItem: () => {
        throw new Error('bloqueado')
      },
      setItem: () => {
        throw new Error('cheio')
      },
    } as unknown as Storage
    expect(lerRecorde('europa', 'clicar')).toBeNull()
    expect(() => registrarRecorde('europa', 'clicar', 1000)).not.toThrow()
  })
})
