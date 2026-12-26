import { useEffect, useState } from 'react'
import { compartilhar } from '../game/compartilhar'
import { TEXTOS } from '../textos'

export function BotaoCompartilhar({ texto }: { texto: string }) {
  const [mensagem, setMensagem] = useState('')
  // O aviso some sozinho, e um segundo toque mostra de novo.
  useEffect(() => {
    if (!mensagem) return
    const h = window.setTimeout(() => setMensagem(''), 4000)
    return () => window.clearTimeout(h)
  }, [mensagem])
  return (
    <>
      <button type="button" onClick={async () => setMensagem(await compartilhar(texto))}>
        {TEXTOS.compartilhar}
      </button>
      {mensagem && <p role="status">{mensagem}</p>}
    </>
  )
}
