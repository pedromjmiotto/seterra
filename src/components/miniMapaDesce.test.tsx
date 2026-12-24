// @vitest-environment jsdom
import { act } from 'react'
import { createRoot } from 'react-dom/client'
import { afterEach, expect, it, vi } from 'vitest'
import { MiniMapa } from './MiniMapa'

;(globalThis as { IS_REACT_ACT_ENVIRONMENT?: boolean }).IS_REACT_ACT_ENVIRONMENT = true
afterEach(() => vi.restoreAllMocks())

it('mini-mapa desce quando cobre uma região, mesmo com o mapa entrando depois da tela', async () => {
  document.body.innerHTML = '<div class="ajustada"><section class="clicar"></section><div id="raiz"></div></div>'
  const br = { type: 'Feature', id: 'BR', properties: { name: 'Brasil' }, geometry: { type: 'Polygon', coordinates: [[[-60, -10], [-60, 0], [-50, 0], [-50, -10], [-60, -10]]] } } as const
  const raiz = createRoot(document.getElementById('raiz')!)
  await act(async () => raiz.render(<MiniMapa paises={[br] as never} pais="BR" />))
  const mini = document.querySelector('.mini-mapa')!
  const regiao = document.createElement('i')
  regiao.className = 'regiao'
  // O canto de cima cobre a região; o de baixo, não.
  document.elementFromPoint = () => (regiao.isConnected && !mini.classList.contains('embaixo') ? regiao : null)
  await new Promise((r) => setTimeout(r, 100))
  expect(mini.classList.contains('embaixo')).toBe(false)
  document.querySelector('.clicar')!.append(regiao)
  await vi.waitFor(() => expect(mini.classList.contains('embaixo')).toBe(true))
  await act(async () => raiz.unmount())
})
