import { normalizar } from './normalizar'

// Unidades com menos de 10 cidades: havendo duas ou mais no país, o quiz de cidades junta todas num só.
export const MINIMO_SOZINHA = 10

type Lugar = { lat: number; lon: number }
// Mesma regra de scripts/dados/build-estados-america.mjs: a menos de 500 m, os dois pontos não se separam no clique.
export const coladas = (a: Lugar, b: Lugar) => Math.hypot((a.lat - b.lat) * 111.2, (a.lon - b.lon) * 111.2 * Math.cos((a.lat * Math.PI) / 180)) < 0.5

export function juntarPequenas<C extends Lugar & { nome: string; pop: number }>(unidades: { id: string; nome: string; cidades: C[] }[]): { ids: string[]; cidades: (C & { u: string })[] } | null {
  const pequenas = unidades.filter((u) => u.cidades.length > 0 && u.cidades.length < MINIMO_SOZINHA)
  if (pequenas.length < 2) return null
  // Lugar de divisa que a fonte põe nas duas unidades: fica o maior.
  const todas = pequenas.flatMap((u) => u.cidades.map((c) => ({ ...c, u: u.id }))).sort((a, b) => b.pop - a.pop)
  const soltas = todas.filter((c, i) => !todas.slice(0, i).some((x) => coladas(x, c)))
  const unidade = new Map(pequenas.map((u) => [u.id, u.nome]))
  const vezes = new Map<string, number>()
  for (const c of soltas) vezes.set(normalizar(c.nome), (vezes.get(normalizar(c.nome)) ?? 0) + 1)
  // O nome é o id da cidade no quiz: repetido entre unidades (comparado como no modo digitar) ganha o nome da unidade. 'u' guarda a origem.
  const cidades = soltas.map((c) => ({ ...c, nome: vezes.get(normalizar(c.nome))! > 1 ? `${c.nome} (${unidade.get(c.u)})` : c.nome }))
  return { ids: pequenas.map((u) => u.id), cidades }
}
