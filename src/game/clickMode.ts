// Lógica pura do modo clicar. Sem tempo nem interface: o cronômetro fica no componente.

export const ERROS_PARA_REVELAR = 3

export interface EstadoClicar {
  ordem: string[]
  atual: number
  errosItem: number
  erros: number
  errosPorItem: Record<string, number>
  resolvidos: Record<string, 'acerto' | 'revelado'>
  // Depois de ERROS_PARA_REVELAR erros seguidos, o alvo pisca e só sai quando for clicado.
  revelando: boolean
}

export type Resultado = 'acerto' | 'erro' | 'revelar' | 'revelado' | 'ignorado' | 'fim'

// Embaralha uma vez (Fisher-Yates); cada item aparece exatamente uma vez.
export function iniciarClicar(ids: string[], aleatorio: () => number = Math.random): EstadoClicar {
  const ordem = [...ids]
  for (let i = ordem.length - 1; i > 0; i--) {
    const j = Math.floor(aleatorio() * (i + 1))
    ;[ordem[i], ordem[j]] = [ordem[j], ordem[i]]
  }
  return { ordem, atual: 0, errosItem: 0, erros: 0, errosPorItem: {}, resolvidos: {}, revelando: false }
}

export function alvoAtual(e: EstadoClicar): string | undefined {
  return e.ordem[e.atual]
}

export function concluido(e: EstadoClicar): boolean {
  return e.atual >= e.ordem.length
}

export function progresso(e: EstadoClicar): { feitos: number; total: number } {
  return { feitos: e.atual, total: e.ordem.length }
}

// Itens com pelo menos um erro, na ordem em que apareceram.
export function itensErrados(e: EstadoClicar): string[] {
  return e.ordem.filter((id) => (e.errosPorItem[id] ?? 0) > 0)
}

function avancar(e: EstadoClicar, alvo: string, tipo: 'acerto' | 'revelado'): EstadoClicar {
  return {
    ...e,
    atual: e.atual + 1,
    errosItem: 0,
    revelando: false,
    resolvidos: { ...e.resolvidos, [alvo]: tipo },
  }
}

export function clicar(e: EstadoClicar, id: string): { estado: EstadoClicar; resultado: Resultado } {
  if (concluido(e)) return { estado: e, resultado: 'fim' }
  const alvo = e.ordem[e.atual]
  // Alvo revelado só sai quando clicado; os outros cliques não contam como erro.
  if (e.revelando) {
    return id === alvo ? { estado: avancar(e, alvo, 'revelado'), resultado: 'revelado' } : { estado: e, resultado: 'ignorado' }
  }
  if (id === alvo) return { estado: avancar(e, alvo, 'acerto'), resultado: 'acerto' }
  // Região já resolvida não conta como erro.
  if (id in e.resolvidos) return { estado: e, resultado: 'ignorado' }

  const errosItem = e.errosItem + 1
  const errosPorItem = { ...e.errosPorItem, [alvo]: (e.errosPorItem[alvo] ?? 0) + 1 }
  const erros = e.erros + 1
  if (errosItem >= ERROS_PARA_REVELAR) {
    return { estado: { ...e, erros, errosItem, errosPorItem, revelando: true }, resultado: 'revelar' }
  }
  return { estado: { ...e, erros, errosItem, errosPorItem }, resultado: 'erro' }
}

// Pular: o alvo vai para o fim da fila. Revelado (piscando) não pula.
export function pular(e: EstadoClicar): EstadoClicar {
  if (e.revelando || e.ordem.length - e.atual < 2) return e
  const ordem = [...e.ordem]
  ordem.push(...ordem.splice(e.atual, 1))
  return { ...e, ordem, errosItem: 0 }
}
