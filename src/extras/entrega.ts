import { normalizar } from '../game/normalizar'

// Palavras comuns em nomes de países, que não dizem qual é ("States" pegava "Statue of Liberty").
const GENERICAS = new Set(['united', 'states', 'estados', 'unidos', 'islands', 'ilhas', 'republic', 'republica'])

// O texto traz o nome do país ou o gentílico ("Peso chileno" para Chile), o que entrega a resposta?
// Compara as 4 primeiras letras de cada palavra: "Malásia" e "malaio", "Afeganistão" e "afegane". shortcut: gentílico de raiz diferente passa ("Iene japonês"), só uma lista por idioma pegaria.
export function entrega(texto: string, paises: string[]): boolean {
  // "Canal" e "Kanal" começam como "Canadá" e "Kanada": sem tirar a palavra, nenhum canal do Canadá era perguntado.
  // "Statua" e "Statue" começam como "Stati Uniti" e "Verenigde Staten": a Estátua da Liberdade sumia em italiano e holandês.
  // "Monte" começa como "Montenegro".
  const alvo = ` ${normalizar(texto)}`.replace(/ ([ck]ana[lł]|statu[ae])\S*| monte?(?= )/g, ' ')
  return paises.some((p) => normalizar(p).split(' ').some((w) => w.length > 3 && !GENERICAS.has(w) && alvo.includes(` ${w.slice(0, 4)}`)))
}
