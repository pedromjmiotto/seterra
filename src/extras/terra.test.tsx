// @vitest-environment jsdom
import { geoMercator } from 'd3-geo'
import { act } from 'react'
import { createRoot } from 'react-dom/client'
import { afterEach, expect, it, vi } from 'vitest'
import { separarIlhotas, Terra } from './Terra'

vi.mock('../components/relevo', () => ({ gerarRelevo: () => Promise.resolve({ relevo: { href: 'blob:terra', x: 0, y: 0, width: 1, height: 1 }, cores: [] }) }))
;(globalThis as { IS_REACT_ACT_ENVIRONMENT?: boolean }).IS_REACT_ACT_ENVIRONMENT = true

afterEach(() => { delete document.documentElement.dataset.realista })

it('só a ilhota perde o contorno', () => {
  const [grande, pequena] = ['M0,0L10,0L10,10Z', 'M20.5,-3L22,-3L22,1e-1Z']
  expect(separarIlhotas(grande + pequena)).toEqual({ linha: grande, ilhotas: pequena })
})

it.each([['sim', 1], ['', 0]])('mapa de pergunta com realista "%s": %i imagem de relevo', async (realista, n) => {
  document.documentElement.dataset.realista = realista
  const caixa = document.createElementNS('http://www.w3.org/2000/svg', 'svg')
  const raiz = createRoot(caixa)
  await act(async () => raiz.render(<Terra projecao={geoMercator()} d="M0 0L1 1L1 0Z" />))
  expect(caixa.querySelectorAll('image').length).toBe(n)
  await act(async () => raiz.unmount())
})
