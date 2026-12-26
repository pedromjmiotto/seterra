import { useEffect, useRef } from 'react'
import { useAvisarSaida } from './voltaAndroid'

// Janela por cima da tela: a tecla Esc e o voltar do Android fecham a janela, sem sair da tela de baixo.
export function useEsc(ativo: boolean, fechar: () => void) {
  useAvisarSaida(ativo, fechar)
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
