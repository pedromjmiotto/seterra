// Idioma da interface. TEXTOS é uma ligação viva: ao trocar o idioma, quem renderiza de novo já lê o novo dicionário.
import { en } from './en'
import { es } from './es'
import { pt, type Textos } from './pt'
import { fr } from './fr'
import { de } from './de'
import { it } from './it'
import { nl } from './nl'
import { pl } from './pl'
import { ro } from './ro'
import { cs } from './cs'
import { sv } from './sv'
import { hu } from './hu'
import { id } from './id'
import { sw } from './sw'
import { ha } from './ha'
import { yo } from './yo'
import { az } from './az'
import { uz } from './uz'
import { fil } from './fil'

export type Idioma = 'pt' | 'en' | 'es' | 'fr' | 'de' | 'it' | 'nl' | 'pl' | 'ro' | 'cs' | 'sv' | 'hu' | 'id' | 'sw' | 'ha' | 'yo' | 'az' | 'uz' | 'fil'
// Ordem do seletor de idioma: os três de antes primeiro, depois os fáceis.
export const IDIOMAS: Idioma[] = ['pt', 'en', 'es', 'fr', 'de', 'it', 'nl', 'pl', 'ro', 'cs', 'sv', 'hu', 'id', 'sw', 'ha', 'yo', 'az', 'uz', 'fil']

// Idiomas ainda sem dicionário completo caem no inglês (ver PROGRESS.md).
const DICIONARIOS: Partial<Record<Idioma, Textos>> = { pt, en, es, fr, de, it, nl, pl, ro, cs, sv, hu, id, sw, ha, yo, az, uz, fil }

export let IDIOMA: Idioma = 'pt'

// O navegador não traz a pontuação dos números destes idiomas. Cada um usa o formato igual ao seu no CLDR.
const NUMEROS_COMO: Partial<Record<Idioma, Idioma>> = { az: 'de', uz: 'cs', ha: 'en', yo: 'en' }
export let LOCALE_NUMEROS: Idioma = 'pt'
export let TEXTOS: Textos = pt

export function definirIdioma(idioma: Idioma): void {
  IDIOMA = idioma
  LOCALE_NUMEROS = NUMEROS_COMO[idioma] ?? idioma
  TEXTOS = DICIONARIOS[idioma] ?? en
}

// Escolhe o valor do idioma atual; sem valor próprio, usa o inglês e depois o português.
export function porIdioma<T>(valores: Partial<Record<Idioma, T>>, idioma: Idioma = IDIOMA): T | undefined {
  return valores[idioma] ?? valores.en ?? valores.pt
}

// Texto de um dado com um campo por idioma (ex.: { pt, en, es, fr }); sem o idioma, cai no inglês e no português.
export function textoDe(obj: object, idioma: Idioma = IDIOMA): string {
  const v = obj as Partial<Record<Idioma, string>>
  return v[idioma] ?? v.en ?? v.pt ?? ''
}

// O mesmo para dado com identificador em `id`, que é também o código do indonésio: nesse idioma o nome vem de `nomeId`.
export function textoDeItem(item: { id: string; nomeId?: string }): string {
  return textoDe({ ...item, id: item.nomeId })
}

// Nome de cada idioma na própria língua, para o seletor.
export const NOMES_IDIOMAS: Record<Idioma, string> = {
  pt: 'Português', en: 'English', es: 'Español', fr: 'Français', de: 'Deutsch', it: 'Italiano', nl: 'Nederlands', pl: 'Polski', ro: 'Română', cs: 'Čeština', sv: 'Svenska', hu: 'Magyar', id: 'Bahasa Indonesia', sw: 'Kiswahili', ha: 'Hausa', yo: 'Yorùbá', az: 'Azərbaycan', uz: "Oʻzbekcha", fil: 'Filipino',
}
