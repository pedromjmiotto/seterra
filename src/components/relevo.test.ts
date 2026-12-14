import { describe, expect, it } from 'vitest'
import { pixelDaFonte } from './relevo'

describe('pixelDaFonte', () => {
  it('cobre os cantos e dá a volta na longitude', () => {
    expect(pixelDaFonte(-180, 90, 360, 180)).toBe(0)
    expect(pixelDaFonte(0, 0, 360, 180)).toBe(90 * 360 + 180)
    expect(pixelDaFonte(190, 0, 360, 180)).toBe(pixelDaFonte(-170, 0, 360, 180))
    expect(pixelDaFonte(0, -90, 360, 180)).toBe(179 * 360 + 180)
  })
})
