import ICONES from '../data/iconesContinentes.json'

const DESENHOS = ICONES as Record<string, { terra: string; fundo?: string; subs: Record<string, string> }>

// Contorno do continente em dourado; com `sub`, só a sub-região fica dourada e o resto, apagado. Gerado por scripts/dados/build-icones-continentes.mjs.
export function IconeContinente({ nome, sub }: { nome: string; sub?: string }) {
  const { terra, fundo = terra, subs } = DESENHOS[nome === 'Américas' ? 'América' : nome]
  return (
    <svg className="icone-continente" viewBox="0 0 48 48" aria-hidden="true" focusable="false">
      <path d={sub ? fundo : terra} className={sub ? 'apagado' : undefined} />
      {sub && <path d={subs[sub]} />}
    </svg>
  )
}
