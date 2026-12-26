import { lerFavoritos } from './favoritos'
import { salvar } from './salvar'

// Últimos quizzes terminados, do mais novo para o mais antigo, pelo id das estatísticas.
const CHAVE = 'seterra:recentes'
const GUARDADOS = 8

export const lerRecentes = (): string[] => lerFavoritos(CHAVE)

export const anotarRecente = (id: string): void => salvar(CHAVE, JSON.stringify([id, ...lerRecentes().filter((r) => r !== id)].slice(0, GUARDADOS)))
