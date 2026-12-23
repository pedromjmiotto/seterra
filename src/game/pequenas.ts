import { normalizar } from './normalizar'

// Unidades com menos de 10 cidades: havendo duas ou mais no país, o quiz de cidades junta todas num só.
export const MINIMO_SOZINHA = 10

export function juntarPequenas<C extends { nome: string; pop: number }>(unidades: { id: string; nome: string; cidades: C[] }[]): { ids: string[]; cidades: (C & { u: string })[] } | null {
  const pequenas = unidades.filter((u) => u.cidades.length > 0 && u.cidades.length < MINIMO_SOZINHA)
  if (pequenas.length < 2) return null
  const vezes = new Map<string, number>()
  for (const u of pequenas) for (const c of u.cidades) vezes.set(normalizar(c.nome), (vezes.get(normalizar(c.nome)) ?? 0) + 1)
  // O nome é o id da cidade no quiz: repetido entre unidades (comparado como no modo digitar) ganha o nome da unidade. 'u' guarda a origem.
  const cidades = pequenas.flatMap((u) => u.cidades.map((c) => ({ ...c, u: u.id, nome: vezes.get(normalizar(c.nome))! > 1 ? `${c.nome} (${u.nome})` : c.nome })))
  return { ids: pequenas.map((u) => u.id), cidades: cidades.sort((a, b) => b.pop - a.pop) }
}
