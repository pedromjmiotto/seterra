import { CATALOGO, CATEGORIAS, feitosDe, quizzesFeitos } from './catalogo'
import { degrauDe, pontosDeNivel, SUBIU } from './nivel'
import { anotarRecente } from './recentes'
import { lerRegistro, salvar } from './salvar'
// Estatísticas por quiz e modo, e conquistas. A função `atualizar` é pura; o armazenamento fica embaixo.
// Precisão: no clicar, acertos de primeira sobre o total; no digitar, itens encontrados sobre o total.
export interface Estatistica {
  partidas: number
  completas: number
  melhorTempo: number | null
  acertos: number
  total: number
  perfeitas: number
  // Tempo jogado, somado desde a 0.119.0: o de antes não era guardado.
  tempo?: number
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
      tempo: (e.tempo ?? 0) + r.tempoMs,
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

// Metas em degraus. O nome de cada uma sai de nomeMeta (Estatisticas.tsx); as de quizzes contam pelo catálogo.
const METAS = {
  partidas: [100, 250, 500, 1000],
  quizzes: [10, 25, 50, 100, 250, 500],
  perfeitas: [10, 25, 50, 100],
  acertos: [100, 1000, 5000, 10000],
  horas: [1, 5, 10, 25, 50],
  dias: [14, 30, 100],
  estados: [5, 25, 50, 100],
  capitais: [5, 25, 50, 100],
  cidades: [10, 50, 100, 250],
  bandeiras: [5, 10, 25],
  extras: [10, 25, CATALOGO.extras.length],
}
export type Meta = keyof typeof METAS
export type ItemConquista =
  | { tipo: 'classica'; id: Conquista; feita: boolean }
  | { tipo: 'meta'; id: Meta; meta: number; valor: number; feita: boolean }
  // Completar um quiz: o do mundo e os dos continentes.
  | { tipo: 'quiz'; id: string; feita: boolean }

export const tempoJogado = (stats: Estatisticas) => Object.values(stats).reduce((s, e) => s + (e.tempo ?? 0), 0)

// Todas as conquistas, na ordem da tela.
export function todasAsConquistas(stats: Estatisticas, diarioDias: string[]): ItemConquista[] {
  const classicas = conquistas(stats, diarioDias)
  const feitos = quizzesFeitos(stats)
  const soma = (campo: 'partidas' | 'perfeitas' | 'acertos') => Object.values(stats).reduce((s, e) => s + e[campo], 0)
  const valores: Record<Meta, number> = {
    partidas: soma('partidas'),
    quizzes: CATEGORIAS.reduce((n, c) => n + feitosDe(c, feitos), 0),
    perfeitas: soma('perfeitas'),
    acertos: soma('acertos'),
    horas: Math.floor(tempoJogado(stats) / 3_600_000),
    dias: maiorSequenciaDias(diarioDias),
    ...(Object.fromEntries((['estados', 'capitais', 'cidades', 'bandeiras', 'extras'] as const).map((c) => [c, feitosDe(c, feitos)])) as Record<'estados' | 'capitais' | 'cidades' | 'bandeiras' | 'extras', number>),
  }
  return [
    ...CONQUISTAS.map((id) => ({ tipo: 'classica' as const, id, feita: classicas.has(id) })),
    ...CATALOGO.mapas.filter((id) => id === 'mundo' || id.startsWith('cont:')).map((id) => ({ tipo: 'quiz' as const, id, feita: feitos.has(id) })),
    ...(Object.keys(METAS) as Meta[]).flatMap((id) => METAS[id].map((meta) => ({ tipo: 'meta' as const, id, meta, valor: valores[id], feita: valores[id] >= meta }))),
  ]
}

const CHAVE = 'seterra:estatisticas'

export const lerEstatisticas = (): Estatisticas => lerRegistro<Estatistica>(CHAVE)

export function registrarPartida(quizId: string, modo: string, r: Resultado): void {
  try {
    const antes = lerEstatisticas()
    const depois = atualizar(antes, quizId, modo, r)
    salvar(CHAVE, JSON.stringify(depois))
    anotarRecente(quizId)
    const degrau = degrauDe(pontosDeNivel(depois))
    if (degrau > degrauDe(pontosDeNivel(antes))) window.dispatchEvent(new CustomEvent(SUBIU, { detail: degrau }))
  } catch {
    // armazenamento indisponível: não grava
  }
}
