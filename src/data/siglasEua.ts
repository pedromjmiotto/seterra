import { ESTADOS_EN } from './geo'
import WIKIDATA_EUA from './fontes/us-states-wikidata.json'

// Modo digitar dos estados: também valem a sigla (CA, NY), o nome em inglês e o rótulo da fonte em português ("Nova Jérsia").
export const APELIDOS_EUA: Record<string, string> = Object.fromEntries([
  // Outros nomes em português na Wikidata (skos:altLabel pt).
  ['Nova York', '36'], ['Nova Jersey', '34'],
  ...WIKIDATA_EUA.results.bindings.flatMap((b) => {
    const fips = Object.keys(ESTADOS_EN).find((f) => ESTADOS_EN[f as keyof typeof ESTADOS_EN] === b.en.value)
    return fips ? [b.iso.value.slice(3), b.en.value, ...('pt' in b && b.pt ? [b.pt.value] : [])].map((nome) => [nome, fips]) : []
  }),
])
