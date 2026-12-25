import type { Item } from '../data/geo'
import NOMES_PAISES from '../data/estadosAmericaPaises.json'
import MUNDO from '../data/world.json'
import { temQuizEstados } from '../game/dominio'

export const REGIOES = ['Américas', 'Europa', 'África', 'Ásia', 'Oceania'] as const
export type Regiao = (typeof REGIOES)[number]

export const PAISES: Record<string, string> = { ...NOMES_PAISES, US: 'Estados Unidos' }
const CONTINENTE = new Map(MUNDO.flatMap((c) => c.subregioes.flatMap((s) => s.paises.map((p) => [p.alpha2, c.continente] as const))))

// O mapa 'continente' abre com zoom; com a faixa de latitude inteira ele abre mostrando tudo.
// Constante de módulo: um array novo a cada render reposicionaria o mapa.
const MAPA_INTEIRO: [number, number] = [-90, 90]
// Europa: abre no continente, sem a Sibéria e as ilhas árticas esticarem o mapa.
const FAIXA_EUROPA: [number, number] = [34, 71]

// Kiribati, Mônaco e Saara Ocidental têm uma região só: no modo Estados a tela deles abria sem nenhum quiz.
export const paisesDaRegiao = (regiao: Regiao, soCidades: boolean) => Object.keys(PAISES).filter((a) => CONTINENTE.get(a) === regiao && (soCidades || temQuizEstados(a)))

// Mapa de países de um continente no Modo domínio. Fica fora da tela para a lista de continentes já ir calculando.
export function mapaDoDominio(regiao: Regiao, soCidades: boolean, paises: Item[]) {
  const daRegiao = new Set(paisesDaRegiao(regiao, soCidades))
  return {
    features: paises.filter((f) => daRegiao.has(f.id)),
    contexto: paises.filter((f) => !daRegiao.has(f.id)),
    enquadramento: 'continente' as const,
    faixaLat: regiao === 'Europa' ? FAIXA_EUROPA : MAPA_INTEIRO,
  }
}
