// @vitest-environment jsdom
import { expect, it, vi } from 'vitest'
import { salvar } from './salvar'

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
