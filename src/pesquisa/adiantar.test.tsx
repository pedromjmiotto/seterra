// @vitest-environment jsdom
import { act } from 'react'
import { createRoot } from 'react-dom/client'
import { expect, it, vi } from 'vitest'
import { FILTROS_INICIAIS, Pesquisa } from './Pesquisa'

it('Buscar prepara os mapas só depois de a pessoa parar, e cancela ao sair', () => {
  vi.stubGlobal('IS_REACT_ACT_ENVIRONMENT', true)
  vi.useFakeTimers()
  const parar = vi.fn()
  const adiantar = vi.fn(() => parar)
  const raiz = createRoot(document.createElement('div'))
  const tela = (texto: string) => act(() => raiz.render(<Pesquisa filtros={{ ...FILTROS_INICIAIS, texto }} onFiltros={() => {}} dificuldade="fronteiras" onDificuldade={() => {}} resultados={[{ id: 'mundo', nome: 'Mundo', abrir: () => {} }, { id: 'cont:África', nome: 'África', abrir: () => {} }]} chaveComplexo={null} adiantar={adiantar} onVoltar={() => {}} />))
  tela('')
  vi.advanceTimersByTime(400)
  tela('af')
  vi.advanceTimersByTime(400)
  expect(adiantar).not.toHaveBeenCalled()
  vi.advanceTimersByTime(300)
  expect(adiantar.mock.calls).toEqual([[['cont:África']]])
  act(() => raiz.unmount())
  expect(parar).toHaveBeenCalledOnce()
  vi.useRealTimers()
})
