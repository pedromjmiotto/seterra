// Lógica pura do modo digitar. Correspondência sempre exata, nunca por prefixo ou semelhança.
import { ALIASES } from '../data/aliases'

export interface ItemDigitar {
  id: string
  nome: string
}

export interface EstadoDigitar {
  ids: string[]
  indice: Map<string, string>
  encontrados: string[]
  desistiu: boolean
}

export type ResultadoDigitar = 'acerto' | 'repetido' | 'erro' | 'vazio' | 'encerrado'

// Minúsculas, sem acentos, pontuação vira espaço, espaços colapsados.
export function normalizar(texto: string): string {
  return texto
    .normalize('NFD')
    .replace(/\p{M}/gu, '')
    .toLowerCase()
    .replace(/[^\p{L}\p{N}]+/gu, ' ')
    .trim()
}

// Nome oficial e apelidos (só os que apontam para itens do quiz) viram chaves exatas.
export function indiceNomes(itens: ItemDigitar[], aliases: Record<string, string> = ALIASES): Map<string, string> {
  const ids = new Set(itens.map((i) => i.id))
  const indice = new Map<string, string>()
  const adicionar = (nome: string, id: string) => {
    const chave = normalizar(nome)
    if (!chave) return
    const atual = indice.get(chave)
    if (atual !== undefined && atual !== id) throw new Error(`Nome ambíguo: "${nome}"`)
    indice.set(chave, id)
  }
  for (const item of itens) adicionar(item.nome, item.id)
  for (const [apelido, id] of Object.entries(aliases)) {
    if (ids.has(id)) adicionar(apelido, id)
  }
  return indice
}

export function iniciarDigitar(itens: ItemDigitar[], aliases: Record<string, string> = ALIASES): EstadoDigitar {
  return {
    ids: itens.map((i) => i.id),
    indice: indiceNomes(itens, aliases),
    encontrados: [],
    desistiu: false,
  }
}

export function tentar(e: EstadoDigitar, texto: string): { estado: EstadoDigitar; resultado: ResultadoDigitar; id?: string } {
  if (e.desistiu || concluido(e)) return { estado: e, resultado: 'encerrado' }
  const chave = normalizar(texto)
  if (!chave) return { estado: e, resultado: 'vazio' }
  const id = e.indice.get(chave)
  if (id === undefined) return { estado: e, resultado: 'erro' }
  if (e.encontrados.includes(id)) return { estado: e, resultado: 'repetido', id }
  return { estado: { ...e, encontrados: [...e.encontrados, id] }, resultado: 'acerto', id }
}

export function faltantes(e: EstadoDigitar): string[] {
  return e.ids.filter((id) => !e.encontrados.includes(id))
}

export function concluido(e: EstadoDigitar): boolean {
  return e.encontrados.length === e.ids.length
}

export function desistir(e: EstadoDigitar): EstadoDigitar {
  return e.desistiu ? e : { ...e, desistiu: true }
}
