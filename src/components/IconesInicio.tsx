import type { CSSProperties } from 'react'

// Ícones de traço do app: desenhados aqui, sem arquivos externos (funciona offline).
export type NomeIcone = 'lupa' | 'recentrar' | 'cadeado' | 'aviso' | 'treino' | 'estudo' | 'diario' | 'globo' | 'mapa' | 'bandeira' | 'predio' | 'grafico' | 'quebraCabeca' | 'fogo' | 'revisao' | 'marcador' | 'trofeu' | 'controle' | 'tela' | 'som' | 'dados' | 'coracao'

const CAMINHOS: Record<NomeIcone, string> = {
  lupa: 'M10.5 4a6.5 6.5 0 1 0 0 13 6.5 6.5 0 0 0 0-13zM15.5 15.5 21 21',
  treino: 'M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18zm4.5 4.5-2.5 6-6 2.5 2.5-6z',
  estudo: 'M4 5h6a2 2 0 0 1 2 2v12a2 2 0 0 0-2-2H4zM20 5h-6a2 2 0 0 0-2 2v12a2 2 0 0 1 2-2h6z',
  diario: 'M4 6h16v14H4zM4 10h16M8 3v4M16 3v4',
  globo: 'M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18zM3 12h18M12 3c-3 3-3 15 0 18M12 3c3 3 3 15 0 18',
  mapa: 'M9 4 3 6v14l6-2 6 2 6-2V4l-6 2zM9 4v14M15 6v14',
  bandeira: 'M5 21V4M5 4h12l-2 4 2 4H5',
  predio: 'M3 10 12 4l9 6M5 10v8M9 10v8M15 10v8M19 10v8M3 20h18',
  grafico: 'M4 20h16M7 16v-5M12 16V7M17 16v-9',
  fogo: 'M12 3c.6 3.4 5.5 5.6 5.5 11a5.5 5.5 0 0 1-11 0c0-2.2 1-3.7 2.2-4.7.3 1.4 1 2 1.7 2.2C10.2 8.5 10.3 5.5 12 3z',
  revisao: 'M4 12a8 8 0 0 1 14-5.3L20 9M20 4v5h-5M20 12a8 8 0 0 1-14 5.3L4 15M4 20v-5h5',
  marcador: 'M12 21s7-6.5 7-11.5a7 7 0 0 0-14 0C5 14.5 12 21 12 21zM12 7.5a2 2 0 1 0 0 4 2 2 0 0 0 0-4z',
  trofeu: 'M8 4h8v6a4 4 0 0 1-8 0zM8 6H4v1a4 4 0 0 0 4 4M16 6h4v1a4 4 0 0 1-4 4M12 14v4M8 20h8',
  controle: 'M7 7h10a5 5 0 0 1 5 6l-.7 3a2.5 2.5 0 0 1-4.5.8L15.5 15h-7l-1.3 1.8a2.5 2.5 0 0 1-4.5-.8L2 13a5 5 0 0 1 5-6zM8 9.5v3M6.5 11h3M16 11h.01',
  tela: 'M3 5h18v12H3zM9 21h6M12 17v4',
  som: 'M4 9h4l5-4v14l-5-4H4zM16.5 9a4 4 0 0 1 0 6M19 6.5a8 8 0 0 1 0 11',
  dados: 'M4 4h16v5H4zM4 9v11h16V9M9.5 13h5',
  coracao: 'M12 20.5C5.5 16 3 12.5 3 9a4.8 4.8 0 0 1 9-2.3A4.8 4.8 0 0 1 21 9c0 3.5-2.5 7-9 11.5z',
  // Estes três eram caracteres (⟲ 🔒 ℹ) que a fonte do jogo não tem: procurar outra no aparelho parava a tela na primeira vez.
  recentrar: 'M5 5v5h5M5.5 10a7.5 7.5 0 1 1-1 4',
  cadeado: 'M6 11h12v9H6zM8.5 11V8a3.5 3.5 0 0 1 7 0v3',
  aviso: 'M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18zM12 11v5.5M12 7.5h.01',
  quebraCabeca: 'M4 7h5a3 3 0 0 1 6 0h5v4a3 3 0 0 1 0 6v4H4v-4a3 3 0 0 0 0-6z',
}

export function IconeInicio({ nome, style }: { nome: NomeIcone; style?: CSSProperties }) {
  return (
    <svg className="icone-inicio" viewBox="0 0 24 24" aria-hidden="true" focusable="false" style={style}>
      <path d={CAMINHOS[nome]} fill="none" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" strokeLinecap="round" />
    </svg>
  )
}
