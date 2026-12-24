import type { ReactNode } from 'react'
import { TEXTOS } from '../textos'

export interface Erro {
  pergunta: string
  resposta: string
  imagem?: string
  // Onde fica o lugar: a pergunta ("Que rio é esse?") se repetia e não mostrava nada.
  mapa?: ReactNode
}

// Fim da rodada: cada pergunta errada com a resposta certa.
export function Erros({ erros }: { erros: Erro[] }) {
  if (!erros.length) return null
  return (
    <>
      <h3>{TEXTOS.itensComErro}</h3>
      <ul className="perg-erros">
        {erros.map((e, i) => (
          <li key={i}>
            {e.imagem && <img src={e.imagem} alt="" />}
            {e.mapa && <div className="perg-erros-mapa">{e.mapa}</div>}
            <span>
              {e.pergunta} <strong>{e.resposta}</strong>
            </span>
          </li>
        ))}
      </ul>
    </>
  )
}
