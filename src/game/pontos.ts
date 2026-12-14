import type { Dificuldade } from '../components/GeoMap'

// Quanto vale cada acerto antes do fator de recursos.
export const PONTOS_POR_ACERTO = 10

// Fator por recursos usados: fronteiras visíveis e dicas dão menos pontos.
// Valores de exemplo aprovados pelo usuário, não regra fixa. Dica ainda não existe no app.
export function fatorPontos(dificuldade: Dificuldade, dicas = false): number {
  if (dificuldade === 'fronteiras') return dicas ? 0.25 : 0.5
  return dicas ? 0.75 : 1
}

export function pontuar(acertos: number, dificuldade: Dificuldade, dicas = false): number {
  return Math.round(acertos * PONTOS_POR_ACERTO * fatorPontos(dificuldade, dicas))
}
