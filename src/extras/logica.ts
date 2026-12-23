// Lógica pura dos quizzes de vizinhos, maior população e rota.
import { embaralhar } from '../game/perguntas'

export type Vizinhos = Record<string, string[]>

// Menor número de fronteiras de cada país até o destino.
export function distancias(v: Vizinhos, destino: string): Map<string, number> {
  const d = new Map([[destino, 0]])
  const fila = [destino]
  for (let i = 0; i < fila.length; i++)
    for (const n of v[fila[i]] ?? [])
      if (!d.has(n)) {
        d.set(n, d.get(fila[i])! + 1)
        fila.push(n)
      }
  return d
}

// Sorteia origem e destino separados por 3 a 6 fronteiras.
export function sortearRota(v: Vizinhos, aleatorio: () => number = Math.random): { origem: string; destino: string; minimo: number } {
  for (const destino of embaralhar(Object.keys(v).filter((a) => v[a].length), aleatorio)) {
    const longe = [...distancias(v, destino)].filter(([, n]) => n >= 3 && n <= 6)
    if (longe.length) {
      const [origem, minimo] = longe[Math.floor(aleatorio() * longe.length)]
      return { origem, destino, minimo }
    }
  }
  throw new Error('sem rota')
}

// Um vizinho certo e três países do mesmo continente que não fazem fronteira.
export function perguntaVizinho(v: Vizinhos, alvo: string, continente: string[], aleatorio: () => number = Math.random): { certo: string; opcoes: string[] } {
  const certo = embaralhar(v[alvo], aleatorio)[0]
  const fora = embaralhar(continente.filter((a) => a !== alvo && !v[alvo].includes(a)), aleatorio).slice(0, 3)
  return { certo, opcoes: embaralhar([certo, ...fora], aleatorio) }
}

// Sorteia itens com pelo menos 10% de diferença entre si, ou a pedida: a ordem não pode depender do ano ou da fonte do número.
export function sortearDistintos<T>(lista: T[], valor: (x: T) => number, quantos: number, minimo = 1.1, aleatorio: () => number = Math.random): T[] {
  const escolhidos: T[] = []
  for (const x of embaralhar(lista, aleatorio)) {
    if (escolhidos.length === quantos) break
    if (escolhidos.every((y) => Math.max(valor(x), valor(y)) >= minimo * Math.min(valor(x), valor(y)))) escolhidos.push(x)
  }
  return escolhidos
}
