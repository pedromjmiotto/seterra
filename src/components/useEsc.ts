import { useEffect, useRef } from 'react'

export function useEsc(ativo: boolean, fechar: () => void) {
  const acao = useRef(fechar)
  useEffect(() => {
    acao.current = fechar
  })
  useEffect(() => {
    if (!ativo) return
    const tecla = (e: KeyboardEvent) => e.key === 'Escape' && acao.current()
    window.addEventListener('keydown', tecla)
    return () => window.removeEventListener('keydown', tecla)
  }, [ativo])
}
