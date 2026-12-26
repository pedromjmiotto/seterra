// Partida em andamento: guardada ao sair do app, para reabrir nela, em pausa, se o Android o encerrar em segundo plano.
// Sem o prefixo "seterra:", para não ir no arquivo de progresso.
const CHAVE = 'peterra:partida'
interface Guardada { tela: { tipo: string }; modo: string; ms: number; partida: unknown }

let tela: { tipo: string } | undefined
let dominio: object | undefined
export const anotarTela = (t: { tipo: string }) => { tela = t }
// Tela de dentro do Modo domínio, que o App não conhece.
export const anotarDominio = (t?: object) => { dominio = t }

function ler(): Guardada | undefined {
  try {
    const g = JSON.parse(localStorage.getItem(CHAVE) ?? 'null') as Guardada | null
    // Vale uma vez só: se reabrir a partida der erro, a próxima abertura é a normal.
    localStorage.removeItem(CHAVE)
    return g && typeof g.tela?.tipo === 'string' && typeof g.ms === 'number' && g.partida ? g : undefined
  } catch {
    return undefined
  }
}

let pendente = ler()
export const telaGuardada = () => pendente?.tela
export const relerGuardada = () => { pendente = ler() }

// A partida guardada, se for deste jogo e todos os itens dela ainda existirem no quiz.
export function retomar<P>(modo: string, ids: string[], itensDe: (p: P) => string[]): { ms: number; partida: P } | undefined {
  if (pendente?.modo !== modo) return
  try {
    const partida = pendente.partida as P
    return itensDe(partida).every((id) => ids.includes(id)) ? { ms: pendente.ms, partida } : undefined
  } catch {
    return undefined
  }
}

export function guardar(modo: string, ms: number, partida: unknown) {
  if (!tela) return
  try {
    localStorage.setItem(CHAVE, JSON.stringify({ tela: dominio ? { ...tela, inicial: dominio } : tela, modo, ms, partida }))
  } catch {
    // Sem espaço: o app reabre no início, como antes.
  }
}

export function esquecer() {
  pendente = undefined
  localStorage.removeItem(CHAVE)
}
