// Zera recordes (tempo e contrarrelógio) e estatísticas de um só quiz. Não mexe nos outros quizzes.
const PREFIXOS = (quizId: string) => [`seterra:recorde:${quizId}:`, `seterra:relogio:${quizId}:`, `seterra:hist:${quizId}:`]
const ESTATISTICAS = 'seterra:estatisticas'

// Só estes aparecem na tela de zerar: nos outros não há nada para apagar.
export function temProgresso(quizId: string, armazenamento: Storage = localStorage): boolean {
  const chaves = Array.from({ length: armazenamento.length }, (_, i) => armazenamento.key(i)!)
  // Procura a chave no texto guardado: vale até para estatísticas ilegíveis.
  return chaves.some((k) => PREFIXOS(quizId).some((p) => k.startsWith(p))) || (armazenamento.getItem(ESTATISTICAS) ?? '').includes(`"${quizId}:`)
}

export function zerarQuiz(quizId: string, armazenamento: Storage = localStorage): void {
  const apagar: string[] = []
  for (let i = 0; i < armazenamento.length; i++) {
    const k = armazenamento.key(i)!
    if (PREFIXOS(quizId).some((p) => k.startsWith(p))) apagar.push(k)
  }
  apagar.forEach((k) => armazenamento.removeItem(k))
  try {
    const bruto = armazenamento.getItem(ESTATISTICAS)
    if (bruto === null) return
    const e = JSON.parse(bruto) as Record<string, unknown>
    for (const k of Object.keys(e)) if (k.startsWith(`${quizId}:`)) delete e[k]
    armazenamento.setItem(ESTATISTICAS, JSON.stringify(e))
  } catch {
    // estatísticas ilegíveis ficam como estão
  }
}
