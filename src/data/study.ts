// Estrutura do modo estudo (src/data/study/*.json). Conteúdo de mnemônicos e curiosidades é escrito pelo usuário.
import { CONTINENTES } from './quizzesMundo'

export interface ItemEstudo {
  alpha2: string
  pistaVisual: string
  mnemonico: string
  curiosidade: string
}

export interface SubEstudo {
  subregiao: string
  paises: ItemEstudo[]
}

const arquivos = import.meta.glob<SubEstudo>('./study/*.json', { eager: true, import: 'default' })
const porNome = new Map(Object.values(arquivos).map((d) => [d.subregiao, d]))

// Mesma ordem de estudo dos quizzes do mundo.
export const SUBREGIOES_ESTUDO: SubEstudo[] = CONTINENTES.flatMap((c) => c.subregioes.map((s) => porNome.get(s.titulo))).filter(
  (d): d is SubEstudo => d !== undefined,
)
