import { useEffect, useRef } from 'react'
import { registrarPartida } from './estatisticas'

// Relógio dos quizzes de perguntas, que não mostram o tempo: só corre com o app na tela.
export function useTempoDeJogo() {
  const r = useRef({ somado: 0, desde: 0 })
  useEffect(() => {
    r.current.desde = Date.now()
    const mudou = () => {
      if (document.hidden) r.current.somado += Date.now() - r.current.desde
      r.current.desde = Date.now()
    }
    document.addEventListener('visibilitychange', mudou)
    return () => document.removeEventListener('visibilitychange', mudou)
  }, [])
  return {
    ler: () => r.current.somado + Date.now() - r.current.desde,
    zerar: () => { r.current = { somado: 0, desde: Date.now() } },
  }
}

// Uma rodada de perguntas até o fim. Sem recorde de tempo: a rodada tem só 10 perguntas, e daria de graça as conquistas de velocidade.
export const registrarRodada = (quizId: string, acertos: number, total: number, tempoMs: number) =>
  registrarPartida(quizId, 'clicar', { tempoMs, acertos, total, completo: true, valeTempo: false })
