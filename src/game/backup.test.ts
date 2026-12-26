import { describe, expect, it } from 'vitest'
import { exportarProgresso, importarProgresso } from './backup'

function memoria(inicial: Record<string, string> = {}): Storage {
  const m = new Map(Object.entries(inicial))
  return { get length() { return m.size }, key: (i: number) => [...m.keys()][i] ?? null, getItem: (k: string) => m.get(k) ?? null, setItem: (k: string, v: string) => void m.set(k, v), removeItem: (k: string) => void m.delete(k), clear: () => m.clear() }
}

describe('cópia do progresso', () => {
  it('exporta só as chaves do app e importa de volta', () => {
    const origem = memoria({ 'seterra:diario': '{"a":1}', outra: 'x' })
    const destino = memoria()
    expect(importarProgresso(exportarProgresso(origem), destino)).toBe(true)
    expect(destino.length).toBe(1)
    expect(destino.getItem('seterra:diario')).toBe('{"a":1}')
  })
  it('recusa arquivo estranho sem gravar nada', () => {
    const destino = memoria()
    for (const ruim of ['', 'null', '{"app":"outro","dados":{}}', '{"app":"peterra","dados":{"seterra:a":"1","x":"2"}}', '{"app":"peterra","dados":{"seterra:a":"{"}}'])
      expect(importarProgresso(ruim, destino)).toBe(false)
    expect(destino.length).toBe(0)
  })
})

it('importa a cópia de quem abriu um país no Modo domínio, guardado como texto simples', () => {
  const destino = memoria()
  expect(importarProgresso(exportarProgresso(memoria({ 'seterra:ultimoPais:América': 'US', 'seterra:diario': '{}' })), destino)).toBe(true)
  expect(destino.getItem('seterra:ultimoPais:América')).toBe('US')
})

it('aparelho cheio no meio da importação: tudo volta como estava', () => {
  const destino = memoria({ 'seterra:a': '1' })
  const gravar = destino.setItem
  destino.setItem = (k, v) => { if (k === 'seterra:b') throw new Error('cheio'); gravar(k, v) }
  expect(importarProgresso(JSON.stringify({ app: 'peterra', dados: { 'seterra:a': '2', 'seterra:b': '3' } }), destino)).toBe(false)
  expect(destino.length).toBe(1)
  expect(destino.getItem('seterra:a')).toBe('1')
})

it('recusa cópia com número negativo', () => {
  const texto = JSON.stringify({ app: 'peterra', dados: { 'seterra:x': JSON.stringify({ partidas: -1 }) } })
  expect(importarProgresso(texto, {} as Storage)).toBe(false)
})
