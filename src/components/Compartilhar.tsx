import { useState } from 'react'
import { compartilhar } from '../game/compartilhar'
import { TEXTOS } from '../textos'

export function BotaoCompartilhar({ texto }: { texto: string }) {
  const [mensagem, setMensagem] = useState('')
  return (
    <>
      <button type="button" onClick={async () => setMensagem(await compartilhar(texto))}>
        {TEXTOS.compartilhar}
      </button>
      {mensagem && <p role="status">{mensagem}</p>}
    </>
  )
}
