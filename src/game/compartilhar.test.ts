import { afterEach, describe, expect, it, vi } from 'vitest'
import { compartilhar } from './compartilhar'

// Ambiente de teste é Node: simulamos só o que o compartilhar usa.
const navegador = (extra: Record<string, unknown>) => vi.stubGlobal('navigator', extra)

afterEach(() => vi.unstubAllGlobals())

describe('compartilhar', () => {
  it('usa a Web Share API quando existe e não mostra mensagem', async () => {
    const share = vi.fn().mockResolvedValue(undefined)
    navegador({ share })
    expect(await compartilhar('resultado')).toBe('')
    expect(share).toHaveBeenCalledWith({ text: 'resultado' })
  })

  it('copia para a área de transferência quando não há Web Share API', async () => {
    const writeText = vi.fn().mockResolvedValue(undefined)
    navegador({ clipboard: { writeText } })
    expect(await compartilhar('resultado')).not.toBe('')
    expect(writeText).toHaveBeenCalledWith('resultado')
  })

  it('cancelar a janela de compartilhar não mostra erro', async () => {
    const abort = Object.assign(new Error('cancelado'), { name: 'AbortError' })
    navegador({ share: vi.fn().mockRejectedValue(abort) })
    expect(await compartilhar('x')).toBe('')
  })

  it('sem nenhum dos dois, avisa que não foi possível', async () => {
    navegador({})
    expect(await compartilhar('x')).not.toBe('')
  })
})
