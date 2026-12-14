// @vitest-environment jsdom
import { act } from 'react'
import { createRoot } from 'react-dom/client'
import { describe, expect, it, vi } from 'vitest'
import { Ajuda } from './Ajuda'
import { TEXTOS } from '../textos'

Object.assign(globalThis, { IS_REACT_ACT_ENVIRONMENT: true })

describe('Ajuda', () => {
  it('lista todos os temas e chama voltar ao clicar no botão de voltar', () => {
    const voltar = vi.fn()
    const div = document.createElement('div')
    document.body.appendChild(div)
    const root = createRoot(div)
    act(() => root.render(<Ajuda onVoltar={voltar} />))
    for (const item of TEXTOS.ajuda.itens) expect(div.textContent).toContain(item.titulo)
    act(() => (div.querySelector(`[aria-label="${TEXTOS.voltar}"]`) as HTMLButtonElement).click())
    expect(voltar).toHaveBeenCalledOnce()
    act(() => root.unmount())
  })
})
