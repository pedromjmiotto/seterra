// Estatísticas por quiz e modo, e conquistas. A função `atualizar` é pura; o armazenamento fica embaixo.
// Precisão: no clicar, acertos de primeira sobre o total; no digitar, itens encontrados sobre o total.
export interface Estatistica {
  partidas: number
  completas: number
  melhorTempo: number | null
  acertos: number
  total: number
  perfeitas: number
}
export type Estatisticas = Record<string, Estatistica>

export interface Resultado {
  tempoMs: number
  acertos: number
  total: number
  completo: boolean
}

const VAZIA: Estatistica = { partidas: 0, completas: 0, melhorTempo: null, acertos: 0, total: 0, perfeitas: 0 }

export const chaveEstatistica = (quizId: string, modo: string) => `${quizId}:${modo}`

export function atualizar(stats: Estatisticas, quizId: string, modo: string, r: Resultado): Estatisticas {
  const k = chaveEstatistica(quizId, modo)
  const e = stats[k] ?? VAZIA
  const perfeita = r.completo && modo === 'clicar' && r.acertos === r.total
  return {
    ...stats,
    [k]: {
      partidas: e.partidas + 1,
      completas: e.completas + (r.completo ? 1 : 0),
      melhorTempo: r.completo ? (e.melhorTempo === null ? r.tempoMs : Math.min(e.melhorTempo, r.tempoMs)) : e.melhorTempo,
      acertos: e.acertos + r.acertos,
      total: e.total + r.total,
      perfeitas: e.perfeitas + (perfeita ? 1 : 0),
    },
  }
}

export const precisao = (e: Estatistica): number => (e.total === 0 ? 0 : e.acertos / e.total)

// Conquistas simples, calculadas a partir das estatísticas. `diario`: se o desafio do dia já foi feito.
export const CONQUISTAS = ['primeira-partida', 'perfeito', 'precisao-90', 'um-minuto', 'diario'] as const
export type Conquista = (typeof CONQUISTAS)[number]

export function conquistas(stats: Estatisticas, diario: boolean): Set<Conquista> {
  const todas = Object.values(stats)
  const ok = new Set<Conquista>()
  if (todas.some((e) => e.partidas > 0)) ok.add('primeira-partida')
  if (todas.some((e) => e.perfeitas > 0)) ok.add('perfeito')
  if (todas.some((e) => e.completas > 0 && precisao(e) >= 0.9)) ok.add('precisao-90')
  if (todas.some((e) => e.melhorTempo !== null && e.melhorTempo < 60_000)) ok.add('um-minuto')
  if (diario) ok.add('diario')
  return ok
}

const CHAVE = 'seterra:estatisticas'

export function lerEstatisticas(): Estatisticas {
  try {
    return JSON.parse(localStorage.getItem(CHAVE) ?? '{}') as Estatisticas
  } catch {
    return {}
  }
}

export function registrarPartida(quizId: string, modo: string, r: Resultado): void {
  try {
    localStorage.setItem(CHAVE, JSON.stringify(atualizar(lerEstatisticas(), quizId, modo, r)))
  } catch {
    // armazenamento indisponível: não grava
  }
}
