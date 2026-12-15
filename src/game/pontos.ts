import type { Dificuldade } from '../components/GeoMap'

// Quanto vale cada acerto antes do fator de recursos.
export const PONTOS_POR_ACERTO = 10

// Fator por recurso usado: fronteiras visíveis dão menos pontos.
// Valor de exemplo aprovado pelo usuário, não regra fixa. Dicas foram tiradas do app.
export function fatorPontos(dificuldade: Dificuldade): number {
  return dificuldade === 'fronteiras' ? 0.5 : 1
}

export function pontuar(acertos: number, dificuldade: Dificuldade): number {
  return Math.round(acertos * PONTOS_POR_ACERTO * fatorPontos(dificuldade))
}
