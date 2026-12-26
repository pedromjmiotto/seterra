import { useEffect, useRef } from 'react'
import { registrarPartida } from './estatisticas'

// Relógio dos quizzes de perguntas, que não mostram o tempo: só corre com o app na tela e fora da pausa.
export function useTempoDeJogo(pausado = false) {
  // desde: null com o relógio parado.
  const r = useRef<{ somado: number; desde: number | null }>({ somado: 0, desde: null })
  useEffect(() => {
    const parar = () => {
      if (r.current.desde !== null) r.current.somado += Date.now() - r.current.desde
      r.current.desde = null
    }
    const mudou = () => {
      if (document.hidden || pausado) parar()
      else r.current.desde ??= Date.now()
    }
    mudou()
    document.addEventListener('visibilitychange', mudou)
    return () => {
      document.removeEventListener('visibilitychange', mudou)
      parar()
    }
  }, [pausado])
  return {
    ler: () => r.current.somado + (r.current.desde === null ? 0 : Date.now() - r.current.desde),
    zerar: () => { r.current = { somado: 0, desde: Date.now() } },
  }
}

// Uma rodada de perguntas até o fim. Sem recorde de tempo: a rodada tem só 10 perguntas, e daria de graça as conquistas de velocidade.
export const registrarRodada = (quizId: string, acertos: number, total: number, tempoMs: number) =>
  registrarPartida(quizId, 'clicar', { tempoMs, acertos, total, completo: true, valeTempo: false })
