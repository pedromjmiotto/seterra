import { TEXTOS } from '../textos'

// Ícone de cada tela e quiz: emoji do sistema, então funciona offline e sem arquivos extras.
const ICONES: Record<string, string> = {
  europa: '🌍',
  america: '🌎',
  'estados-eua': '🇺🇸',
  mundo: '🌐',
  dominio: '🗺️',
  perguntas: '🏳️',
  estudo: '📚',
  diario: '📅',
  estatisticas: '📊',
}

export function iconeQuiz(id: string): string {
  return ICONES[id] ?? '🗺️'
}

// Cabeçalho de tela: faixa azul-marinho com ícone, título e, se houver, o botão de voltar.
export function CabecalhoTela({ titulo, icone, onVoltar }: { titulo: string; icone?: string; onVoltar?: () => void }) {
  return (
    <header className="hero hero-compacto">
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
