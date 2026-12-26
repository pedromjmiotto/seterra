// Nome de estado/província da América no idioma pedido (Natural Earth; ver DATA_SOURCES.md).
import countries from 'i18n-iso-countries'
import { ESTADOS_EN, nomeEstado } from './geo'
import { APELIDOS_EUA } from './siglasEua'
import NOMES from './estadosAmericaNomes.json'
import PAISES from './estadosAmericaPaises.json'
import { deTexto } from './emTexto'
import { nomeDoPais } from './nomesPaises'
import { porIdioma, type Idioma } from '../i18n/idiomas'

// Países de uma região só, que é o próprio país: a fonte dá outro nome ("Sara Ocidental"), e vale o do país.
const REGIAO_E_O_PAIS = new Set(['KIR+00?', 'SAH+00?', 'MCO+00?'])

export function nomeEstadoAmerica(id: string, idioma: Idioma): string {
  if (REGIAO_E_O_PAIS.has(id)) {
    const a2 = paisDoEstado(id)!
    return nomeDoPais(a2, (PAISES as Record<string, string>)[a2], idioma)
  }
  const nomes = deTexto<Partial<Record<Idioma, string>> | undefined>((NOMES as Record<string, unknown>)[id])
  return (nomes && porIdioma(nomes, idioma)) ?? ''
}

// Códigos do Natural Earth que não são ISO: Sudão do Sul, Gaza, Cisjordânia e Saara Ocidental.
const FORA_DO_ISO: Record<string, string> = { SDS: 'SS', GAZ: 'PS', WEB: 'PS', SAH: 'EH' }

// O começo do id do estado diz o país: "BRA-1311", "MCO+00?" ou "ES-R-...".
export function paisDoEstado(id: string): string | undefined {
  const a3 = /^[A-Z]{3}/.exec(id)?.[0]
  return a3 ? (FORA_DO_ISO[a3] ?? countries.alpha3ToAlpha2(a3)) : id.split('-')[0]
}

// Estados de cada país para a pesquisa: o que se digita (nome no idioma, em inglês ou sigla) e o nome a mostrar.
export function estadosPorPais(idioma: Idioma): Record<string, [digitado: string, nome: string][]> {
  const r: Record<string, [string, string][]> = { US: [...Object.keys(ESTADOS_EN).map((f) => [nomeEstado(f, idioma), f]), ...Object.entries(APELIDOS_EUA)].map(([digitado, f]) => [digitado, nomeEstado(f, idioma)]) }
  for (const id of Object.keys(NOMES)) {
    const pais = paisDoEstado(id)
    if (!pais) continue
    const nome = nomeEstadoAmerica(id, idioma)
    ;(r[pais] ??= []).push([nome, nome], [nomeEstadoAmerica(id, 'en'), nome])
  }
  return r
}
