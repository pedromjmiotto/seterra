import { useEffect, useRef, useState, type FormEvent } from 'react'
import { GeoMap, type Enquadramento, type EstadoRegiao } from '../components/GeoMap'
import type { Item } from '../data/geo'
import { desistir, concluido, faltantes, iniciarDigitar, tentar, type EstadoDigitar } from './typeMode'
import './TypeGame.css'

interface TypeGameProps {
  features: Item[]
  enquadramento: Enquadramento
}

const MENSAGENS: Record<string, string> = {
  erro: 'Nenhuma região com esse nome. Confira a grafia completa.',
  repetido: 'Essa região já foi citada.',
  vazio: 'Digite um nome.',
  encerrado: 'O jogo já terminou.',
}

function formatarTempo(ms: number): string {
  const s = Math.floor(ms / 1000)
  return `${String(Math.floor(s / 60)).padStart(2, '0')}:${String(s % 60).padStart(2, '0')}`
}

export function TypeGame({ features, enquadramento }: TypeGameProps) {
  const itens = features.map((f) => ({ id: f.id, nome: f.properties.name }))
  const nomes = new Map(itens.map((i) => [i.id, i.nome]))

  const [estado, setEstado] = useState<EstadoDigitar>(() => iniciarDigitar(itens))
  const [texto, setTexto] = useState('')
  const [mensagem, setMensagem] = useState('')
  const [inicio, setInicio] = useState(() => Date.now())
  const [fim, setFim] = useState<number | null>(null)
  const [agora, setAgora] = useState(() => Date.now())
  const campo = useRef<HTMLInputElement>(null)

  const acabou = concluido(estado) || estado.desistiu

  useEffect(() => {
    if (acabou) return
    const h = window.setInterval(() => setAgora(Date.now()), 250)
    return () => window.clearInterval(h)
  }, [acabou])

  useEffect(() => {
    if (!acabou && fim === null && (concluido(estado) || estado.desistiu)) setFim(Date.now())
  }, [acabou, estado, fim])

  function enviar(e: FormEvent) {
    e.preventDefault()
    const { estado: novo, resultado } = tentar(estado, texto)
    setEstado(novo)
    if (resultado === 'acerto') {
      setTexto('')
      setMensagem('')
    } else {
      setMensagem(MENSAGENS[resultado] ?? '')
    }
    campo.current?.focus()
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
          Encontrados: {estado.encontrados.length}/{estado.ids.length}
        </span>
        <span>Tempo: {formatarTempo(tempo)}</span>
      </div>

      <GeoMap features={features} enquadramento={enquadramento} estados={estados} />

      {!acabou && (
        <form className="digitar-form" onSubmit={enviar}>
          <input
            ref={campo}
            type="text"
            value={texto}
            onChange={(e) => setTexto(e.target.value)}
            placeholder="Digite o nome e pressione Enter"
            autoFocus
            autoComplete="off"
            aria-label="Nome da região"
          />
          <button type="submit">Enviar</button>
          <button type="button" onClick={() => setEstado(desistir(estado))}>
            Desistir
          </button>
        </form>
      )}
      {!acabou && mensagem && <p className="digitar-msg">{mensagem}</p>}

      {estado.encontrados.length > 0 && (
        <>
          <h3>Citados</h3>
          <ul className="digitar-lista">
            {estado.encontrados.map((id) => (
              <li key={id}>{nomes.get(id)}</li>
            ))}
          </ul>
        </>
      )}

      {estado.desistiu && (
        <>
          <h3>Faltantes</h3>
          <ul className="digitar-faltantes">
            {faltando.map((id) => (
              <li key={id}>{nomes.get(id)}</li>
            ))}
          </ul>
        </>
      )}

      {concluido(estado) && <p className="digitar-fim">Todas as regiões encontradas em {formatarTempo(tempo)}.</p>}

      {acabou && (
        <button type="button" onClick={jogarDeNovo}>
          Jogar de novo
        </button>
      )}
    </section>
  )
}
