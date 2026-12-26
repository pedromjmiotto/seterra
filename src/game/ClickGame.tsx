import { Reacao } from '../components/Reacao'
import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { GeoMap, type Dificuldade, type EstadoRegiao, type Enquadramento, type Ponto } from '../components/GeoMap'
import { DisputaNoMapa } from '../components/NotasDisputa'
import type { Item } from '../data/geo'
import { tocar } from './som'
import { fracao, porcento } from './dominio'
import { textoPontos } from './pontos'
import { TEXTOS } from '../textos'
import { alvoAtual, clicar, concluido, iniciarClicar, itensErrados, progresso, type EstadoClicar } from './clickMode'
import { MenuPausa } from '../components/MenuPausa'
import { usePausa } from '../components/usePausa'
import { retomar } from './guardada'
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
  dificuldade?: Dificuldade
  // Contrarrelógio: a partida acaba quando o tempo esgota.
  limiteMs?: number
  // Resultado por item (cidade ou país) para a revisão de repetição espaçada.
  aoItem?: (id: string, acertou: boolean) => void
  // valeTempo: falso quando algum item precisou ser revelado (o tempo não vira recorde).
  // acertos: só os de primeira; depois: achados depois de errar (os revelados não entram em nenhum).
  onFim?: (tempoMs: number, acertos: number, completo: boolean, valeTempo?: boolean, depois?: number) => void
  onSair: () => void
  tituloQuiz?: string
  // País dos estados ou cidades do quiz: a nota de disputa é a dele. Sem isto, cada item é um país.
  pais?: { alpha2: string; nome: string }
}


// Tempo do vermelho e do nome de quem foi clicado por engano.
const DURACAO_PISCAR_MS = 1500

// Lista fixa: um [] novo a cada tique do cronômetro faria o mapa recalcular toda a geometria.
const SEM_PONTOS: Ponto[] = []

function contar(e: EstadoClicar) {
  const achados = Object.keys(e.resolvidos).filter((id) => e.resolvidos[id] === 'acerto')
  const depois = achados.filter((id) => (e.errosPorItem[id] ?? 0) > 0).length
  return { primeira: achados.length - depois, depois }
}

export function ClickGame(props: ClickGameProps) {
  const { dificuldade = lerConfig().dificuldade, limiteMs, aoItem, onFim, onSair, tituloQuiz = '', pais } = props
  // Fixados no início: o pai recria essas listas ao gravar o resultado, o que refaria o mapa e o zoom.
  const [{ features, enquadramento, centro, faixaLat, pontos = SEM_PONTOS, contorno, contexto }] = useState(props)
  const ids = useMemo(() => [...features.map((f) => f.id), ...pontos.map((p) => p.id)], [features, pontos])
  const nomes = useMemo(() => new Map<string, string>([...features.map((f) => [f.id, f.properties.name] as const), ...pontos.map((p) => [p.id, p.nome] as const)]), [features, pontos])

  const [volta] = useState(() => retomar<{ estado: EstadoClicar; treino: boolean }>('clicar', ids, (p) => p.estado.ordem))
  const [estado, setEstado] = useState<EstadoClicar>(() => volta?.partida.estado ?? iniciarClicar(ids))
  const [inicio, setInicio] = useState(() => Date.now() - (volta?.ms ?? 0))
  const [fim, setFim] = useState<number | null>(null)
  const [agora, setAgora] = useState(() => Date.now())
  const [piscando, setPiscando] = useState<string | null>(null)
  const timerPiscar = useRef<number | undefined>(undefined)
  // Partida antes do último toque errado: se ele era o começo de um toque duplo (zoom), o erro é desfeito.
  const antesDoErro = useRef<{ estado: EstadoClicar; t: number } | null>(null)

  // Treino só dos erros: não grava resultado.
  const [treino, setTreino] = useState(volta?.partida.treino ?? false)
  const esgotado = limiteMs !== undefined && !concluido(estado) && agora - inicio >= limiteMs
  const terminou = concluido(estado) || esgotado
  const pausa = usePausa({
    modo: 'clicar', rodando: !terminou, comecou: estado.atual > 0 || estado.erros > 0, retomada: !!volta, inicio, dados: { estado, treino },
    devolver: (ms) => {
      setInicio(inicio + ms)
      setAgora(Date.now())
    },
  })
  const fimRef = useRef(onFim)
  useEffect(() => {
    fimRef.current = onFim
  })
  useEffect(() => {
    if (!esgotado || treino) return
    const r = contar(estado)
    fimRef.current?.(limiteMs!, r.primeira, false, true, r.depois)
  }, [esgotado])

  // Cronômetro: atualiza só enquanto o jogo está rodando.
  useEffect(() => {
    if (terminou || pausa.pausado) return
    const h = window.setInterval(() => setAgora(Date.now()), 250)
    return () => window.clearInterval(h)
  }, [terminou, pausa.pausado])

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

  const aoClicarRef = useRef<(id: string, sob?: string[]) => void>(() => {})
  function aoClicar(tocado: string, sob?: string[]) {
    if (terminou) return
    // Cidade certa escondida sob o ponto tocado conta como tocada.
    const certo = alvoAtual(estado)
    const id = certo && sob?.includes(certo) ? certo : tocado
    const { estado: novo, resultado } = clicar(estado, id)
    if (resultado === 'fim' || resultado === 'ignorado') return
    // Acertou de primeira só se não houve erro no item.
    if (resultado === 'acerto') tocar('acerto')
    else tocar('erro')
    if (resultado === 'acerto' || resultado === 'revelado') aoItem?.(alvoAtual(estado)!, resultado === 'acerto' && !estado.errosPorItem[alvoAtual(estado)!])
    setEstado(novo)
    antesDoErro.current = null
    if (resultado === 'erro' || resultado === 'revelar') {
      antesDoErro.current = { estado, t: Date.now() }
      setPiscando(id)
      window.clearTimeout(timerPiscar.current)
      timerPiscar.current = window.setTimeout(() => setPiscando(null), DURACAO_PISCAR_MS)
    }
    if (concluido(novo)) {
      const t = Date.now()
      setFim(t)
      const r = contar(novo)
      if (!treino) onFim?.(t - inicio, r.primeira, true, !Object.values(novo.resolvidos).includes('revelado'), r.depois)
    }
  }

  function desfazerErro() {
    const antes = antesDoErro.current
    antesDoErro.current = null
    if (!antes || Date.now() - antes.t > 500) return
    window.clearTimeout(timerPiscar.current)
    setPiscando(null)
    setEstado(antes.estado)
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
  const ultimo = Object.keys(estado.resolvidos).at(-1)
  const tempo = (fim ?? agora) - inicio
  const errados = itensErrados(estado)

  const desfazerRef = useRef(() => {})
  useEffect(() => {
    desfazerRef.current = desfazerErro
    aoClicarRef.current = aoClicar
  })
  // Função estável: o mapa não é redesenhado só porque o cronômetro mudou.
  const desfazerMapa = useCallback(() => desfazerRef.current(), [])
  const clicarMapa = useCallback((id: string, sob?: string[]) => aoClicarRef.current(id, sob), [])

  return (
    <section className="clicar">
      <MenuPausa pausa={pausa} onSair={onSair} />
      <div className="clicar-barra">
        <span>
          <span className="clicar-rotulo">{TEXTOS.progresso}: </span>{feitos}/{total}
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
        dificuldade={dificuldade}
        estados={estados}
        mostrarNome={estado.revelando ? alvo : undefined}
        mostrarErro={piscando ?? undefined}
        onClique={clicarMapa}
        onDuplo={desfazerMapa}
      />
      {!pais && !terminou && ultimo && <DisputaNoMapa key={ultimo} alpha2={ultimo} nome={nomes.get(ultimo)!} />}

      {!terminou && alvo && (
        <div className={`clicar-alvo ${(nomes.get(alvo)?.length ?? 0) > 18 ? 'longo' : ''}`} aria-live="polite">
          {nomes.get(alvo)}
        </div>
      )}

      {terminou && (
        <div className="clicar-resumo">
          <h2>{TEXTOS.fimDeJogo}</h2>
          <Reacao parte={contar(estado).primeira / ids.length} />
          <p className="clicar-pontos">{porcento(fracao({ ...contar(estado), acertos: contar(estado).primeira, total: ids.length }))}</p>
          <p>
            {TEXTOS.tempo}: {formatarTempo(tempo)} · {TEXTOS.erros}: {estado.erros}
          </p>
          <p>{textoPontos(contar(estado).primeira, dificuldade)}</p>
          {limiteMs !== undefined && <p>{concluido(estado) ? TEXTOS.contrarrelogioVenceu : TEXTOS.contrarrelogioPerdeu}</p>}
          {errados.length > 0 && (
            <button type="button" onClick={() => jogarDeNovo(errados)}>
              {TEXTOS.treinarErros}
            </button>
          )}
          <button type="button" onClick={() => jogarDeNovo()}>
            {TEXTOS.jogarDeNovo}
          </button>
          <BotaoCompartilhar texto={TEXTOS.textoQuiz(tituloQuiz, TEXTOS.modoClicar, contar(estado).primeira, ids.length, formatarTempo(tempo))} />
          {/* Depois dos botões: com muitos erros, a lista empurrava "Jogar de novo" para fora da tela. */}
          {errados.length > 0 && (
            <>
              <p>{TEXTOS.itensComErro}</p>
              <ul>
                {errados.map((id) => (
                  <li key={id}>
                    <span className={`cor-item ${estados[id] ?? ''}`} aria-hidden="true" />
                    {nomes.get(id)}
                  </li>
                ))}
              </ul>
            </>
          )}
          {pais ? <DisputaNoMapa {...pais} /> : ultimo && <DisputaNoMapa key={ultimo} alpha2={ultimo} nome={nomes.get(ultimo)!} />}
        </div>
      )}
    </section>
  )
}
