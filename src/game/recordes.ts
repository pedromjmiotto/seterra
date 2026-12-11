// Recorde = menor tempo (ms) para concluir um quiz num modo. Falha de armazenamento só não grava o recorde.
export type Modo = 'clicar' | 'digitar'

const chave = (quizId: string, modo: Modo) => `seterra:recorde:${quizId}:${modo}`

export function lerRecorde(quizId: string, modo: Modo): number | null {
  try {
    const bruto = localStorage.getItem(chave(quizId, modo))
    const n = bruto === null ? NaN : Number(bruto)
    return Number.isFinite(n) && n > 0 ? n : null
  } catch {
    return null
  }
}

export function registrarRecorde(quizId: string, modo: Modo, tempoMs: number): void {
  try {
    const atual = lerRecorde(quizId, modo)
    if (atual === null || tempoMs < atual) localStorage.setItem(chave(quizId, modo), String(tempoMs))
  } catch {
    // armazenamento indisponível: segue sem gravar
  }
}
