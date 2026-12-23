import type { ReactNode } from 'react'
import { TEXTOS } from '../textos'


// Cabeçalho de tela: faixa azul-marinho com ícone, título e, se houver, o botão de voltar.
export function CabecalhoTela({ titulo, icone, onVoltar }: { titulo: string; icone?: ReactNode; onVoltar?: () => void }) {
  return (
    <header className={/[^\s-]{14}/.test(titulo) ? 'hero hero-compacto titulo-longo' : 'hero hero-compacto'}>
      {onVoltar && (
        <button type="button" className="botao-voltar" onClick={onVoltar} aria-label={TEXTOS.voltar}>
          ←
        </button>
      )}
      {icone && (
        <span className="icone-cabecalho" aria-hidden="true">
          {icone}
        </span>
      )}
      <h1>{titulo}</h1>
    </header>
  )
}
