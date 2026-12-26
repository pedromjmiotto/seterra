import { createContext, useEffect, useRef, useState } from 'react'
import type { Config } from '../config'
import { esquecer, guardar } from '../game/guardada'
import { useAvisarSaida } from './voltaAndroid'

// Ajustes do app, para o menu de pausa mudar sem sair do quiz.
export const Ajustes = createContext<{ config: Config; mudar: (c: Config) => void } | null>(null)

// Quiz com cabeçalho: ele avisa a tela em que ponto está (TelaComPausa).
export const Andamento = createContext<{ pausado: boolean; avisar: (rodando: boolean, comecou: boolean) => void }>({ pausado: false, avisar: () => {} })

interface Partida {
  modo: string
  rodando: boolean
  comecou: boolean
  // Reaberta depois de o app ser encerrado: começa em pausa.
  retomada: boolean
  inicio: number
  // O que guardar para reabrir a partida; sem isto, nada é guardado.
  dados?: unknown
  // Recebe o tempo parado, que não conta no relógio.
  devolver: (ms: number) => void
}

// Pausa do quiz: abre pelo botão, pelo voltar do Android e sozinha quando a pessoa sai do app.
export function usePausa(partida: Partida) {
  const { rodando, comecou, retomada, devolver } = partida
  const [desde, setDesde] = useState<number | null>(() => (retomada ? Date.now() : null))
  const pausado = desde !== null
  const abrir = () => setDesde((d) => d ?? Date.now())
  const fechar = () => {
    if (desde === null) return
    devolver(Date.now() - desde)
    setDesde(null)
  }
  useAvisarSaida(rodando && (comecou || pausado), pausado ? fechar : abrir)
  const atual = useRef({ ...partida, desde })
  useEffect(() => {
    atual.current = { ...partida, desde }
  })
  useEffect(() => {
    if (!rodando) return
    const saiu = () => {
      if (!document.hidden) return
      const { modo, inicio, dados, desde } = atual.current
      const agora = desde ?? Date.now()
      if (dados) guardar(modo, agora - inicio, dados)
      setDesde(agora)
    }
    document.addEventListener('visibilitychange', saiu)
    return () => {
      document.removeEventListener('visibilitychange', saiu)
      esquecer()
    }
  }, [rodando])
  return { rodando, comecou, pausado, abrir, fechar }
}

// Quizzes de perguntas: rodada curta, que não reabre sozinha, e sem relógio na tela (o tempo das estatísticas para em useTempoDeJogo).
export const usePausaSemRelogio = (rodando: boolean, comecou: boolean) => usePausa({ modo: '', rodando, comecou, retomada: false, inicio: 0, devolver: () => {} })
