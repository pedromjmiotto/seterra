import { lerRegistro, salvar } from './salvar'
// Repetição espaçada (Leitner, 5 caixas). Lógica pura; o armazenamento fica no fim do arquivo.
export const INTERVALOS_DIAS = [1, 3, 7, 14, 30]
const DIA_MS = 24 * 60 * 60 * 1000

export interface Registro {
  caixa: number // 1 a 5
  proxima: number // timestamp (ms) da próxima revisão
}

export type Status = 'novo' | 'aprendendo' | 'dominado'

// Acerto no dia da revisão sobe uma caixa (até a 5); antes dele, não muda nada: repetir no mesmo dia não prova que ficou na memória. Erro volta para a caixa 1.
export function responder(reg: Registro | undefined, acertou: boolean, agora: number): Registro {
  if (acertou && reg && agora < reg.proxima) return reg
  const caixa = acertou ? Math.min(5, (reg?.caixa ?? 1) + 1) : 1 // item novo começa na caixa 1
  return { caixa, proxima: agora + INTERVALOS_DIAS[caixa - 1] * DIA_MS }
}

export function statusItem(reg: Registro | undefined): Status {
  if (!reg) return 'novo'
  return reg.caixa >= 5 ? 'dominado' : 'aprendendo'
}

// Os que venceram há mais tempo vêm primeiro.
export function vencidos(registros: Record<string, Registro>, agora: number): string[] {
  return Object.keys(registros).filter((id) => registros[id].proxima <= agora).sort((a, b) => registros[a].proxima - registros[b].proxima)
}

// Armazenamento: uma chave com todos os registros. Falha de armazenamento não quebra o jogo.
const CHAVE = 'seterra:leitner'

export const lerRegistros = (): Record<string, Registro> => lerRegistro<Registro>(CHAVE)

export function registrarResposta(id: string, acertou: boolean, agora = Date.now()): void {
  try {
    const regs = lerRegistros()
    regs[id] = responder(regs[id], acertou, agora)
    salvar(CHAVE, JSON.stringify(regs))
  } catch {
    // armazenamento indisponível: segue sem gravar
  }
}

export function esquecerRevisao(prefixos: string[]): void {
  try {
    const regs = Object.entries(lerRegistros()).filter(([id]) => !prefixos.some((p) => id.startsWith(p)))
    salvar(CHAVE, JSON.stringify(Object.fromEntries(regs)))
  } catch {
    // armazenamento indisponível: nada a apagar
  }
}
