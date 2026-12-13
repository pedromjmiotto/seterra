// Nome de estado/província da América no idioma pedido (Natural Earth; ver DATA_SOURCES.md).
import NOMES from './estadosAmericaNomes.json'
import type { Idioma } from '../i18n/idiomas'

export function nomeEstadoAmerica(id: string, idioma: Idioma): string {
  return (NOMES as Record<string, Record<Idioma, string>>)[id]?.[idioma] ?? ''
}
