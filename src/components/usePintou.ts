import { useEffect, useState } from 'react'

// Falso até a tela aparecer: o que é pesado de desenhar entra depois dela, e o toque responde na hora.
export function usePintou(jaPintou = false): boolean {
  const [pintou, setPintou] = useState(jaPintou)
  useEffect(() => {
    if (pintou) return
    // O quadro sozinho roda antes da pintura; o timer dentro dele, depois.
    let timer = 0
    const quadro = requestAnimationFrame(() => { timer = window.setTimeout(() => setPintou(true)) })
    return () => { cancelAnimationFrame(quadro); clearTimeout(timer) }
  }, [pintou])
  return pintou
}
