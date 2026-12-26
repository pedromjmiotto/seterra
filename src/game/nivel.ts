import { CATALOGO, quizzesFeitos } from './catalogo'
import type { Estatisticas } from './estatisticas'

// Níveis de habilidade: seis medalhas (Bronze a Mestre), cada uma com três divisões (III, II, I). Pontos necessários para chegar em cada degrau.
export const DEGRAUS = [1, 3, 6, 10, 16, 24, 35, 50, 70, 100, 140, 190, 250, 330, 430, 550, 700, 900]

const noCatalogo = new Set<string>(Object.values(CATALOGO).flat())

// Quiz terminado vale 1; terminado sem errar, ou digitando todos os nomes, mais 2. Repetir o mesmo quiz não soma: o nível mede o que a pessoa sabe.
export function pontosDeNivel(stats: Estatisticas): number {
  const dominados = Object.fromEntries(Object.entries(stats).filter(([k, e]) => e.perfeitas > 0 || (k.endsWith(':digitar') && e.completas > 0)))
  const contar = (s: Estatisticas) => [...quizzesFeitos(s)].filter((id) => noCatalogo.has(id)).length
  return contar(stats) + 2 * contar(dominados)
}

// -1 antes do primeiro quiz.
export const degrauDe = (pontos: number): number => DEGRAUS.filter((n) => pontos >= n).length - 1
export const medalhaDe = (degrau: number): number => Math.floor(degrau / 3)
export const divisaoDe = (degrau: number): string => ['III', 'II', 'I'][degrau % 3]

// Aviso para a tela: a pessoa acabou de subir de nível.
export const SUBIU = 'peterra:nivel'
