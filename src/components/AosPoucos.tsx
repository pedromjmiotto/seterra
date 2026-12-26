import { useEffect, useState, type ReactNode } from 'react'

const POR_VEZ = 12

// Lista longa em pedaços, um por quadro: os 49 países da Ásia de uma vez paravam a tela por até 0,1 s num celular lento.
export function AosPoucos({ children }: { children: ReactNode[] }) {
  const [quantos, setQuantos] = useState(0)
  const falta = quantos < children.length
  useEffect(() => {
    if (!falta) return
    // O quadro sozinho roda antes da pintura; o timer dentro dele, depois.
    let timer = 0
    const quadro = requestAnimationFrame(() => { timer = window.setTimeout(() => setQuantos((n) => n + POR_VEZ)) })
    return () => { cancelAnimationFrame(quadro); clearTimeout(timer) }
  }, [falta, quantos])
  return children.slice(0, quantos)
}
