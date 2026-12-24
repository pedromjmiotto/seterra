import { useState, type FormEvent } from 'react'
import { TEXTOS } from '../textos'
import { CabecalhoTela } from './Cabecalho'

// Personagens desenhados à mão, sem foto: mudam só o cabelo e a camiseta.
const PERSONAGENS: Record<string, { cabelo: string; camisa: string; cacheado: boolean }> = {
  'joao fernando': { cabelo: '#1c1a22', camisa: '#d9534f', cacheado: false },
  henry: { cabelo: '#c9742f', camisa: '#f3dfa2', cacheado: true },
}

const chave = (s: string) => s.normalize('NFD').replace(/\p{M}/gu, '').trim().replace(/\s+/g, ' ').toLowerCase()

function Personagem({ cabelo, camisa, cacheado, nome }: (typeof PERSONAGENS)[string] & { nome: string }) {
  return (
    <svg viewBox="0 0 200 220" role="img" aria-label={nome} style={{ width: '100%', maxWidth: 260 }}>
      <path d="M30 220c4-40 34-56 70-56s66 16 70 56z" fill={camisa} />
      <rect x="86" y="140" width="28" height="32" rx="10" fill="#f2c4a0" />
      <ellipse cx="100" cy="96" rx="58" ry="62" fill="#fbd5b5" />
      {cacheado ? (
        <g fill={cabelo}>
          {[[52, 70], [62, 46], [84, 32], [110, 30], [134, 42], [150, 66], [76, 52], [100, 48], [126, 56]].map(([x, y]) => (
            <circle key={`${x}-${y}`} cx={x} cy={y} r="19" />
          ))}
        </g>
      ) : (
        <path d="M40 104C30 40 66 22 102 22s70 20 58 84l-12-34-14 8-8-14-12 14-12-12-12 14-14-10-10 12-14-8z" fill={cabelo} />
      )}
      {[76, 124].map((x) => (
        <g key={x}>
          <ellipse cx={x} cy="104" rx="12" ry="16" fill="#fff" />
          <ellipse cx={x} cy="106" rx="8" ry="12" fill="#3a2a55" />
          <circle cx={x + 3} cy="100" r="4" fill="#fff" />
        </g>
      ))}
      <path d="M82 134q18 18 36 0z" fill="#8c3b3b" />
      <g fill="#f4a3a3" opacity="0.6">
        <ellipse cx="62" cy="126" rx="9" ry="5" />
        <ellipse cx="138" cy="126" rx="9" ry="5" />
      </g>
    </svg>
  )
}

export function Codigos({ onVoltar, onFps }: { onVoltar: () => void; onFps: () => void }) {
  const [texto, setTexto] = useState('')
  const [enviado, setEnviado] = useState('')
  const fps = chave(enviado) === 'fps'
  const personagem = PERSONAGENS[chave(enviado)]
  const enviar = (e: FormEvent) => {
    e.preventDefault()
    setEnviado(texto)
    if (chave(texto) === 'fps') onFps()
  }
  return (
    <section className="codigos">
      <CabecalhoTela titulo={TEXTOS.codigos} icone="🔑" onVoltar={onVoltar} />
      <form className="digitar-form" onSubmit={enviar}>
        <input type="text" value={texto} onChange={(e) => setTexto(e.target.value)} aria-label={TEXTOS.campoCodigo} placeholder={TEXTOS.campoCodigo} autoComplete="off" />
        <button type="submit">{TEXTOS.enviar}</button>
      </form>
      <div aria-live="polite" style={{ textAlign: 'center' }}>
        {personagem ? <Personagem {...personagem} nome={enviado} /> : enviado && <p>{fps ? `✓ ${TEXTOS.configuracoes} → ${TEXTOS.mostrarFps}` : TEXTOS.codigoDesconhecido}</p>}
      </div>
    </section>
  )
}
