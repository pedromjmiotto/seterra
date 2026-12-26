import { reacaoDe } from '../game/nivel'
import { TEXTOS } from '../textos'
import './Reacao.css'

// Fim do quiz: a frase muda com o resultado; sem nenhum erro, vem junto um carimbo de passaporte.
export function Reacao({ parte }: { parte: number }) {
  const r = reacaoDe(parte)
  return (
    <>
      {r === 0 && (
        // Numa caixa: a tela de perguntas estica os mapas que são filhos diretos dela, e esticava o carimbo.
        <div className="carimbo">
        <svg viewBox="0 0 100 100" aria-hidden="true">
          <circle cx="50" cy="50" r="46" />
          <circle cx="50" cy="50" r="38" strokeDasharray="3 4" />
          <circle cx="50" cy="50" r="24" />
          <ellipse cx="50" cy="50" rx="11" ry="24" />
          <path d="M26 50h48M50 26v48M30 37h40M30 63h40" />
        </svg>
        </div>
      )}
      <p className={`reacao reacao-${r}`}>{TEXTOS.reacoes[r]}</p>
    </>
  )
}
