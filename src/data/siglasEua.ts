import { ESTADOS_EN } from './geo'
import WIKIDATA_EUA from './fontes/us-states-wikidata.json'

// Modo digitar dos estados: a sigla (CA, NY) também vale. Vem do código ISO 3166-2 da fonte.
export const SIGLAS_EUA: Record<string, string> = Object.fromEntries(
  WIKIDATA_EUA.results.bindings.flatMap((b) => {
    const fips = Object.keys(ESTADOS_EN).find((f) => ESTADOS_EN[f as keyof typeof ESTADOS_EN] === b.en.value)
    return fips ? [[b.iso.value.slice(3), fips]] : []
  }),
)
