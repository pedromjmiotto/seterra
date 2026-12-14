import { salvar } from './salvar'
// Recorde = menor tempo (ms) para concluir um quiz num modo. Falha de armazenamento só não grava o recorde.
export type Modo = 'clicar' | 'digitar'

// Cada dificuldade tem o seu recorde; "fronteiras" mantém a chave antiga.
const chave = (quizId: string, modo: Modo, dificuldade: string) => `seterra:recorde:${quizId}:${modo}${dificuldade === 'fronteiras' ? '' : `:${dificuldade}`}`

export function lerRecorde(quizId: string, modo: Modo, dificuldade = 'fronteiras'): number | null {
  try {
    const bruto = localStorage.getItem(chave(quizId, modo, dificuldade))
    const n = bruto === null ? NaN : Number(bruto)
    return Number.isFinite(n) && n > 0 ? n : null
  } catch {
    return null
  }
}

export function registrarRecorde(quizId: string, modo: Modo, tempoMs: number, dificuldade = 'fronteiras'): void {
  try {
    const atual = lerRecorde(quizId, modo, dificuldade)
    if (atual === null || tempoMs < atual) salvar(chave(quizId, modo, dificuldade), String(tempoMs))
  } catch {
    // armazenamento indisponível: segue sem gravar
  }
}
