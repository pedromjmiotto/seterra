import { useState } from 'react'
import { TEXTOS } from '../textos'
import { focarEVoltar } from './focar'
import { useEsc } from './useEsc'
import './Bloqueado.css'

// Botão do aviso que leva ao quiz que desbloqueia (ex.: quiz de estados do país).
export type Acao = { rotulo: string; fazer: () => void }

// Toque em algo bloqueado: o botão pisca rapidinho e um aviso curto explica o motivo.
export function useBloqueio() {
  const [aviso, setAviso] = useState<string | null>(null)
  const [acao, setAcao] = useState<Acao | undefined>(undefined)
  const [piscando, setPiscando] = useState<string | null>(null)
  const tocar = (id: string, texto: string, ir?: Acao) => {
    setAviso(texto)
    setAcao(ir)
    setPiscando(id)
    setTimeout(() => setPiscando(null), 400)
  }
  return { aviso, acao, piscando, tocar, fechar: () => setAviso(null) }
}

export function AvisoBloqueio({ texto, acao, onFechar }: { texto: string; acao?: Acao; onFechar: () => void }) {
  useEsc(true, onFechar)
  return (
    <div className="bloqueio-fundo" onClick={onFechar}>
      <div className="bloqueio-caixa" role="dialog" aria-modal="true" aria-label={texto} onClick={(e) => e.stopPropagation()}>
        <p>{texto}</p>
        {acao && (
          <button
            type="button"
            onClick={() => {
              onFechar()
              acao.fazer()
            }}
          >
            {acao.rotulo}
          </button>
        )}
        <button ref={focarEVoltar} type="button" onClick={onFechar}>
          {TEXTOS.entendi}
        </button>
      </div>
    </div>
  )
}
