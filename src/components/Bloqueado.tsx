import { useState } from 'react'
import { TEXTOS } from '../textos'
import './Bloqueado.css'

// Toque em algo bloqueado: o botão pisca rapidinho e um aviso curto explica o motivo.
export function useBloqueio() {
  const [aviso, setAviso] = useState<string | null>(null)
  const [piscando, setPiscando] = useState<string | null>(null)
  const tocar = (id: string, texto: string) => {
    setAviso(texto)
    setPiscando(id)
    setTimeout(() => setPiscando(null), 400)
  }
  return { aviso, piscando, tocar, fechar: () => setAviso(null) }
}

export function AvisoBloqueio({ texto, onFechar }: { texto: string; onFechar: () => void }) {
  return (
    <div className="bloqueio-fundo" onClick={onFechar}>
      <div className="bloqueio-caixa" role="dialog" aria-modal="true" onClick={(e) => e.stopPropagation()}>
        <p>{texto}</p>
        <button type="button" onClick={onFechar}>
          {TEXTOS.entendi}
        </button>
      </div>
    </div>
  )
}
