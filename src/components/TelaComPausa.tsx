import { useCallback, useContext, useEffect, useMemo, useState, type ComponentProps, type ReactNode } from 'react'
import { useTempoDeJogo } from '../game/rodada'
import { CabecalhoTela } from './Cabecalho'
import { MenuPausa } from './MenuPausa'
import { Andamento, usePausaSemRelogio } from './usePausa'

// Quiz com cabeçalho: o botão dele abre o menu de pausa enquanto a rodada corre, e vira a seta no fim.
export function TelaComPausa({ children, onVoltar, ...cabecalho }: Omit<ComponentProps<typeof CabecalhoTela>, 'botao' | 'onVoltar'> & { onVoltar: () => void; children: ReactNode }) {
  const [rodando, setRodando] = useState(true)
  const [comecou, setComecou] = useState(false)
  const pausa = usePausaSemRelogio(rodando, comecou)
  const avisar = useCallback((r: boolean, c: boolean) => {
    setRodando(r)
    setComecou(c)
  }, [])
  const { pausado } = pausa
  const andamento = useMemo(() => ({ pausado, avisar }), [pausado, avisar])
  return (
    <section>
      <CabecalhoTela {...cabecalho} botao={<MenuPausa classe="botao-voltar" pausa={pausa} onSair={onVoltar} />} />
      <Andamento value={andamento}>{children}</Andamento>
    </section>
  )
}

// O quiz conta à tela em que ponto está; o relógio dele para com a pausa.
export function useAndamento(rodando: boolean, comecou: boolean) {
  const { pausado, avisar } = useContext(Andamento)
  useEffect(() => avisar(rodando, comecou), [avisar, rodando, comecou])
  return useTempoDeJogo(pausado)
}
