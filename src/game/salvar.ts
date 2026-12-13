import { TEXTOS } from '../textos'

let avisado = false

// Grava no aparelho; se não der (cheio ou bloqueado), avisa uma vez em vez de perder o resultado em silêncio.
export function salvar(chave: string, valor: string): void {
  try {
    localStorage.setItem(chave, valor)
  } catch {
    if (avisado) return
    avisado = true
    window.alert(TEXTOS.erroSalvar)
  }
}
