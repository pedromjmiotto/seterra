import { useEffect, useRef, useState, type FormEvent } from 'react'
import { GeoMap, type Enquadramento, type EstadoRegiao, type Ponto } from '../components/GeoMap'
import type { Item } from '../data/geo'
import { TEXTOS } from '../textos'
import { desistir, concluido, faltantes, iniciarDigitar, tentar, type EstadoDigitar } from './typeMode'
import { formatarTempo } from './tempo'
import './TypeGame.css'

interface TypeGameProps {
  features: Item[]
  enquadramento: Enquadramento
  centro?: [number, number]
  pontos?: Ponto[]
  onFim?: (tempoMs: number) => void
}

const MENSAGENS: Record<string, string> = {
  erro: TEXTOS.msgErro,
  repetido: TEXTOS.msgRepetido,
  vazio: TEXTOS.msgVazio,
  encerrado: TEXTOS.msgEncerrado,
}

export function TypeGame({ features, enquadramento, centro, pontos = [], onFim }: TypeGameProps) {
  const itens = [...features.map((f) => ({ id: f.id, nome: f.properties.name })), ...pontos.map((p) => ({ id: p.id, nome: p.nome }))]
  const nomes = new Map(itens.map((i) => [i.id, i.nome]))

  const [estado, setEstado] = useState<EstadoDigitar>(() => iniciarDigitar(itens))
  const [texto, setTexto] = useState('')
  const [mensagem, setMensagem] = useState('')
  const [inicio, setInicio] = useState(() => Date.now())
  const [fim, setFim] = useState<number | null>(null)
  const [agora, setAgora] = useState(() => Date.now())
  const campo = useRef<HTMLInputElement>(null)

  const acabou = concluido(estado) || estado.desistiu

  // Cronômetro: para no fim exato (fim), não no último tick.
  useEffect(() => {
    if (acabou) return
    const h = window.setInterval(() => setAgora(Date.now()), 250)
    return () => window.clearInterval(h)
  }, [acabou])

  function enviar(e: FormEvent) {
    e.preventDefault()
    const { estado: novo, resultado } = tentar(estado, texto)
    setEstado(novo)
    if (resultado === 'acerto') {
      setTexto('')
      setMensagem('')
      if (concluido(novo)) {
        const t = Date.now()
        setFim(t)
        onFim?.(t - inicio)
      }
    } else {
      setMensagem(MENSAGENS[resultado] ?? '')
    }
    campo.current?.focus()
  }

  function clicarDesistir() {
    setEstado(desistir(estado))
    setFim(Date.now())
  }

  function jogarDeNovo() {
    setEstado(iniciarDigitar(itens))
    setTexto('')
    setMensagem('')
    setInicio(Date.now())
    setAgora(Date.now())
    setFim(null)
    campo.current?.focus()
  }

  const faltando = faltantes(estado)
  const tempo = (fim ?? agora) - inicio

  // Cor: encontrada = verde; desistiu = faltantes em vermelho; resto = neutro.
  const estados: Record<string, EstadoRegiao> = {}
  for (const id of estado.encontrados) estados[id] = 'correto'
  if (estado.desistiu) for (const id of faltando) estados[id] = 'errado'

  return (
    <section className="digitar">
      <div className="digitar-barra">
        <span>
          {TEXTOS.encontrados}: {estado.encontrados.length}/{estado.ids.length}
        </span>
        <span>
          {TEXTOS.tempo}: {formatarTempo(tempo)}
        </span>
      </div>

      <GeoMap features={features} enquadramento={enquadramento} centro={centro} pontos={pontos} estados={estados} />

      {!acabou && (
        <form className="digitar-form" onSubmit={enviar}>
          <input
            ref={campo}
            type="text"
            value={texto}
            onChange={(e) => setTexto(e.target.value)}
            placeholder={TEXTOS.dicaCampo}
            autoFocus
            autoComplete="off"
            aria-label={TEXTOS.campoNome}
          />
          <button type="submit">{TEXTOS.enviar}</button>
          <button type="button" onClick={clicarDesistir}>
            {TEXTOS.desistir}
          </button>
        </form>
      )}
      {!acabou && mensagem && <p className="digitar-msg">{mensagem}</p>}

      {estado.encontrados.length > 0 && (
        <>
          <h3>{TEXTOS.citados}</h3>
          <ul className="digitar-lista">
            {estado.encontrados.map((id) => (
              <li key={id}>{nomes.get(id)}</li>
            ))}
          </ul>
        </>
      )}

      {estado.desistiu && (
        <>
          <h3>{TEXTOS.faltantes}</h3>
          <ul className="digitar-faltantes">
            {faltando.map((id) => (
              <li key={id}>{nomes.get(id)}</li>
            ))}
          </ul>
        </>
      )}

      {concluido(estado) && (
        <p className="digitar-fim">
          {TEXTOS.concluidoEm} {formatarTempo(tempo)}.
        </p>
      )}

      {acabou && (
        <button type="button" onClick={jogarDeNovo}>
          {TEXTOS.jogarDeNovo}
        </button>
      )}
    </section>
  )
}
