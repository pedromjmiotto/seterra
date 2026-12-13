// Lógica pura dos quizzes de capital e bandeira. Sem interface; a digitação usa typeMode.
import type { Pais } from '../data/paises'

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

// Rodada pedida pela pesquisa: alvos de um lugar, distratores de qualquer país.
export function rodadaDe(alvos: Pais[], todos: Pais[], tipo: TipoPergunta, n: number, aleatorio: () => number = Math.random): Pergunta[] {
  const elegiveis = tipo.includes('capital') ? alvos.filter((p) => p.capitais.length > 0) : alvos
  return embaralhar(elegiveis, aleatorio)
    .slice(0, n)
    .map((alvo) => ({ tipo, alvo, opcoes: opcoesEscolha(alvo, todos.filter((p) => !tipo.includes('capital') || p.capitais.length > 0), aleatorio) }) as Pergunta)
}

// Perguntas com capital ficam só com países que têm capital no dado.
export function montarRodada(paises: Pais[], tipo: TipoSessao, n: number, aleatorio: () => number = Math.random): Pergunta[] {
  const elegiveis = embaralhar(
    paises.filter((p) => p.capitais.length > 0),
    aleatorio,
  ).slice(0, n)
  return elegiveis.map((alvo) => {
    const t = tipo === 'misto' ? TIPOS_PERGUNTA[Math.floor(aleatorio() * TIPOS_PERGUNTA.length)] : tipo
    return t === 'bandeira-pais' || t === 'pais-bandeira'
      ? { tipo: t, alvo, opcoes: opcoesEscolha(alvo, paises, aleatorio) }
      : { tipo: t, alvo }
  })
}

