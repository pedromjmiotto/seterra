import { TEXTOS } from '../textos'

// Lê um registro por chave (dia, quiz, item). O que veio estragado fica de fora, em vez de derrubar o app.
export function lerRegistro<T>(chave: string): Record<string, T> {
  try {
    const bruto = Object.entries((JSON.parse(localStorage.getItem(chave) ?? '{}') ?? {}) as Record<string, T>)
    return Object.fromEntries(bruto.filter(([, v]) => v !== null && typeof v === 'object'))
  } catch {
    return {}
  }
}

// O painel do computador se atualiza quando algo é gravado.
export const SALVOU = 'peterra:salvou'

let avisado = false

// Grava no aparelho; se não der (cheio ou bloqueado), avisa uma vez em vez de perder o resultado em silêncio.
export function salvar(chave: string, valor: string): void {
  try {
    localStorage.setItem(chave, valor)
    globalThis.dispatchEvent?.(new Event(SALVOU))
  } catch {
    if (avisado) return
    avisado = true
    window.alert(TEXTOS.erroSalvar)
  }
}
