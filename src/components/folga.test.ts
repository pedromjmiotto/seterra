import { expect, it, vi } from 'vitest'
import { comTelaParada } from './folga'

it('espera a tela parar, desiste de esperar depois de 4 s e pode ser cancelado', () => {
  let agora = 0
  const fila = new Map<number, IdleRequestCallback>()
  let n = 0
  vi.stubGlobal('performance', { now: () => agora })
  vi.stubGlobal('window', { requestIdleCallback: (f: IdleRequestCallback) => (fila.set(++n, f), n), cancelIdleCallback: (id: number) => fila.delete(id) })
  const folga = (ms: number) => {
    const [[id, f]] = fila
    fila.delete(id)
    f({ didTimeout: false, timeRemaining: () => ms })
  }
  const f = vi.fn()
  comTelaParada(f)
  folga(14)
  expect(f).not.toHaveBeenCalled()
  folga(49)
  expect(f).toHaveBeenCalledTimes(1)
  comTelaParada(f)
  agora = 4001
  folga(3)
  expect(f).toHaveBeenCalledTimes(2)
  const cancelar = comTelaParada(f)
  folga(3)
  cancelar()
  expect(fila.size).toBe(0)
  vi.unstubAllGlobals()
})
