// @vitest-environment jsdom
import { act } from 'react'
import { createRoot } from 'react-dom/client'
import { expect, it, vi } from 'vitest'
import { AosPoucos } from './AosPoucos'

it('a lista entra em pedaços e termina inteira, mesmo se crescer depois', () => {
  Object.assign(globalThis, { IS_REACT_ACT_ENVIRONMENT: true })
  vi.useFakeTimers()
  const div = document.createElement('div')
  const raiz = createRoot(div)
  const mostrar = (n: number) => act(() => raiz.render(<AosPoucos>{Array.from({ length: n }, (_, i) => <button key={i}>{i}</button>)}</AosPoucos>))
  const passar = (ms: number) => act(() => { vi.advanceTimersByTime(ms) })
  mostrar(30)
  expect(div.childElementCount).toBe(0)
  passar(20)
  expect(div.childElementCount).toBe(12)
  for (let i = 0; i < 5; i++) passar(20)
  expect(div.childElementCount).toBe(30)
  mostrar(49)
  for (let i = 0; i < 5; i++) passar(20)
  expect(div.childElementCount).toBe(49)
  act(() => raiz.unmount())
  vi.useRealTimers()
})
