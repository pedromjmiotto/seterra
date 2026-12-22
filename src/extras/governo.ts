export const GOVERNOS = ['constitucional', 'absoluta', 'presidencialista', 'semipresidencialista', 'parlamentarista'] as const
export type Governo = (typeof GOVERNOS)[number]

// Valores de quizPaises.json (Wikidata) para a categoria; os demais ('república', 'império' etc.) são ignorados.
const CATEGORIA: Record<string, Governo> = {
  'monarquia constitucional': 'constitucional',
  'monarquia parlamentarista': 'constitucional',
  'monarquia absoluta': 'absoluta',
  presidencialismo: 'presidencialista',
  semipresidencialismo: 'semipresidencialista',
  'república parlamentarista': 'parlamentarista',
  'república federal parlamentarista': 'parlamentarista',
}

// Valor da fonte errado, antigo ou discutível: o país só não é perguntado.
const FORA = new Set(['BO', 'CG', 'KG', 'VA', 'QA', 'YE', 'IR', 'CV', 'RW', 'AZ', 'GY', 'MR'])

// Só devolve categoria se os valores levarem a exatamente uma.
export function governoDe(cca2: string, valores: string[]): Governo | null {
  if (FORA.has(cca2)) return null
  const categorias = new Set(valores.flatMap((v) => CATEGORIA[v] ?? []))
  return categorias.size === 1 ? [...categorias][0] : null
}
