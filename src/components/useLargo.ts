import { useSyncExternalStore } from 'react'

// Os testes montam o app fora do navegador, sem matchMedia.
const consulta = typeof matchMedia === 'undefined' ? undefined : matchMedia('(min-width: 1100px) and (min-height: 480px)')
const assinar = (avisar: () => void) => {
  consulta?.addEventListener('change', avisar)
  return () => consulta?.removeEventListener('change', avisar)
}

// Tela larga o bastante para o painel ao lado dos menus.
export const useLargo = (): boolean => useSyncExternalStore(assinar, () => consulta?.matches ?? false)
