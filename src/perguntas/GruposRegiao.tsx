import { marcas } from '../components/Marca'
import type { ReactNode } from 'react'
// Escolha de um dos 7 grupos de região para o treino de bandeiras e capitais (grupos em scripts/dados/build-grupos-regiao.mjs).
import { CabecalhoTela } from '../components/Cabecalho'
import { iconeQuiz } from '../components/icones'
import { IconeInicio } from '../components/IconesInicio'
import GRUPO_DE from '../data/gruposRegiao.json'
import { PAISES, type Pais } from '../data/paises'
import { TEXTOS } from '../textos'

// Na ordem de TEXTOS.gruposRegiao.
const ICONE_DO_GRUPO = ['grupo:norte-central', 'grupo:2', 'grupo:3', 'cont:Europa', 'cont:Ásia', 'cont:Oceania', 'cont:África']

// Grupo numerado de 1 a 7, na ordem do treino.
export function paisesDoGrupo(grupo: number): Pais[] {
  return PAISES.filter((p) => (GRUPO_DE as Record<string, number>)[p.alpha2] === grupo)
}

export function GruposRegiao({ titulo, icone, onVoltar, onEscolher, topo }: { titulo: string; icone: 'bandeira' | 'predio'; onVoltar: () => void; onEscolher: (grupo: number) => void; topo?: ReactNode }) {
  const marcaDe = marcas()
  return (
    <section className="perg">
      <CabecalhoTela titulo={titulo} icone={<IconeInicio nome={icone} />} onVoltar={onVoltar} />
      {topo}
      <div className="lista-botoes">
        {TEXTOS.gruposRegiao.map((nome, i) => (
          <button key={nome} type="button" onClick={() => onEscolher(i + 1)}>
            <span className="icone-tile" aria-hidden="true">{iconeQuiz(ICONE_DO_GRUPO[i])}</span>
            {nome}
            {marcaDe([`perg:${icone === 'bandeira' ? 'bandeiras' : 'capitais'}:${i + 1}`])}
          </button>
        ))}
      </div>
    </section>
  )
}
