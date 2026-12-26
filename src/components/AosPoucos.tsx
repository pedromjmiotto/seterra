import { useEffect, useState, type ReactNode } from 'react'

const POR_VEZ = 12

// Lista longa em pedaços, um por quadro: os 49 países da Ásia de uma vez paravam a tela por até 0,1 s num celular lento.
// porVez: menos, para itens pesados. espera: quadros antes do primeiro pedaço, para não cair junto com o mapa da mesma tela.
export function AosPoucos({ children, porVez = POR_VEZ, espera = 0 }: { children: ReactNode[]; porVez?: number; espera?: number }) {
  const [quantos, setQuantos] = useState(-porVez * espera)
  const falta = quantos < children.length
  useEffect(() => {
    if (!falta) return
    // O quadro sozinho roda antes da pintura; o timer dentro dele, depois.
    let timer = 0
    const quadro = requestAnimationFrame(() => { timer = window.setTimeout(() => setQuantos((n) => n + porVez)) })
    return () => { cancelAnimationFrame(quadro); clearTimeout(timer) }
  }, [falta, quantos, porVez])
  return children.slice(0, Math.max(0, quantos))
}
