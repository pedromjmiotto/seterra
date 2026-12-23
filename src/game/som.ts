import { lerConfig } from '../config'

let contexto: AudioContext | undefined

// Com o app em segundo plano, o áudio para; volta no próximo som.
if (typeof document !== 'undefined') document.addEventListener('visibilitychange', () => document.hidden && void contexto?.suspend())

// Sons gerados na hora, sem arquivos: acerto sobe, erro desce. Som e vibração têm cada um a sua chave nos Ajustes.
export function tocar(tipo: 'acerto' | 'erro'): void {
  if (tipo === 'erro' && lerConfig().vibracao) navigator.vibrate?.(60)
  if (!lerConfig().som) return
  try {
    const ctx = (contexto ??= new AudioContext())
    if (ctx.state === 'suspended') void ctx.resume()
    const agora = ctx.currentTime
    const notas = tipo === 'acerto' ? [660, 880] : [330, 220]
    notas.forEach((freq, i) => {
      const inicio = agora + i * 0.12
      const osc = ctx.createOscillator()
      const vol = ctx.createGain()
      osc.type = tipo === 'acerto' ? 'sine' : 'square'
      osc.frequency.value = freq
      vol.gain.setValueAtTime(0.12, inicio)
      vol.gain.exponentialRampToValueAtTime(0.001, inicio + 0.12)
      osc.connect(vol).connect(ctx.destination)
      osc.start(inicio)
      osc.stop(inicio + 0.12)
    })
  } catch {
    // Áudio indisponível: o jogo segue sem som.
  }
}
