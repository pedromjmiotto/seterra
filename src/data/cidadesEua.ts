// Cidades dos EUA geradas por scripts/dados/build-cities.mjs (Census Bureau, domínio público), uma por estado.
import type { Cidade } from './cidadesEua.tipos'

export interface DadosEstado {
  estado: string
  fips: string
  fonte: { gazetteer: string; populacao: string; ano: number; licenca: string }
  cidades: Cidade[]
}

const arquivos = import.meta.glob<DadosEstado>('./cities/*.json', { eager: true, import: 'default' })

export const CIDADES_POR_FIPS = new Map(Object.values(arquivos).map((d) => [d.fips, d]))

// Ano da estimativa de população (igual em todos os arquivos).
export const ANO_CIDADES = [...CIDADES_POR_FIPS.values()][0].fonte.ano
