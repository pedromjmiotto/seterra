import { fracao, lerProgresso, porcento } from '../game/dominio'
import { formatarTempo } from '../game/tempo'
import { TEXTOS } from '../textos'

// Porcentagem e melhor tempo de um nível do quiz de cidades.
export function progressoTexto(id: string, nivel: number): string {
  const p = lerProgresso(id, nivel)
  // Sem quebra: no texto grande, "Sem" ficava numa linha e "progresso" na outra.
  if (!p) return TEXTOS.semProgresso.replaceAll(' ', '\u00a0')
  const melhor = p.melhorTempoMs === null ? '' : ` · ${TEXTOS.melhorTempo}: ${formatarTempo(p.melhorTempoMs)}`
  return `${porcento(fracao(p))}${melhor}`
}
