import { useEffect } from 'react'

// Teclas 1 a 9 escolhem a resposta daquela posição, em todo quiz de opções. Enter já vai para a próxima (o botão recebe o foco).
export function useNumeros() {
  useEffect(() => {
    const tecla = (e: KeyboardEvent) => {
      if (!/^[1-9]$/.test(e.key) || e.repeat || e.ctrlKey || e.altKey || e.metaKey || e.target instanceof HTMLInputElement) return
      document.querySelectorAll<HTMLButtonElement>('.perg-opcoes button')[Number(e.key) - 1]?.click()
    }
    window.addEventListener('keydown', tecla)
    return () => window.removeEventListener('keydown', tecla)
  }, [])
}
