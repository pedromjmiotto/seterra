import { salvar } from './salvar'
// Quem está jogando (até 5 nomes no aparelho) e os melhores resultados de cada quiz, com o nome de quem jogou.

export const MAX_USUARIOS = 5
export const MAX_HISTORICO = 10
const CHAVE_USUARIOS = 'seterra:usuarios'

export interface Usuarios {
  lista: string[]
  atual: number
}

export function lerUsuarios(): Usuarios {
  try {
    const u = JSON.parse(localStorage.getItem(CHAVE_USUARIOS) ?? 'null') as Usuarios | null
    if (u && Array.isArray(u.lista) && u.lista.every((n) => typeof n === 'string') && u.lista.length <= MAX_USUARIOS) {
      return { lista: u.lista, atual: Math.min(Math.max(0, u.atual | 0), Math.max(0, u.lista.length - 1)) }
    }
  } catch {
    // dados ilegíveis contam como sem usuários
  }
  return { lista: [], atual: 0 }
}

function gravar(u: Usuarios): void {
  salvar(CHAVE_USUARIOS, JSON.stringify(u))
}

// Nome limpo: sem espaços sobrando e com no máximo 30 letras.
export const nomeValido = (nome: string) => nome.trim().slice(0, 30)

// Devolve falso se o nome estiver vazio, repetido ou se já há 5 usuários.
export function adicionarUsuario(nome: string): boolean {
  const n = nomeValido(nome)
  const u = lerUsuarios()
  if (!n || u.lista.length >= MAX_USUARIOS || u.lista.includes(n)) return false
  gravar({ lista: [...u.lista, n], atual: u.lista.length })
  return true
}

export function trocarUsuario(indice: number): void {
  const u = lerUsuarios()
  if (indice >= 0 && indice < u.lista.length) gravar({ ...u, atual: indice })
}

export function nomeAtual(): string {
  const u = lerUsuarios()
  return u.lista[u.atual] ?? ''
}

// Um resultado: `valor` é o tempo em ms (modos de tempo) ou o número de acertos (contrarrelógio).
export interface Resultado {
  usuario: string
  valor: number
  data: number
  // Acerto de 0 a 1, a mesma conta do cartão do fim. Resultados antigos não têm.
  fracao?: number
}

// Mais acerto vem primeiro; empatou, menos tempo. Resultado antigo, sem porcentagem, fica depois.
const melhorPrimeiro = (a: Resultado, b: Resultado) => (b.fracao ?? -1) - (a.fracao ?? -1) || a.valor - b.valor || b.data - a.data

const chaveHistorico = (quizId: string, modo: string, dificuldade: string) => `seterra:hist:${quizId}:${modo}:${dificuldade}`

export function lerHistorico(quizId: string, modo: string, dificuldade: string): Resultado[] {
  try {
    const h = JSON.parse(localStorage.getItem(chaveHistorico(quizId, modo, dificuldade)) ?? '[]') as Resultado[]
    // Só resultados inteiros: um item estragado derrubaria a tela do quiz.
    const certos = Array.isArray(h) ? h.filter((r) => typeof r?.usuario === 'string' && Number.isFinite(r.valor) && Number.isFinite(r.data) && (r.fracao === undefined || Number.isFinite(r.fracao))) : []
    // No contrarrelógio o valor são acertos, não tempo: fica na ordem em que foi guardado.
    return modo === 'relogio' ? certos : certos.sort(melhorPrimeiro)
  } catch {
    return []
  }
}

// Guarda os 10 melhores de cada pessoa: quem joga melhor não apaga os resultados dos outros.
export function registrarHistorico(quizId: string, modo: string, dificuldade: string, valor: number, fracao: number, agora = Date.now()): void {
  const todos = [...lerHistorico(quizId, modo, dificuldade), { usuario: nomeAtual(), valor, data: agora, fracao }].sort(melhorPrimeiro)
  const h = todos.filter((r, i) => todos.slice(0, i).filter((o) => o.usuario === r.usuario).length < MAX_HISTORICO)
  salvar(chaveHistorico(quizId, modo, dificuldade), JSON.stringify(h))
}
