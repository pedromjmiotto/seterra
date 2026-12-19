// Estrutura do modo estudo (src/data/study/*.json), gerada por scripts/dados/build-study.mjs a partir da divisão oficial da ONU (M49).
// Conteúdo de mnemônicos e curiosidades é escrito pelo usuário.

export interface ItemEstudo {
  alpha2: string
  pistaVisual: string
  mnemonico: string
  curiosidade: string
}

export interface SubEstudo {
  subregiao: string
  continente: string
  paises: ItemEstudo[]
}

const arquivos = import.meta.glob<SubEstudo>('./study/*.json', { eager: true, import: 'default' })

// Ordem de estudo: continentes na ordem da tela; sub-regiões na ordem do arquivo de dados.
const ORDEM_CONTINENTES = ['América', 'Europa', 'África', 'Ásia', 'Oceania']
const todas = Object.values(arquivos)

export const SUBREGIOES_ESTUDO: SubEstudo[] = ORDEM_CONTINENTES.flatMap((c) => todas.filter((s) => s.continente === c))

export const CONTINENTES_ESTUDO = ORDEM_CONTINENTES.map((nome) => ({
  nome,
  subregioes: SUBREGIOES_ESTUDO.filter((s) => s.continente === nome),
}))
