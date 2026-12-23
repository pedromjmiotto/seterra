// Letras que o NFD não separa em letra e acento: quem não tem a tecla digita a letra simples.
const SIMPLES: Record<string, string> = { ł: 'l', ø: 'o', đ: 'd', ß: 'ss', æ: 'ae', œ: 'oe', ı: 'i', ə: 'e', ɓ: 'b', ɗ: 'd', ƙ: 'k', ƴ: 'y', ʻ: ' ', ʼ: ' ' }

// "N'Djamena" vira "NDjamena", e "Oʻzbekiston" vira "Ozbekiston", como muita gente digita.
export const semApostrofo = (texto: string) => texto.replace(/['’‘ʻʼ`]/g, '')

// Minúsculas, sem acentos, pontuação vira espaço, espaços colapsados.
export function normalizar(texto: string): string {
  return texto
    .normalize('NFD')
    .replace(/\p{M}/gu, '')
    .toLowerCase()
    .replace(/[łøđßæœıəɓɗƙƴʻʼ]/g, (l) => SIMPLES[l])
    .replace(/[^\p{L}\p{N}]+/gu, ' ')
    .trim()
}
