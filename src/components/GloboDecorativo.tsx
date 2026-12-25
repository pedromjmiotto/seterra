import GLOBO from '../data/globo.json'
import './GloboDecorativo.css'

// Globo de enfeite: esfera sombreada em azul e continentes dourados, já desenhados (scripts/dados/build-globo.mjs). Não é clicável.
export function GloboDecorativo() {
  return (
    <svg className="globo-fundo" viewBox="0 0 400 400" aria-hidden="true" focusable="false">
      <defs>
        <radialGradient id="globo-esfera" cx="35%" cy="30%" r="75%">
          <stop offset="0%" stopColor="#2f5f9e" />
          <stop offset="55%" stopColor="#13305c" />
          <stop offset="100%" stopColor="#081a33" />
        </radialGradient>
        <linearGradient id="globo-ouro" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#ffe08a" />
          <stop offset="50%" stopColor="#f5b82e" />
          <stop offset="100%" stopColor="#a86a12" />
        </linearGradient>
        <radialGradient id="globo-brilho" cx="32%" cy="26%" r="40%">
          <stop offset="0%" stopColor="#ffffff" stopOpacity="0.35" />
          <stop offset="100%" stopColor="#ffffff" stopOpacity="0" />
        </radialGradient>
      </defs>
      <circle cx="200" cy="200" r="200" fill="url(#globo-esfera)" />
      <path d={GLOBO.grade} className="globo-grade" />
      <path d={GLOBO.terra} fill="url(#globo-ouro)" className="globo-terra" />
      <circle cx="200" cy="200" r="200" fill="url(#globo-brilho)" />
    </svg>
  )
}
