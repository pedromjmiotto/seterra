import type { ReactNode } from 'react'
// Escolha de um dos 7 grupos de região para o treino de bandeiras e capitais (grupos em scripts/dados/build-grupos-regiao.mjs).
import { CabecalhoTela } from '../components/Cabecalho'
import { IconeInicio } from '../components/IconesInicio'
import GRUPO_DE from '../data/gruposRegiao.json'
import { PAISES, type Pais } from '../data/paises'
import { TEXTOS } from '../textos'

// Grupo numerado de 1 a 7, na ordem do treino.
export function paisesDoGrupo(grupo: number): Pais[] {
  return PAISES.filter((p) => (GRUPO_DE as Record<string, number>)[p.alpha2] === grupo)
}

export function GruposRegiao({ titulo, icone, onVoltar, onEscolher, topo }: { titulo: string; icone: 'bandeira' | 'predio'; onVoltar: () => void; onEscolher: (grupo: number) => void; topo?: ReactNode }) {
  return (
    <section className="perg">
      <CabecalhoTela titulo={titulo} icone={<IconeInicio nome={icone} />} onVoltar={onVoltar} />
      {topo}
      <div className="lista-botoes">
        {TEXTOS.gruposRegiao.map((nome, i) => (
          <button key={nome} type="button" onClick={() => onEscolher(i + 1)}>
            {nome}
          </button>
        ))}
      </div>
    </section>
  )
}
