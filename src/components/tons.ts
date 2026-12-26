import type { Item } from '../data/geo'

// Coloração gulosa: estados que dividem algum vértice são vizinhos e recebem tons diferentes (0 a 3).
// Guardado por quiz: a conta já vem feita da folga em que o mapa é adiantado.
const PRONTOS = new WeakMap<Item[], Record<string, number>>()
export function tonsVizinhos(features: Item[]): Record<string, number> {
  const pronto = PRONTOS.get(features)
  if (pronto) return pronto
  const donos = new Map<number, string[]>()
  const vizinhos = new Map<string, Set<string>>(features.map((f) => [String(f.id), new Set()]))
  const andar = (c: unknown, id: string) => {
    if (!Array.isArray(c)) return
    if (typeof c[0] !== 'number') return c.forEach((x) => andar(x, id))
    // Centésimos de grau num número só: a chave em texto era um quinto da espera ao abrir a Rússia no celular.
    const chave = Math.round(c[0] * 100) * 100000 + Math.round((c[1] as number) * 100)
    const d = donos.get(chave)
    if (!d) return void donos.set(chave, [id])
    if (d.includes(id)) return
    for (const outro of d) {
      vizinhos.get(id)!.add(outro)
      vizinhos.get(outro)!.add(id)
    }
    d.push(id)
  }
  // O contorno leve guarda os encontros de fronteira com um quarto do trabalho (conferido nos 195 países: nenhum par de vizinhos com a mesma cor).
  for (const f of features) andar(((f.leve ?? f.geometry) as { coordinates?: unknown }).coordinates, String(f.id))
  const tons: Record<string, number> = {}
  // Os de mais vizinhos primeiro: sobra menos caso sem tom livre.
  for (const id of [...vizinhos.keys()].sort((a, b) => vizinhos.get(b)!.size - vizinhos.get(a)!.size)) {
    const usados = new Set([...vizinhos.get(id)!].map((v) => tons[v]))
    tons[id] = [0, 1, 2, 3].find((n) => !usados.has(n)) ?? 0
  }
  PRONTOS.set(features, tons)
  return tons
}
