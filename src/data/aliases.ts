import OUTROS from './aliasesIdiomas.json'
import NOMES_ACEITOS from './nomesAceitos.json'
import { normalizar } from '../game/normalizar'
import type { Idioma } from '../i18n/idiomas'
import { nomeDoPais } from './nomesPaises'
import { PAISES } from './paises'

// Apelidos aceitos na resposta, apontando para o id do item (ISO alpha-2).
// Cada um foi conferido na Wikipédia em português (scripts/validacao/conferir-aliases.mjs): cai no mesmo artigo do nome oficial.
const ALIASES_PT: Record<string, string> = {
  Holanda: 'NL',
  'Países Baixos': 'NL',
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

// Apelidos no idioma do jogo (scripts/dados/build-nomes-paises.mjs; em en e es, também scripts/validacao/conferir-aliases-idiomas.mjs).
function apelidosDe(idioma: Idioma): Record<string, string> {
  type Apelidos = Partial<Record<Idioma, Record<string, string>>>
  return idioma === 'pt' ? ALIASES_PT : { ...(NOMES_ACEITOS as Apelidos)[idioma], ...(OUTROS as Apelidos)[idioma] }
}

// Os apelidos do idioma e, junto, o nome em inglês ("Germany" para "Alemanha"), menos o que já é nome de outro país no idioma.
export function aliasesDe(idioma: Idioma): Record<string, string> {
  const proprios = apelidosDe(idioma)
  if (idioma === 'en') return proprios
  const nomes = PAISES.map((p): [string, string] => [nomeDoPais(p.alpha2, p.nome, idioma), p.alpha2])
  const dono = new Map([...Object.entries(proprios), ...nomes].map(([nome, id]) => [normalizar(nome), id]))
  const ingles = [...PAISES.map((p): [string, string] => [nomeDoPais(p.alpha2, p.nome, 'en'), p.alpha2]), ...Object.entries(apelidosDe('en'))]
  return { ...Object.fromEntries(ingles.filter(([nome, id]) => (dono.get(normalizar(nome)) ?? id) === id)), ...proprios }
}
