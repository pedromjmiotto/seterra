// Nome de estado/província da América no idioma pedido (Natural Earth; ver DATA_SOURCES.md).
import NOMES from './estadosAmericaNomes.json'
import { porIdioma, type Idioma } from '../i18n/idiomas'

export function nomeEstadoAmerica(id: string, idioma: Idioma): string {
  const nomes = (NOMES as Record<string, Partial<Record<Idioma, string>>>)[id]
  return (nomes && porIdioma(nomes, idioma)) ?? ''
}
