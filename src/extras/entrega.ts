import { normalizar } from '../game/normalizar'

// Palavras comuns em nomes de países, que não dizem qual é ("States" pegava "Statue of Liberty").
const GENERICAS = new Set(['united', 'states', 'estados', 'unidos', 'islands', 'ilhas', 'republic', 'republica'])

// O texto traz o nome do país ou o gentílico ("Peso chileno" para Chile), o que entrega a resposta?
// Compara o começo das palavras de 4 letras ou mais. shortcut: gentílico de raiz diferente passa ("Iene japonês"), só uma lista por idioma pegaria.
export function entrega(texto: string, paises: string[]): boolean {
  const alvo = ` ${normalizar(texto)}`
  return paises.some((p) => normalizar(p).split(' ').some((w) => w.length > 3 && !GENERICAS.has(w) && alvo.includes(` ${w.slice(0, Math.max(4, w.length - 2))}`)))
}
