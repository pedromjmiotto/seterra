import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { GeoMap, type Dificuldade, type EstadoRegiao, type Enquadramento, type Ponto } from '../components/GeoMap'
import type { Item } from '../data/geo'
import { tocar } from './som'
import { TEXTOS } from '../textos'
import { alvoAtual, clicar, concluido, iniciarClicar, itensErrados, progresso, type EstadoClicar } from './clickMode'
import { formatarTempo } from './tempo'
import { BotaoCompartilhar } from '../components/Compartilhar'
import './ClickGame.css'

interface ClickGameProps {
  features: Item[]
  enquadramento: Enquadramento
  centro?: [number, number]
  faixaLat?: [number, number]
  pontos?: Ponto[]
  contorno?: Item[]
  contexto?: Item[]
  dificuldade?: Dificuldade
  // Resultado por item (cidade ou país) para a revisão de repetição espaçada.
  aoItem?: (id: string, acertou: boolean) => void
  // valeTempo: falso quando algum item precisou ser revelado (o tempo não vira recorde).
  onFim?: (tempoMs: number, acertos: number, completo: boolean, valeTempo?: boolean) => void
  tituloQuiz?: string
}

const DURACAO_PISCAR_MS = 600

// Lista fixa: um [] novo a cada tique do cronômetro faria o mapa recalcular toda a geometria.
const SEM_PONTOS: Ponto[] = []

export function ClickGame(props: ClickGameProps) {
  const { dificuldade, aoItem, onFim, tituloQuiz = '' } = props
  // Fixados no início: o pai recria essas listas ao gravar o resultado, o que refaria o mapa e o zoom.
  const [{ features, enquadramento, centro, faixaLat, pontos = SEM_PONTOS, contorno, contexto }] = useState(props)
  const ids = useMemo(() => [...features.map((f) => f.id), ...pontos.map((p) => p.id)], [features, pontos])
  const nomes = useMemo(() => new Map<string, string>([...features.map((f) => [f.id, f.properties.name] as const), ...pontos.map((p) => [p.id, p.nome] as const)]), [features, pontos])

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

  const aoClicarRef = useRef<(id: string) => void>(() => {})
  function aoClicar(id: string) {
    const { estado: novo, resultado } = clicar(estado, id)
    if (resultado === 'fim' || resultado === 'ignorado') return
    // Acertou de primeira só se não houve erro no item.
    if (resultado === 'acerto') tocar('acerto')
    else if (resultado === 'erro' || resultado === 'revelado') tocar('erro')
    if (resultado === 'acerto' || resultado === 'revelado') aoItem?.(alvoAtual(estado)!, resultado === 'acerto' && estado.errosItem === 0)
    setEstado(novo)
    if (resultado === 'erro') {
      setPiscando(id)
      window.clearTimeout(timerPiscar.current)
      timerPiscar.current = window.setTimeout(() => setPiscando(null), DURACAO_PISCAR_MS)
    }
    if (concluido(novo)) {
      const t = Date.now()
      setFim(t)
      const resolvidos = Object.values(novo.resolvidos)
      onFim?.(t - inicio, resolvidos.filter((v) => v === 'acerto').length, true, !resolvidos.includes('revelado'))
    }
  }

  const alvo = alvoAtual(estado)
  // Verde: acertou de primeira. Amarelo: errou antes de acertar. Vermelho: revelado depois de 3 erros.
  // Memorizado: o cronômetro redesenha esta tela a cada 250 ms, e o mapa só deve mudar quando uma resposta muda.
  const estados = useMemo(() => {
    const e: Record<string, EstadoRegiao> = {}
    for (const [id, tipo] of Object.entries(estado.resolvidos)) {
      e[id] = tipo === 'revelado' ? 'revelado' : (estado.errosPorItem[id] ?? 0) > 0 ? 'parcial' : 'correto'
    }
    if (piscando && !(piscando in e)) e[piscando] = 'errado'
    if (estado.revelando && alvo) e[alvo] = 'piscar'
    return e
  }, [estado, piscando, alvo])

  const { feitos, total } = progresso(estado)
  const tempo = (fim ?? agora) - inicio
  const errados = itensErrados(estado)

  useEffect(() => {
    aoClicarRef.current = aoClicar
  })
  // Função estável: o mapa não é redesenhado só porque o cronômetro mudou.
  const clicarMapa = useCallback((id: string) => aoClicarRef.current(id), [])

  return (
    <section className="clicar">
      <div className="clicar-barra">
        <span>
          {TEXTOS.progresso}: {feitos}/{total}
        </span>
        <span>
          {TEXTOS.erros}: {estado.erros}
        </span>
        <span>
          {TEXTOS.tempo}: {formatarTempo(tempo)}
        </span>
      </div>

      <GeoMap
        telaCheia
        features={features}
        enquadramento={enquadramento}
        centro={centro}
        faixaLat={faixaLat}
        pontos={pontos}
        contorno={contorno}
        contexto={contexto}
        dificuldade={dificuldade}
        estados={estados}
        mostrarNome={estado.revelando ? alvo : undefined}
        onClique={clicarMapa}
      />

      {!terminou && alvo && (
        <div className="clicar-alvo" aria-live="polite">
          {nomes.get(alvo)}
        </div>
      )}

      {terminou && (
        <div className="clicar-resumo">
          <h2>{TEXTOS.fimDeJogo}</h2>
          <p>
            {TEXTOS.tempo}: {formatarTempo(tempo)} · {TEXTOS.erros}: {estado.erros}
          </p>
          {errados.length === 0 ? (
            <p>{TEXTOS.nenhumErro}</p>
          ) : (
            <>
              <p>{TEXTOS.itensComErro}</p>
              <ul>
                {errados.map((id) => (
                  <li key={id}>{nomes.get(id)}</li>
                ))}
              </ul>
            </>
          )}
          <button type="button" onClick={jogarDeNovo}>
            {TEXTOS.jogarDeNovo}
          </button>
          <BotaoCompartilhar texto={TEXTOS.textoQuiz(tituloQuiz, TEXTOS.modoClicar, Object.values(estado.resolvidos).filter((v) => v === 'acerto').length, ids.length, formatarTempo(tempo))} />
        </div>
      )}
    </section>
  )
}
