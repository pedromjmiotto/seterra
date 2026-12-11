import { useEffect, useRef, useState } from 'react'
import { GeoMap, type EstadoRegiao, type Enquadramento } from '../components/GeoMap'
import type { Item } from '../data/geo'
import './ClickGame.css'
import { alvoAtual, clicar, concluido, iniciarClicar, itensErrados, progresso, type EstadoClicar } from './clickMode'

interface ClickGameProps {
  features: Item[]
  enquadramento: Enquadramento
}

const DURACAO_PISCAR_MS = 600

function formatarTempo(ms: number): string {
  const s = Math.floor(ms / 1000)
  return `${String(Math.floor(s / 60)).padStart(2, '0')}:${String(s % 60).padStart(2, '0')}`
}

export function ClickGame({ features, enquadramento }: ClickGameProps) {
  const ids = features.map((f) => f.id)
  const nomes = new Map(features.map((f) => [f.id, f.properties.name]))

  const [estado, setEstado] = useState<EstadoClicar>(() => iniciarClicar(ids))
  const [inicio, setInicio] = useState(() => Date.now())
  const [fim, setFim] = useState<number | null>(null)
  const [agora, setAgora] = useState(() => Date.now())
  const [piscando, setPiscando] = useState<string | null>(null)
  const timerPiscar = useRef<number | undefined>(undefined)

  const terminou = concluido(estado)

  // Cronômetro: atualiza só enquanto o jogo está rodando.
  useEffect(() => {
    if (terminou) return
    const h = window.setInterval(() => setAgora(Date.now()), 250)
    return () => window.clearInterval(h)
  }, [terminou])

  useEffect(() => () => window.clearTimeout(timerPiscar.current), [])

  function jogarDeNovo() {
    window.clearTimeout(timerPiscar.current)
    const agoraMs = Date.now()
    setEstado(iniciarClicar(ids))
    setInicio(agoraMs)
    setAgora(agoraMs)
    setFim(null)
    setPiscando(null)
  }

  function aoClicar(id: string) {
    const { estado: novo, resultado } = clicar(estado, id)
    if (resultado === 'fim' || resultado === 'ignorado') return
    setEstado(novo)
    if (resultado === 'erro') {
      setPiscando(id)
      window.clearTimeout(timerPiscar.current)
      timerPiscar.current = window.setTimeout(() => setPiscando(null), DURACAO_PISCAR_MS)
    }
    if (concluido(novo)) setFim(Date.now())
  }

  const estados: Record<string, EstadoRegiao> = {}
  for (const [id, tipo] of Object.entries(estado.resolvidos)) {
    estados[id] = tipo === 'acerto' ? 'correto' : 'revelado'
  }
  if (piscando && !(piscando in estados)) estados[piscando] = 'errado'

  const alvo = alvoAtual(estado)
  const { feitos, total } = progresso(estado)
  const tempo = (fim ?? agora) - inicio
  const errados = itensErrados(estado)

  return (
    <section className="clicar">
      <div className="clicar-barra">
        <span>
          Progresso: {feitos}/{total}
        </span>
        <span>Erros: {estado.erros}</span>
        <span>Tempo: {formatarTempo(tempo)}</span>
      </div>

      <GeoMap features={features} enquadramento={enquadramento} estados={estados} onClique={aoClicar} />

      {!terminou && alvo && (
        <div className="clicar-alvo" aria-live="polite">
          {nomes.get(alvo)}
        </div>
      )}

      {terminou && (
        <div className="clicar-resumo">
          <h2>Fim de jogo</h2>
          <p>
            Tempo: {formatarTempo(tempo)} · Erros: {estado.erros}
          </p>
          {errados.length === 0 ? (
            <p>Nenhum erro.</p>
          ) : (
            <>
              <p>Itens com erro:</p>
              <ul>
                {errados.map((id) => (
                  <li key={id}>{nomes.get(id)}</li>
                ))}
              </ul>
            </>
          )}
          <button type="button" onClick={jogarDeNovo}>
            Jogar de novo
          </button>
        </div>
      )}
    </section>
  )
}
