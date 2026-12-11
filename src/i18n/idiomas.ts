// Idioma da interface. TEXTOS é uma ligação viva: ao trocar o idioma, quem renderiza de novo já lê o novo dicionário.
import { en } from './en'
import { es } from './es'
import { pt, type Textos } from './pt'

export type Idioma = 'pt' | 'en' | 'es'
export const IDIOMAS: Idioma[] = ['pt', 'en', 'es']

const DICIONARIOS: Record<Idioma, Textos> = { pt, en, es }

export let IDIOMA: Idioma = 'pt'
export let TEXTOS: Textos = pt

export function definirIdioma(idioma: Idioma): void {
  IDIOMA = idioma
  TEXTOS = DICIONARIOS[idioma]
}
