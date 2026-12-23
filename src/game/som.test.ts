// @vitest-environment jsdom
import { afterEach, expect, it, vi } from 'vitest'
import { tocar } from './som'

afterEach(() => localStorage.clear())

it('a vibração segue a chave dela, com o som desligado', () => {
  const vibrar = vi.fn()
  Object.assign(navigator, { vibrate: vibrar })
  localStorage.setItem('seterra:config', JSON.stringify({ som: false, vibracao: true }))
  tocar('acerto')
  expect(vibrar).not.toHaveBeenCalled()
  tocar('erro')
  expect(vibrar).toHaveBeenCalledTimes(1)
  localStorage.setItem('seterra:config', JSON.stringify({ som: false, vibracao: false }))
  tocar('erro')
  expect(vibrar).toHaveBeenCalledTimes(1)
})
