import { salvar } from './salvar'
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
  // Falso quando houve item revelado: a partida conta, o tempo não.
  valeTempo?: boolean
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
      melhorTempo: r.completo && r.valeTempo !== false ? (e.melhorTempo === null ? r.tempoMs : Math.min(e.melhorTempo, r.tempoMs)) : e.melhorTempo,
      acertos: e.acertos + r.acertos,
      total: e.total + r.total,
      perfeitas: e.perfeitas + (perfeita ? 1 : 0),
    },
  }
}

export const precisao = (e: Estatistica): number => (e.total === 0 ? 0 : e.acertos / e.total)

// Conquistas simples, calculadas a partir das estatísticas. `diario`: se o desafio do dia já foi feito.
export const CONQUISTAS = ['primeira-partida', 'perfeito', 'precisao-90', 'um-minuto', 'diario', 'explorador', 'colecionador', 'tres-perfeitas', 'velocista', 'digitador', 'maratonista', 'semana-diaria'] as const
export type Conquista = (typeof CONQUISTAS)[number]

// Maior sequência de dias seguidos (AAAA-MM-DD) no desafio diário.
export function maiorSequenciaDias(dias: string[]): number {
  const ms = [...new Set(dias)].map((d) => Date.parse(d + 'T00:00:00Z')).sort((a, b) => a - b)
  let melhor = 0
  let atual = 0
  let anterior = NaN
  for (const m of ms) {
    atual = m - anterior === 86_400_000 ? atual + 1 : 1
    melhor = Math.max(melhor, atual)
    anterior = m
  }
  return melhor
}

// `diarioDias`: as datas em que o desafio diário foi feito.
export function conquistas(stats: Estatisticas, diarioDias: string[]): Set<Conquista> {
  const entradas = Object.entries(stats)
  const todas = Object.values(stats)
  const ok = new Set<Conquista>()
  // A chave é "quiz:modo", e o próprio quiz pode ter dois-pontos ("dom:estados:BR"): só o modo sai.
  const quizDe = (k: string) => k.slice(0, k.lastIndexOf(':'))
  const jogados = new Set(entradas.filter(([, e]) => e.partidas > 0).map(([k]) => quizDe(k)))
  const completos = new Set(entradas.filter(([, e]) => e.completas > 0).map(([k]) => quizDe(k)))
  if (todas.some((e) => e.partidas > 0)) ok.add('primeira-partida')
  if (todas.some((e) => e.perfeitas > 0)) ok.add('perfeito')
  if (todas.some((e) => e.completas > 0 && precisao(e) >= 0.9)) ok.add('precisao-90')
  if (todas.some((e) => e.melhorTempo !== null && e.melhorTempo < 60_000)) ok.add('um-minuto')
  if (diarioDias.length > 0) ok.add('diario')
  if (jogados.size >= 3) ok.add('explorador')
  if (completos.size >= 5) ok.add('colecionador')
  if (todas.reduce((s, e) => s + e.perfeitas, 0) >= 3) ok.add('tres-perfeitas')
  if (todas.some((e) => e.melhorTempo !== null && e.melhorTempo < 30_000)) ok.add('velocista')
  if (entradas.some(([k, e]) => k.endsWith(':digitar') && e.completas > 0)) ok.add('digitador')
  if (todas.reduce((s, e) => s + e.partidas, 0) >= 50) ok.add('maratonista')
  if (maiorSequenciaDias(diarioDias) >= 7) ok.add('semana-diaria')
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
    salvar(CHAVE, JSON.stringify(atualizar(lerEstatisticas(), quizId, modo, r)))
  } catch {
    // armazenamento indisponível: não grava
  }
}
