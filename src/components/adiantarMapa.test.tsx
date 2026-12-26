// @vitest-environment jsdom
import { act } from 'react'
import { createRoot } from 'react-dom/client'
import { renderToString } from 'react-dom/server'
import { expect, test, vi } from 'vitest'
import type { Item } from '../data/geo'
import { adiantarMapa, ComMapaPronto, GeoMap } from './GeoMap'
import { enquadrarMapa, medidasAdiantadas } from './mapaGeometria'

vi.mock('./mapaGeometria', async (original) => {
  const m = await original<typeof import('./mapaGeometria')>()
  return { ...m, enquadrarMapa: vi.fn(m.enquadrarMapa) }
})

const quadrado = (id: string, x: number): Item =>
  ({ type: 'Feature', id, properties: { name: id }, geometry: { type: 'Polygon', coordinates: [[[x, 40], [x, 50], [x + 10, 50], [x + 10, 40], [x, 40]]] } }) as Item

test('o mapa adiantado na escolha do modo é o mesmo que o quiz usa', async () => {
  window.requestIdleCallback = (f) => window.setTimeout(() => f({ didTimeout: false, timeRemaining: () => 50 }))
  window.cancelIdleCallback = (id) => window.clearTimeout(id)
  const a = quadrado('A', 0)
  const b = quadrado('B', 10)
  adiantarMapa({ features: [a], enquadramento: 'continente', contexto: [b] })
  await vi.waitFor(() => expect(enquadrarMapa).toHaveBeenCalledTimes(1))
  // O quiz monta listas novas com os mesmos países e a sua própria lista vazia de pontos.
  renderToString(<GeoMap features={[a]} enquadramento="continente" contexto={[b]} pontos={[]} />)
  expect(enquadrarMapa).toHaveBeenCalledTimes(1)
  // Quiz de capitais: mesmas formas, outros nomes.
  renderToString(<GeoMap features={[{ ...a, properties: { name: 'Capital de A' } }]} enquadramento="continente" contexto={[b]} />)
  expect(enquadrarMapa).toHaveBeenCalledTimes(1)
  // Outra forma com o mesmo id: calcula de novo.
  renderToString(<GeoMap features={[quadrado('A', 0)]} enquadramento="continente" contexto={[b]} />)
  expect(enquadrarMapa).toHaveBeenCalledTimes(2)
})

test('medir aos poucos antes não muda o enquadramento', () => {
  const novos = () => [quadrado('A', 0), quadrado('B', 35)]
  const direto = enquadrarMapa(novos(), 'continente')
  const lista = novos()
  medidasAdiantadas(lista, []).forEach((medir) => medir())
  const adiantado = enquadrarMapa(lista, 'continente')
  expect([...adiantado.partes!.values()]).toEqual([...direto.partes!.values()])
  // Outro centro não aproveita as medidas do anterior.
  expect(enquadrarMapa(lista, 'continente', [], [100, 0]).partes!.get(lista[0])).toEqual(enquadrarMapa(novos(), 'continente', [], [100, 0]).partes!.values().next().value)
})

test('avisa quando o mapa adiantado termina, para o próximo começar; cancelado, não avisa', async () => {
  const depois = vi.fn()
  const cancelado = vi.fn()
  adiantarMapa({ features: [quadrado('C', 0)], enquadramento: 'continente' }, cancelado)()
  adiantarMapa({ features: [quadrado('D', 0)], enquadramento: 'continente' }, depois)
  await vi.waitFor(() => expect(depois).toHaveBeenCalledTimes(1))
  expect(cancelado).not.toHaveBeenCalled()
})

test('a tela espera o mapa ser calculado, e na segunda vez abre direto', async () => {
  Object.assign(globalThis, { IS_REACT_ACT_ENVIRONMENT: true })
  const mapa = () => ({ features: [quadrado('E', 0)], enquadramento: 'continente' as const })
  const primeiro = mapa()
  const abrir = (m: ReturnType<typeof mapa>) => {
    const div = document.createElement('div')
    act(() => createRoot(div).render(<ComMapaPronto mapa={m}>lista</ComMapaPronto>))
    return div
  }
  const div = abrir(primeiro)
  expect(div.textContent).toBe('')
  await act(() => vi.waitFor(() => expect(enquadrarMapa).toHaveBeenLastCalledWith(primeiro.features, 'continente', [], undefined, [])))
  await act(() => new Promise((r) => setTimeout(r, 200)))
  expect(div.textContent).toBe('lista')
  expect(abrir({ ...primeiro, features: [...primeiro.features] }).textContent).toBe('lista')
})
