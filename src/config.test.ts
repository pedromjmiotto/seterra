import { afterEach, expect, it, vi } from 'vitest'
import { lerConfig } from './config'

afterEach(() => vi.unstubAllGlobals())
const ler = (v: string | null) => {
  vi.stubGlobal('localStorage', { getItem: (k: string) => (k === 'seterra:config' ? v : '{}') })
  return lerConfig()
}

it('ajuste estragado volta ao padrão, e os certos continuam', () => {
  const padrao = ler(null)
  for (const ruim of ['null', '7', '[]', '{ruim', '{"idioma":"xx"}', '{"idioma":null,"som":"sim","tema":3}']) expect(ler(ruim), ruim).toEqual(padrao)
  expect(ler('{"idioma":"fr","som":true,"lupa":null}')).toEqual({ ...padrao, idioma: 'fr', som: true })
})

it('na primeira abertura, o idioma é o do aparelho; quem já jogava continua no padrão', () => {
  const abrir = (languages: string[], guardado: string | null = null) => {
    vi.stubGlobal('navigator', { languages })
    vi.stubGlobal('localStorage', { getItem: (k: string) => (k === 'seterra:usuarios' ? guardado : null) })
    return lerConfig().idioma
  }
  expect(abrir(['es-MX', 'en'])).toBe('es')
  expect(abrir(['ja', 'pt-BR'])).toBe('pt')
  expect(abrir(['tl-PH'])).toBe('fil')
  expect(abrir(['ja-JP'])).toBe('en')
  expect(abrir(['es-MX'], '{"lista":["Ana"],"atual":0}')).toBe('pt')
})
