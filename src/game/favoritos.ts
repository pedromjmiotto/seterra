import { salvar } from './salvar'

// Quizzes marcados com o coração, pelo id das estatísticas, do mais novo para o mais antigo.
const CHAVE = 'seterra:favoritos'

export function lerFavoritos(chave = CHAVE): string[] {
  try {
    const f = JSON.parse(localStorage.getItem(chave) ?? '[]') as unknown
    return Array.isArray(f) ? [...new Set(f.filter((id): id is string => typeof id === 'string'))] : []
  } catch {
    return []
  }
}

// Marca ou desmarca; devolve se ficou marcado.
export function alternarFavorito(id: string): boolean {
  const atuais = lerFavoritos()
  const marcado = !atuais.includes(id)
  salvar(CHAVE, JSON.stringify(marcado ? [id, ...atuais] : atuais.filter((f) => f !== id)))
  return marcado
}
