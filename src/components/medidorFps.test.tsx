// @vitest-environment jsdom
import { act } from 'react'
import { createRoot } from 'react-dom/client'
import { expect, it, vi } from 'vitest'
import { MedidorFps } from './MedidorFps'

it('voltar do segundo plano não derruba o número: o tempo fora não conta', async () => {
  let agora = 0
  let quadro: () => void = () => {}
  vi.spyOn(performance, 'now').mockImplementation(() => agora)
  vi.stubGlobal('requestAnimationFrame', (f: () => void) => { quadro = f; return 1 })
  vi.stubGlobal('cancelAnimationFrame', () => {})
  vi.stubGlobal('IS_REACT_ACT_ENVIRONMENT', true)
  const div = document.createElement('div')
  await act(async () => createRoot(div).render(<MedidorFps />))
  const passar = (n: number) => act(async () => { for (let i = 0; i < n; i++) { agora += 1000 / 60; quadro() } })
  await passar(61)
  expect(div.textContent).toBe('FPS 60')
  await passar(20)
  agora += 3000
  document.dispatchEvent(new Event('visibilitychange'))
  await passar(61)
  expect(div.textContent).toBe('FPS 60')
})
