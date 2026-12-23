// Lógica pura dos quizzes de capital e bandeira. Sem interface; a digitação usa typeMode.
import type { Pais } from '../data/paises'
import { nomeDoPais, nomesCapitais } from '../data/nomesPaises'
import { entrega } from '../extras/entrega'

// 'contorno' (reconhecer o país pelo formato) só aparece pela pesquisa: precisa do mapa.
export type TipoPergunta = 'capital-pais' | 'pais-capital' | 'bandeira-pais' | 'pais-bandeira' | 'contorno'
export type TipoSessao = TipoPergunta | 'misto'

export type Pergunta =
  | { tipo: 'bandeira-pais' | 'pais-bandeira'; alvo: Pais; opcoes: Pais[] }
  | { tipo: 'capital-pais' | 'pais-capital' | 'contorno'; alvo: Pais; opcoes?: Pais[] }

export const TIPOS_PERGUNTA: TipoPergunta[] = ['capital-pais', 'pais-capital', 'bandeira-pais', 'pais-bandeira']
export const OPCOES_ESCOLHA = 4

// Embaralha com o gerador dado (Fisher-Yates, sem alterar a lista).
export function embaralhar<T>(lista: T[], aleatorio: () => number = Math.random): T[] {
  const r = [...lista]
  for (let i = r.length - 1; i > 0; i--) {
    const j = Math.floor(aleatorio() * (i + 1))
    ;[r[i], r[j]] = [r[j], r[i]]
  }
  return r
}

// Repete as perguntas erradas com as opções em outra posição, para não valer decorar o lugar do botão. `ordemFixa`: anos, Sim/Não etc. ficam onde estão.
export function repetir<T extends { opcoes?: unknown[]; ordemFixa?: true }>(erros: T[], aleatorio: () => number = Math.random): T[] {
  return embaralhar(erros, aleatorio).map((p) => (p.opcoes && !p.ordemFixa ? { ...p, opcoes: embaralhar(p.opcoes, aleatorio) } : p))
}

// Bandeiras iguais a olho nu: Chade e Romênia, Mônaco e Indonésia. Quem digita não tem como saber qual das duas é.
const BANDEIRA_IGUAL: Record<string, string> = { TD: 'RO', RO: 'TD', MC: 'ID', ID: 'MC' }

// Nomes aceitos ao digitar o país da bandeira: o de bandeira igual também vale para o alvo.
export function aliasesBandeira(alvo: string, paises: { alpha2: string; nome: string }[], aliases: Record<string, string>): { igual?: string; aliases: Record<string, string> } {
  const igual = paises.find((p) => p.alpha2 === BANDEIRA_IGUAL[alvo])
  if (!igual) return { aliases }
  const nomeIgual = nomeDoPais(igual.alpha2, igual.nome)
  return { igual: nomeIgual, aliases: { ...Object.fromEntries(Object.entries(aliases).map(([n, id]) => [n, id === igual.alpha2 ? alvo : id])), [nomeIgual]: alvo } }
}

// Distratores da mesma sub-região; sub-região pequena (menos de 4 países) usa o continente.
export function poolDe(alvo: Pais, paises: Pais[]): Pais[] {
  const sub = paises.filter((p) => p.subregiao === alvo.subregiao)
  return sub.length >= OPCOES_ESCOLHA ? sub : paises.filter((p) => p.continente === alvo.continente)
}

export function opcoesEscolha(alvo: Pais, paises: Pais[], aleatorio: () => number = Math.random): Pais[] {
  const distratores = embaralhar(
    poolDe(alvo, paises).filter((p) => p.alpha2 !== alvo.alpha2),
    aleatorio,
  ).slice(0, OPCOES_ESCOLHA - 1)
  return embaralhar([alvo, ...distratores], aleatorio)
}

// "Cidade do México" já diz de que país é a capital.
export const capitalEntrega = (p: Pais) => p.capitais.length > 0 && entrega(nomesCapitais(p)[0], [nomeDoPais(p.alpha2, p.nome)])

// Sorteia os alvos. De capital para país, as que entregam ficam por último: só entram se faltarem outras.
function sortearAlvos(alvos: Pais[], tipo: TipoSessao, n: number, aleatorio: () => number): Pais[] {
  const r = embaralhar(alvos, aleatorio)
  return (tipo === 'capital-pais' ? r.sort((a, b) => Number(capitalEntrega(a)) - Number(capitalEntrega(b))) : r).slice(0, n)
}

// Rodada pedida pela pesquisa: alvos de um lugar, distratores de qualquer país.
export function rodadaDe(alvos: Pais[], todos: Pais[], tipo: TipoPergunta, n: number, aleatorio: () => number = Math.random): Pergunta[] {
  const elegiveis = tipo.includes('capital') ? alvos.filter((p) => p.capitais.length > 0) : alvos
  return sortearAlvos(elegiveis, tipo, n, aleatorio)
    .map((alvo) => ({ tipo, alvo, opcoes: opcoesEscolha(alvo, todos.filter((p) => !tipo.includes('capital') || p.capitais.length > 0), aleatorio) }) as Pergunta)
}

// Perguntas com capital ficam só com países que têm capital no dado.
export function montarRodada(paises: Pais[], tipo: TipoSessao, n: number, aleatorio: () => number = Math.random): Pergunta[] {
  const elegiveis = sortearAlvos(
    paises.filter((p) => p.capitais.length > 0),
    tipo,
    n,
    aleatorio,
  )
  return elegiveis.map((alvo) => {
    const sorteado = tipo === 'misto' ? TIPOS_PERGUNTA[Math.floor(aleatorio() * TIPOS_PERGUNTA.length)] : tipo
    const t = tipo === 'misto' && sorteado === 'capital-pais' && capitalEntrega(alvo) ? 'pais-capital' : sorteado
    return t === 'bandeira-pais' || t === 'pais-bandeira'
      ? { tipo: t, alvo, opcoes: opcoesEscolha(alvo, paises, aleatorio) }
      : { tipo: t, alvo }
  })
}

