import { LOCALE_NUMEROS } from '../textos'

export function formatarTempo(ms: number): string {
  const s = Math.floor(ms / 1000)
  return `${String(Math.floor(s / 60)).padStart(2, '0')}:${String(s % 60).padStart(2, '0')}`
}

// Tempo longo: "7 min", "3 h 05 min"; de 100 horas em diante, só "125 h", para caber no cartão.
export function formatarDuracao(ms: number): string {
  const min = Math.floor(ms / 60_000)
  if (min >= 6000) return `${Math.floor(min / 60).toLocaleString(LOCALE_NUMEROS)} h`
  return min < 60 ? `${min} min` : `${Math.floor(min / 60)} h ${String(min % 60).padStart(2, '0')} min`
}
