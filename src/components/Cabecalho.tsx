import { useState, type ReactNode } from 'react'
import { alternarFavorito, lerFavoritos } from '../game/favoritos'
import { TEXTOS } from '../textos'


function Coracao({ id }: { id: string }) {
  const [marcado, setMarcado] = useState(() => lerFavoritos().includes(id))
  return (
    <button type="button" className="botao-voltar botao-favorito" aria-pressed={marcado} aria-label={TEXTOS.favoritar} title={TEXTOS.favoritar} onClick={() => setMarcado(alternarFavorito(id))}>
      <svg viewBox="0 0 24 24" width="24" height="24" aria-hidden="true">
        <path d="M12 20.5C5.5 16 3 12.5 3 9a4.8 4.8 0 0 1 9-2.3A4.8 4.8 0 0 1 21 9c0 3.5-2.5 7-9 11.5z" strokeWidth="1.8" strokeLinejoin="round" />
      </svg>
    </button>
  )
}

// favorito: id do quiz, nas telas que têm o coração.
// Cabeçalho de tela: faixa azul-marinho com ícone, título e, se houver, o botão de voltar.
// botao: o que vai no lugar da seta (menu de pausa).
export function CabecalhoTela({ titulo, icone, favorito, onVoltar, botao }: { titulo: string; favorito?: string; icone?: ReactNode; onVoltar?: () => void; botao?: ReactNode }) {
  // Com o coração sobra menos espaço: "independência" (13 letras) quebrava no meio.
  const longo = favorito ? /[^\s-]{11}/ : /[^\s-]{14}/
  // Em tela de 320, "Hauptstadt" (10 letras) já não cabe ao lado do ícone.
  const medio = favorito && /[^\s-]{10}/.test(titulo)
  return (
    <header className={`hero hero-compacto${longo.test(titulo) ? ' titulo-longo' : medio ? ' titulo-medio' : ''}`}>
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
      {favorito && <Coracao key={favorito} id={favorito} />}
    </header>
  )
}
