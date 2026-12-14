// Cópia do progresso: todas as chaves do PeTerra no localStorage, num arquivo JSON.
const PREFIXO = 'seterra:'

export function exportarProgresso(armazenamento: Storage = localStorage): string {
  const dados: Record<string, string> = {}
  for (let i = 0; i < armazenamento.length; i++) {
    const k = armazenamento.key(i)!
    if (k.startsWith(PREFIXO)) dados[k] = armazenamento.getItem(k)!
  }
  return JSON.stringify({ app: 'peterra', dados })
}

// Valida tudo antes de gravar: arquivo estranho não altera nada. Devolve falso nesse caso.
export function importarProgresso(texto: string, armazenamento: Storage = localStorage): boolean {
  try {
    const j = JSON.parse(texto) as { app?: unknown; dados?: unknown }
    if (j.app !== 'peterra' || typeof j.dados !== 'object' || j.dados === null) return false
    const pares = Object.entries(j.dados)
    const valido = ([k, v]: [string, unknown]) => {
      if (!k.startsWith(PREFIXO) || typeof v !== 'string') return false
      let negativo = false
      JSON.parse(v, (_, x) => ((negativo ||= typeof x === 'number' && x < 0), x))
      return !negativo
    }
    if (pares.length === 0 || !pares.every(valido)) return false
    for (const [k, v] of pares) armazenamento.setItem(k, v as string)
    return true
  } catch {
    return false
  }
}
