import OUTROS from './aliasesIdiomas.json'
import NOMES_ACEITOS from './nomesAceitos.json'
import type { Idioma } from '../i18n/idiomas'

// Apelidos aceitos na resposta, apontando para o id do item (ISO alpha-2).
// Cada um foi conferido na Wikipédia em português (scripts/validacao/conferir-aliases.mjs): cai no mesmo artigo do nome oficial.
const ALIASES_PT: Record<string, string> = {
  Holanda: 'NL',
  EUA: 'US',
  'Estados Unidos da América': 'US',
  'Tchéquia': 'CZ',
  'República Tcheca': 'CZ',
  'Costa do Marfim': 'CI',
  'Côte d\'Ivoire': 'CI',
  'Suazilândia': 'SZ',
  Eswatini: 'SZ',
  'Birmânia': 'MM',
  Mianmar: 'MM',
  'Casaquistão': 'KZ',
  'Quirguizistão': 'KG',
  'Turquemenistão': 'TM',
  'Usbequistão': 'UZ',
  'Tadjiquistão': 'TJ',
  'Trinidad e Tobago': 'TT',
  'São Cristóvão e Neves': 'KN',
  Vaticano: 'VA',
  RPDC: 'KP',
  'República Árabe Síria': 'SY',
  'Irã': 'IR',
  'Bósnia e Herzegovina': 'BA',
  'Confederação Helvética': 'CH',
  EAU: 'AE',
  'República Popular da China': 'CN',
  'Timor Leste': 'TL',
  'Timor-Leste': 'TL',
}

export const ALIASES = ALIASES_PT

// Apelidos no idioma do jogo (en e es: scripts/validacao/conferir-aliases-idiomas.mjs; os outros: scripts/dados/build-nomes-paises.mjs).
export function aliasesDe(idioma: Idioma): Record<string, string> {
  return idioma === 'pt' ? ALIASES_PT : ({ ...NOMES_ACEITOS, ...OUTROS } as Partial<Record<Idioma, Record<string, string>>>)[idioma] ?? {}
}
