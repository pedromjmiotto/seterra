import { useState, type ReactNode } from 'react'
import { alternarFavorito, lerFavoritos } from '../game/favoritos'
import { TEXTOS } from '../textos'


function Estrela({ id }: { id: string }) {
  const [marcado, setMarcado] = useState(() => lerFavoritos().includes(id))
  return (
    <button type="button" className="botao-voltar botao-favorito" aria-pressed={marcado} aria-label={TEXTOS.favoritar} title={TEXTOS.favoritar} onClick={() => setMarcado(alternarFavorito(id))}>
      <svg viewBox="0 0 24 24" width="24" height="24" aria-hidden="true">
        <path d="m12 3 2.8 5.7 6.2.9-4.5 4.4 1.1 6.2-5.6-2.9-5.6 2.9 1.1-6.2L3 9.6l6.2-.9z" fill={marcado ? 'currentColor' : 'none'} stroke="currentColor" strokeWidth="2" strokeLinejoin="round" />
      </svg>
    </button>
  )
}

// favorito: id do quiz, nas telas que têm a estrela.
// Cabeçalho de tela: faixa azul-marinho com ícone, título e, se houver, o botão de voltar.
// botao: o que vai no lugar da seta (menu de pausa).
export function CabecalhoTela({ titulo, icone, favorito, onVoltar, botao }: { titulo: string; favorito?: string; icone?: ReactNode; onVoltar?: () => void; botao?: ReactNode }) {
  // Com a estrela sobra menos espaço: "independência" (13 letras) quebrava no meio.
  const longo = favorito ? /[^\s-]{11}/ : /[^\s-]{14}/
  return (
    <header className={longo.test(titulo) ? 'hero hero-compacto titulo-longo' : 'hero hero-compacto'}>
      {botao}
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
      {favorito && <Estrela key={favorito} id={favorito} />}
    </header>
  )
}
