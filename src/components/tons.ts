import type { Item } from '../data/geo'

// Coloração gulosa: estados que dividem algum vértice são vizinhos e recebem tons diferentes (0 a 3).
export function tonsVizinhos(features: Item[]): Record<string, number> {
  const donos = new Map<string, Set<string>>()
  const vizinhos = new Map<string, Set<string>>(features.map((f) => [String(f.id), new Set()]))
  const andar = (c: unknown, id: string) => {
    if (!Array.isArray(c)) return
    if (typeof c[0] !== 'number') return c.forEach((x) => andar(x, id))
    const chave = `${c[0].toFixed(2)},${(c[1] as number).toFixed(2)}`
    const d = donos.get(chave) ?? new Set<string>()
    for (const outro of d) {
      if (outro === id) continue
      vizinhos.get(id)!.add(outro)
      vizinhos.get(outro)!.add(id)
    }
    donos.set(chave, d.add(id))
  }
  for (const f of features) andar((f.geometry as { coordinates?: unknown }).coordinates, String(f.id))
  const tons: Record<string, number> = {}
  // Os de mais vizinhos primeiro: sobra menos caso sem tom livre.
  for (const id of [...vizinhos.keys()].sort((a, b) => vizinhos.get(b)!.size - vizinhos.get(a)!.size)) {
    const usados = new Set([...vizinhos.get(id)!].map((v) => tons[v]))
    tons[id] = [0, 1, 2, 3].find((n) => !usados.has(n)) ?? 0
  }
  return tons
}
