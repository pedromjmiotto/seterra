import { afterEach, expect, it, vi } from 'vitest'
import { lerConfig } from './config'

afterEach(() => vi.unstubAllGlobals())
const ler = (v: string | null) => {
  vi.stubGlobal('localStorage', { getItem: () => v })
  return lerConfig()
}

it('ajuste estragado volta ao padrão, e os certos continuam', () => {
  const padrao = ler(null)
  for (const ruim of ['null', '7', '[]', '{ruim', '{"idioma":"xx"}', '{"idioma":null,"som":"sim","tema":3}']) expect(ler(ruim), ruim).toEqual(padrao)
  expect(ler('{"idioma":"fr","som":true,"lupa":null}')).toEqual({ ...padrao, idioma: 'fr', som: true })
})
