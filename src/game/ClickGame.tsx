import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { GeoMap, type Dificuldade, type EstadoRegiao, type Enquadramento, type Ponto } from '../components/GeoMap'
import type { Item } from '../data/geo'
import { tocar } from './som'
import { TEXTOS } from '../textos'
import { alvoAtual, clicar, concluido, iniciarClicar, itensErrados, progresso, pular, type EstadoClicar } from './clickMode'
import { useAvisarSaida } from '../components/voltaAndroid'
import { lerConfig } from '../config'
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
  terraEua?: Item[]
  dificuldade?: Dificuldade
  // Contrarrelógio: a partida acaba quando o tempo esgota.
  limiteMs?: number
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
  const { dificuldade = lerConfig().dificuldade, limiteMs, aoItem, onFim, tituloQuiz = '' } = props
  // Fixados no início: o pai recria essas listas ao gravar o resultado, o que refaria o mapa e o zoom.
  const [{ features, enquadramento, centro, faixaLat, pontos = SEM_PONTOS, contorno, contexto, terraEua }] = useState(props)
  const ids = useMemo(() => [...features.map((f) => f.id), ...pontos.map((p) => p.id)], [features, pontos])
  const nomes = useMemo(() => new Map<string, string>([...features.map((f) => [f.id, f.properties.name] as const), ...pontos.map((p) => [p.id, p.nome] as const)]), [features, pontos])

  const [estado, setEstado] = useState<EstadoClicar>(() => iniciarClicar(ids))
  const [inicio, setInicio] = useState(() => Date.now())
  const [fim, setFim] = useState<number | null>(null)
  const [agora, setAgora] = useState(() => Date.now())
  const [piscando, setPiscando] = useState<string | null>(null)
  const timerPiscar = useRef<number | undefined>(undefined)

  // Treino só dos erros: não grava resultado.
  const [treino, setTreino] = useState(false)
  const esgotado = limiteMs !== undefined && !concluido(estado) && agora - inicio >= limiteMs
  const terminou = concluido(estado) || esgotado
  useAvisarSaida(!terminou && (estado.atual > 0 || estado.erros > 0))
  const fimRef = useRef(onFim)
  useEffect(() => {
    fimRef.current = onFim
  })
  useEffect(() => {
    if (!esgotado || treino) return
    fimRef.current?.(limiteMs!, Object.values(estado.resolvidos).filter((v) => v === 'acerto').length, false)
  }, [esgotado])

  // Cronômetro: atualiza só enquanto o jogo está rodando.
  useEffect(() => {
    if (terminou) return
    const h = window.setInterval(() => setAgora(Date.now()), 250)
    return () => window.clearInterval(h)
  }, [terminou])

  useEffect(() => () => window.clearTimeout(timerPiscar.current), [])

  function jogarDeNovo(itens: string[] = ids) {
    window.clearTimeout(timerPiscar.current)
    const agoraMs = Date.now()
    setEstado(iniciarClicar(itens))
    setTreino(itens !== ids)
    setInicio(agoraMs)
    setAgora(agoraMs)
    setFim(null)
    setPiscando(null)
  }

  const aoClicarRef = useRef<(id: string) => void>(() => {})
  function aoClicar(id: string) {
    if (terminou) return
    const { estado: novo, resultado } = clicar(estado, id)
    if (resultado === 'fim' || resultado === 'ignorado') return
    // Acertou de primeira só se não houve erro no item.
    if (resultado === 'acerto') tocar('acerto')
    else if (resultado === 'erro' || resultado === 'revelado') tocar('erro')
    if (resultado === 'acerto' || resultado === 'revelado') aoItem?.(alvoAtual(estado)!, resultado === 'acerto' && !estado.errosPorItem[alvoAtual(estado)!])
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
      if (!treino) onFim?.(t - inicio, resolvidos.filter((v) => v === 'acerto').length, true, !resolvidos.includes('revelado'))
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
          {TEXTOS.tempo}: {formatarTempo(limiteMs === undefined ? tempo : Math.max(0, limiteMs - tempo))}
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
        terraEua={terraEua}
        dificuldade={dificuldade}
        estados={estados}
        mostrarNome={estado.revelando ? alvo : undefined}
        onClique={clicarMapa}
      />

      {!terminou && alvo && (
        <div className="clicar-alvo" aria-live="polite">
          {nomes.get(alvo)}
          {!estado.revelando && total - feitos > 1 && (
            <button type="button" className="clicar-pular" onClick={() => setEstado(pular(estado))}>
              {TEXTOS.pular}
            </button>
          )}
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
          {errados.length > 0 && (
            <button type="button" onClick={() => jogarDeNovo(errados)}>
              {TEXTOS.treinarErros}
            </button>
          )}
          <button type="button" onClick={() => jogarDeNovo()}>
            {TEXTOS.jogarDeNovo}
          </button>
          <BotaoCompartilhar texto={TEXTOS.textoQuiz(tituloQuiz, TEXTOS.modoClicar, Object.values(estado.resolvidos).filter((v) => v === 'acerto').length, ids.length, formatarTempo(tempo))} />
        </div>
      )}
    </section>
  )
}
