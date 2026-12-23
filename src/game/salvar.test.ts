// @vitest-environment jsdom
import { expect, it, vi } from 'vitest'
import { lerRegistro, salvar } from './salvar'

it('avisa uma vez só quando o aparelho não grava', () => {
  const alerta = vi.spyOn(window, 'alert').mockImplementation(() => {})
  const set = vi.spyOn(Storage.prototype, 'setItem').mockImplementation(() => {
    throw new Error('cheio')
  })
  salvar('a', '1')
  salvar('b', '2')
  expect(alerta).toHaveBeenCalledTimes(1)
  set.mockRestore()
})

it('dado estragado não derruba o app, e o que está certo continua', () => {
  const ler = (v: string) => {
    vi.stubGlobal('localStorage', { getItem: () => v })
    return lerRegistro('seterra:x')
  }
  for (const ruim of ['null', '[]', '{}', '"x"', '7', '{ruim', '{"a":null}']) expect(ler(ruim), ruim).toEqual({})
  expect(ler('{"a":null,"b":3,"c":{"total":1}}')).toEqual({ c: { total: 1 } })
  vi.unstubAllGlobals()
})
