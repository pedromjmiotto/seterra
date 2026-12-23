import { lerRegistro, salvar } from './salvar'
// Desafio diário sem servidor: o mesmo dia gera as mesmas perguntas em qualquer aparelho.
import type { Pais } from '../data/paises'
import { montarRodada, type Pergunta } from './perguntas'

export const TAMANHO_DESAFIO = 10

// Dia local no formato AAAA-MM-DD.
export function chaveDia(d: Date = new Date()): string {
  const m = String(d.getMonth() + 1).padStart(2, '0')
  const dia = String(d.getDate()).padStart(2, '0')
  return `${d.getFullYear()}-${m}-${dia}`
}

// Hash FNV-1a de 32 bits: texto vira semente.
export function semente(texto: string): number {
  let h = 0x811c9dc5
  for (let i = 0; i < texto.length; i++) {
    h ^= texto.charCodeAt(i)
    h = Math.imul(h, 0x01000193) >>> 0
  }
  return h
}

// Gerador mulberry32: mesma semente, mesma sequência de números entre 0 e 1.
export function aleatorioDe(seed: number): () => number {
  let a = seed >>> 0
  return () => {
    a = (a + 0x6d2b79f5) >>> 0
    let t = a
    t = Math.imul(t ^ (t >>> 15), t | 1)
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61)
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}

export function desafioDoDia(paises: Pais[], dia: string): Pergunta[] {
  return montarRodada(paises, 'misto', TAMANHO_DESAFIO, aleatorioDe(semente(dia)))
}

export interface ResultadoDiario {
  acertos: number
  total: number
  // Presente enquanto o desafio está pela metade (sair não permite recomeçar).
  respondidas?: number
  // Posição das perguntas erradas: o mesmo dia gera as mesmas perguntas.
  erradas?: number[]
}

export const completoNoDia = (r: ResultadoDiario) => (r.respondidas ?? r.total) >= r.total

const CHAVE = 'seterra:diario'

export const lerDiario = (): Record<string, ResultadoDiario> => lerRegistro<ResultadoDiario>(CHAVE)

export function registrarDiario(dia: string, r: ResultadoDiario): void {
  try {
    salvar(CHAVE, JSON.stringify({ ...lerDiario(), [dia]: r }))
  } catch {
    // armazenamento indisponível: não grava
  }
}

// Dias com o desafio terminado (calendário e conquistas).
export function diasFeitos(): string[] {
  return Object.entries(lerDiario())
    .filter(([, r]) => completoNoDia(r))
    .map(([dia]) => dia)
}

// Dias seguidos até hoje; hoje ainda sem fazer não quebra a sequência de ontem.
export function sequenciaAtual(dias: string[], hoje: Date = new Date()): number {
  const feitos = new Set(dias)
  const d = new Date(hoje.getFullYear(), hoje.getMonth(), hoje.getDate(), 12)
  if (!feitos.has(chaveDia(d))) d.setDate(d.getDate() - 1)
  let n = 0
  while (feitos.has(chaveDia(d))) {
    n++
    d.setDate(d.getDate() - 1)
  }
  return n
}
