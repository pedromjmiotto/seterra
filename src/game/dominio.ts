import { salvar } from './salvar'
// Lógica pura e progresso do modo Domínio EUA. Progresso por estado e por nível fica no localStorage.
export const NIVEIS = [5, 10, 20, 50]

export interface OpcaoNivel {
  pedido: number
  efetivo: number
  ajustado: boolean
}

// Estado com menos cidades que o pedido: o quiz usa todas e a tela avisa.
export function opcoesNivel(disponiveis: number): OpcaoNivel[] {
  return NIVEIS.map((pedido) => ({ pedido, efetivo: Math.min(pedido, disponiveis), ajustado: pedido > disponiveis }))
}

export interface Progresso {
  acertos: number
  total: number
  melhorTempoMs: number | null
}

// Domínio de um estado: a melhor fração de acertos entre os níveis já jogados (0 a 1).
export function fracaoDominio(progressos: Progresso[]): number {
  return progressos.reduce((m, p) => Math.max(m, p.total > 0 ? p.acertos / p.total : 0), 0)
}

const chave = (fips: string, nivel: number) => `seterra:dominio:${fips}:${nivel}`

export function lerProgresso(fips: string, nivel: number): Progresso | null {
  try {
    const bruto = localStorage.getItem(chave(fips, nivel))
    return bruto === null ? null : (JSON.parse(bruto) as Progresso)
  } catch {
    return null
  }
}

export function dominioEstado(fips: string): number {
  return fracaoDominio(NIVEIS.flatMap((n) => lerProgresso(fips, n) ?? []))
}

// Guarda o melhor número de acertos e, se concluído, o menor tempo. Falha de armazenamento não quebra o jogo.
export function registrarProgresso(
  fips: string,
  nivel: number,
  r: { acertos: number; total: number; tempoMs: number; completo: boolean },
): void {
  try {
    const atual = lerProgresso(fips, nivel)
    const tempos = [atual?.melhorTempoMs, r.completo ? r.tempoMs : undefined].filter((t): t is number => t != null)
    const novo: Progresso = {
      acertos: Math.max(atual?.acertos ?? 0, r.acertos),
      total: r.total,
      melhorTempoMs: tempos.length ? Math.min(...tempos) : null,
    }
    salvar(chave(fips, nivel), JSON.stringify(novo))
  } catch {
    // armazenamento indisponível: segue sem gravar
  }
}

// Variações de nome de cidade aceitas no modo digitar: St./Saint e Ft./Fort (sem acento e pontuação já é tratado por normalizar).
export function variantesCidade(nome: string): string[] {
  const trocas: [RegExp, string][] = [
    [/\bSt\.? /, 'Saint '],
    [/\bSaint /, 'St. '],
    [/\bFt\.? /, 'Fort '],
    [/\bFort /, 'Ft. '],
  ]
  const variantes = new Set([nome])
  for (const [de, para] of trocas) if (de.test(nome)) variantes.add(nome.replace(de, para))
  return [...variantes]
}

export function aliasesCidades(itens: { id: string; nome: string }[]): Record<string, string> {
  const r: Record<string, string> = {}
  for (const i of itens) for (const v of variantesCidade(i.nome)) r[v] = i.id
  return r
}

// Cor pelo domínio: cinza sem progresso, amarelo parcial, verde completo (azul no modo daltonismo).
export function corDominio(fracao: number): string {
  if (fracao <= 0) return 'var(--dominio-nenhum)'
  return fracao >= 1 ? 'var(--dominio-completo)' : 'var(--dominio-parcial)'
}
