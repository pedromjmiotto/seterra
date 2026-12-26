import { Reacao } from '../components/Reacao'
import { useEffect, useMemo, useRef, useState, type FormEvent } from 'react'
import { GeoMap, type Dificuldade, type Enquadramento, type EstadoRegiao, type Ponto } from '../components/GeoMap'
import { DisputaNoMapa } from '../components/NotasDisputa'
import type { Item } from '../data/geo'
import { IDIOMA, TEXTOS } from '../textos'
import { CAMPO_DE_NOME, desistir, concluido, faltantes, iniciarDigitar, tentar, type EstadoDigitar } from './typeMode'
import { porcento } from './dominio'
import { formatarTempo } from './tempo'
import { textoPontos } from './pontos'
import { tocar } from './som'
import { ALIASES } from '../data/aliases'
import { BotaoCompartilhar } from '../components/Compartilhar'
import { MenuPausa } from '../components/MenuPausa'
import { usePausa } from '../components/usePausa'
import { retomar } from './guardada'
import { lerConfig } from '../config'
import './TypeGame.css'

interface TypeGameProps {
  features: Item[]
  enquadramento: Enquadramento
  centro?: [number, number]
  faixaLat?: [number, number]
  pontos?: Ponto[]
  contorno?: Item[]
  contexto?: Item[]
  aliases?: Record<string, string>
  dificuldade?: Dificuldade
  // Resultado por item para a revisão de repetição espaçada.
  aoItem?: (id: string, acertou: boolean) => void
  onFim?: (tempoMs: number, acertos: number, completo: boolean) => void
  onSair: () => void
  tituloQuiz?: string
  // País dos estados ou cidades do quiz: a nota de disputa é a dele, e só no fim, porque pode citar uma resposta.
  pais?: { alpha2: string; nome: string }
  // Texto do campo vazio, quando não se digita o nome do próprio lugar (capitais).
  dica?: string
}

const mensagens = (): Record<string, string> => ({
  erro: TEXTOS.msgErro,
  repetido: TEXTOS.msgRepetido,
  vazio: TEXTOS.msgVazio,
  encerrado: TEXTOS.msgEncerrado,
})

const SEM_PONTOS: Ponto[] = []

export function TypeGame(props: TypeGameProps) {
  const { aliases = ALIASES, dificuldade = lerConfig().dificuldade, aoItem, onFim, onSair, tituloQuiz = '', dica = TEXTOS.dicaCampo, pais } = props
  // Fixados no início: o pai recria essas listas ao gravar o resultado, o que refaria o mapa e o zoom.
  const [{ features, enquadramento, centro, faixaLat, pontos = SEM_PONTOS, contorno, contexto }] = useState(props)
  const itens = [...features.map((f) => ({ id: f.id, nome: f.properties.name })), ...pontos.map((p) => ({ id: p.id, nome: p.nome }))]
  const nomes = new Map(itens.map((i) => [i.id, i.nome]))

  const [volta] = useState(() => retomar<{ encontrados: string[]; treino: boolean }>('digitar', itens.map((i) => i.id), (p) => p.encontrados))
  const [estado, setEstado] = useState<EstadoDigitar>(() => ({ ...iniciarDigitar(itens, aliases), encontrados: volta?.partida.encontrados ?? [] }))
  const [texto, setTexto] = useState('')
  const [mensagem, setMensagem] = useState('')
  const [inicio, setInicio] = useState(() => Date.now() - (volta?.ms ?? 0))
  const [fim, setFim] = useState<number | null>(null)
  const [agora, setAgora] = useState(() => Date.now())
  // Treino só dos que faltaram: não grava resultado nem dá pontos.
  const [treino, setTreino] = useState(volta?.partida.treino ?? false)
  const campo = useRef<HTMLInputElement>(null)

  const acabou = concluido(estado) || estado.desistiu

  const pausa = usePausa({
    modo: 'digitar', rodando: !acabou, comecou: estado.encontrados.length > 0, retomada: !!volta, inicio, dados: { encontrados: estado.encontrados, treino },
    devolver: (ms) => {
      setInicio(inicio + ms)
      setAgora(Date.now())
    },
  })

  // Cronômetro: para no fim exato (fim), não no último tick.
  useEffect(() => {
    if (acabou || pausa.pausado) return
    const h = window.setInterval(() => setAgora(Date.now()), 250)
    return () => window.clearInterval(h)
  }, [acabou, pausa.pausado])

  function enviar(e: FormEvent) {
    e.preventDefault()
    const { estado: novo, resultado, id } = tentar(estado, texto)
    setEstado(novo)
    if (resultado === 'acerto' || resultado === 'erro') tocar(resultado)
    if (resultado === 'acerto') {
      if (id) aoItem?.(id, true)
      setTexto('')
      setMensagem('')
      if (concluido(novo)) {
        const t = Date.now()
        setFim(t)
        if (!treino) onFim?.(t - inicio, novo.encontrados.length, true)
      }
    } else {
      setMensagem(mensagens()[resultado] ?? '')
    }
    campo.current?.focus()
  }

  function clicarDesistir() {
    const t = Date.now()
    setEstado(desistir(estado))
    setFim(t)
    faltantes(estado).forEach((id) => aoItem?.(id, false))
    if (!treino) onFim?.(t - inicio, estado.encontrados.length, false)
  }

  // No treino, os já encontrados continuam no mapa e contam como citados.
  function jogarDeNovo(encontrados: string[] = []) {
    setEstado({ ...iniciarDigitar(itens, aliases), encontrados })
    setTreino(encontrados.length > 0)
    setTexto('')
    setMensagem('')
    setInicio(Date.now())
    setAgora(Date.now())
    setFim(null)
    campo.current?.focus()
  }

  const faltando = faltantes(estado)
  const ultimo = estado.encontrados.at(-1)
  // Mostra onde fica o que a pessoa acabou de escrever: num país pequeno só mudava um pontinho. A cidade já mostra o próprio nome.
  const achado = !acabou && dificuldade !== 'sem-pistas' && !pontos.some((p) => p.id === ultimo) ? ultimo : undefined
  const tempo = (fim ?? agora) - inicio

  // Cor: encontrada = verde; desistiu = faltantes em vermelho; resto = neutro.
  // Memorizado: o cronômetro redesenha a tela, mas o mapa só muda quando uma resposta muda.
  const estados = useMemo(() => {
    const e: Record<string, EstadoRegiao> = {}
    for (const id of estado.encontrados) e[id] = 'correto'
    if (estado.desistiu) for (const id of faltantes(estado)) e[id] = 'errado'
    return e
  }, [estado])

  return (
    <section className="digitar">
      <MenuPausa pausa={pausa} onSair={onSair} />
      <div className="digitar-barra">
        <span>
          <span className="clicar-rotulo">{TEXTOS.encontrados}: </span>{estado.encontrados.length}/{estado.ids.length}
        </span>
        <span>
          {TEXTOS.tempo}: {formatarTempo(tempo)}
        </span>
      </div>

      <GeoMap telaCheia features={features} enquadramento={enquadramento} centro={centro} faixaLat={faixaLat} pontos={pontos} contorno={contorno} contexto={contexto} dificuldade={dificuldade} estados={estados} mostrarNome={achado} />
      {!pais && !acabou && ultimo && <DisputaNoMapa key={ultimo} alpha2={ultimo} nome={nomes.get(ultimo)!} />}

      {/* Fora do painel: dentro dele, cada erro o fazia crescer e cobrir o sul do mapa. */}
      {!acabou && mensagem && <p className="digitar-msg" role="alert">{mensagem}</p>}
      <div className="digitar-painel">
        {!acabou && (
          <form className="digitar-form" onSubmit={enviar}>
            <input
              ref={campo}
              {...CAMPO_DE_NOME}
              value={texto}
              onChange={(e) => {
                setTexto(e.target.value)
                setMensagem('')
              }}
              placeholder={dica}
              autoFocus
              aria-label={TEXTOS.campoNome}
            />
            <button type="submit">{TEXTOS.enviar}</button>
            <button type="button" onClick={clicarDesistir}>
              {TEXTOS.desistir}
            </button>
          </form>
        )}

        {acabou && (
          <div className="digitar-fim">
            <h2>{TEXTOS.fimDeJogo}</h2>
            <Reacao parte={estado.encontrados.length / estado.ids.length} />
            <p className="clicar-pontos">{porcento(estado.encontrados.length / estado.ids.length)}</p>
            <p>
              {TEXTOS.tempo}: {formatarTempo(tempo)} · {TEXTOS.encontrados}: {estado.encontrados.length}/{estado.ids.length}
            </p>
            {!treino && <p>{textoPontos(estado.encontrados.length, dificuldade)}</p>}
          </div>
        )}
        {acabou && (
          <div className="digitar-botoes">
            {estado.desistiu && estado.encontrados.length > 0 && (
              <button type="button" onClick={() => jogarDeNovo(estado.encontrados)}>
                {TEXTOS.treinarErros}
              </button>
            )}
            <button type="button" onClick={() => jogarDeNovo()}>
              {TEXTOS.jogarDeNovo}
            </button>
            {!treino && <BotaoCompartilhar texto={TEXTOS.textoQuiz(tituloQuiz, TEXTOS.modoDigitar, estado.encontrados.length, estado.ids.length, formatarTempo(tempo))} />}
          </div>
        )}

        {/* Quiz de um país: a nota é sempre a mesma e, sobre o mapa, cobria as regiões. */}
        {acabou && (pais ? <DisputaNoMapa {...pais} /> : ultimo && <DisputaNoMapa key={ultimo} alpha2={ultimo} nome={nomes.get(ultimo)!} />)}

        {estado.desistiu && (
          <>
            <h3>{TEXTOS.faltantes}</h3>
            <p className="digitar-faltantes">{faltando.map((id) => nomes.get(id)!).sort((x, y) => x.localeCompare(y, IDIOMA)).join(', ')}</p>
          </>
        )}

        {/* Fechada por padrão: a lista cresce a cada acerto e cobriria o mapa. */}
        {(!acabou || estado.encontrados.length > 0) && (
          <details className={estado.encontrados.length ? undefined : 'vazio'}>
            <summary>{TEXTOS.citados}</summary>
            <p>{estado.encontrados.map((id) => nomes.get(id)).join(', ')}</p>
          </details>
        )}
      </div>
    </section>
  )
}
