import { normalizar } from '../game/typeMode'

export interface ResultadoBusca {
  id: string
  nome: string
  // Países dentro do quiz: a busca também acha o quiz por eles.
  paises?: string[]
  // Quiz do Modo complexo, que está desligado: não aparece, mas a pesquisa avisa.
  complexo?: boolean
  abrir: () => void
}

// Nome do quiz em qualquer trecho; país só pelo começo da palavra ("oma" acha Omã, não Romênia).
export function buscar(resultados: ResultadoBusca[], texto: string): ResultadoBusca[] {
  const t = normalizar(texto)
  return resultados.filter((r) => normalizar(r.nome).includes(t) || r.paises?.some((p) => ` ${normalizar(p)}`.includes(` ${t}`)))
}
