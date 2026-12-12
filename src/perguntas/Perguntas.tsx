import { CabecalhoTela } from '../components/Cabecalho'
import { useState, type FormEvent } from 'react'
import { BANDEIRAS, PAISES, type Pais } from '../data/paises'
import { montarRodada, TIPOS_PERGUNTA, type Pergunta, type TipoSessao } from '../game/perguntas'
import { registrarResposta } from '../game/leitner'
import { desistir, concluido, faltantes, iniciarDigitar, tentar, type EstadoDigitar } from '../game/typeMode'
import { TEXTOS, IDIOMA } from '../textos'
import { nomeDoPais, nomesCapitais } from '../data/nomesPaises'
import { ALIASES } from '../data/aliases'
import { tocar } from '../game/som'

const nomeP = (p: Pais) => nomeDoPais(p.alpha2, p.nome)
import './Perguntas.css'

const RODADA = 10
const MENU: TipoSessao[] = [...TIPOS_PERGUNTA, 'misto']

type Fase = { t: 'menu' } | { t: 'jogo'; tipo: TipoSessao; rodada: Pergunta[]; i: number; acertos: number } | { t: 'fim'; tipo: TipoSessao; rodada: Pergunta[]; acertos: number }

// Cada pergunta treina o país (bandeira) ou a capital, na revisão de repetição espaçada.
function idRevisao(p: Pergunta): string {
  return p.tipo.includes('capital') ? `capital:${p.alvo.alpha2}` : `pais:${p.alvo.alpha2}`
}

function enunciado(p: Pergunta): string {
  if (p.tipo === 'capital-pais') return TEXTOS.perguntaCapitalPais(nomesCapitais(p.alvo)[0])
  if (p.tipo === 'pais-capital') return TEXTOS.perguntaPaisCapital(nomeP(p.alvo))
  if (p.tipo === 'bandeira-pais') return TEXTOS.perguntaBandeiraPais
  return TEXTOS.perguntaPaisBandeira(nomeP(p.alvo))
}

// Escolha entre quatro opções: nome ou bandeira.
function PerguntaEscolha({ p, onProxima }: { p: Extract<Pergunta, { opcoes: Pais[] }>; onProxima: (acertou: boolean) => void }) {
  const [escolhido, setEscolhido] = useState<string | null>(null)
  const certo = p.alvo.alpha2
  const respondeu = escolhido !== null
  const bandeiraPergunta = p.tipo === 'bandeira-pais'

  return (
    <div className="perg">
      <h2>{enunciado(p)}</h2>
      {bandeiraPergunta && <img className="perg-bandeira-grande" src={BANDEIRAS[p.alvo.alpha2]} alt="" />}
      <div className={bandeiraPergunta ? 'perg-opcoes' : 'perg-opcoes perg-opcoes-texto'}>
        {p.opcoes.map((o) => {
          const classe = !respondeu ? '' : o.alpha2 === certo ? 'certa' : o.alpha2 === escolhido ? 'errada' : ''
          return (
            <button key={o.alpha2} type="button" className={classe} disabled={respondeu} onClick={() => setEscolhido(o.alpha2)}>
              {classe === 'certa' ? '✓ ' : classe === 'errada' ? '✗ ' : ''}
              {bandeiraPergunta ? nomeP(o) : <img className="perg-bandeira-opcao" src={BANDEIRAS[o.alpha2]} alt={TEXTOS.bandeiraDe} />}
            </button>
          )
        })}
      </div>
      {respondeu && (
        <>
          <p className={`perg-msg ${escolhido === certo ? 'certo' : 'errado'}`}>{escolhido === certo ? `✓ ${TEXTOS.certo}` : `✗ ${TEXTOS.errado} ${TEXTOS.resposta(nomeP(p.alvo))}`}</p>
          <button type="button" onClick={() => onProxima(escolhido === certo)}>
            {TEXTOS.proxima}
          </button>
        </>
      )}
    </div>
  )
}

// Digitar: capital → país (um nome) ou país → capital (cada capital precisa ser digitada).
function PerguntaDigitar({ p, onProxima }: { p: Extract<Pergunta, { tipo: 'capital-pais' | 'pais-capital' }>; onProxima: (acertou: boolean) => void }) {
  const alvo = p.alvo
  const itens = p.tipo === 'capital-pais' ? [{ id: alvo.alpha2, nome: nomeP(alvo) }] : nomesCapitais(alvo).map((c) => ({ id: c, nome: c }))
  // Apelidos só em português (são nomes de países do dado em pt).
  const [estado, setEstado] = useState<EstadoDigitar>(() => iniciarDigitar(itens, IDIOMA === 'pt' ? ALIASES : {}))
  const [texto, setTexto] = useState('')
  const [mensagem, setMensagem] = useState('')
  const acabou = concluido(estado) || estado.desistiu

  function enviar(e: FormEvent) {
    e.preventDefault()
    const r = tentar(estado, texto)
    setEstado(r.estado)
    if (r.resultado === 'acerto') setTexto('')
    else setMensagem(r.resultado === 'erro' ? TEXTOS.msgErro : r.resultado === 'repetido' ? TEXTOS.msgRepetido : '')
  }

  const pergunta = p.tipo === 'capital-pais' ? TEXTOS.perguntaCapitalPais(nomesCapitais(alvo)[0]) : TEXTOS.perguntaPaisCapital(nomeP(alvo))
  const resposta = p.tipo === 'capital-pais' ? nomeP(alvo) : nomesCapitais(alvo).join(', ')

  return (
    <div className="perg">
      <h2>{pergunta}</h2>
      {!acabou && (
        <form className="digitar-form" onSubmit={enviar}>
          <input type="text" value={texto} onChange={(e) => setTexto(e.target.value)} placeholder={TEXTOS.dicaCampo} autoFocus autoComplete="off" aria-label={TEXTOS.campoNome} />
          <button type="submit">{TEXTOS.enviar}</button>
          <button type="button" onClick={() => setEstado(desistir(estado))}>
            {TEXTOS.desistir}
          </button>
        </form>
      )}
      {!acabou && mensagem && <p className="perg-msg">{mensagem}</p>}
      {acabou && (
        <>
          <p className={`perg-msg ${concluido(estado) ? 'certo' : 'errado'}`}>{concluido(estado) ? `✓ ${TEXTOS.certo}` : `✗ ${TEXTOS.errado} ${TEXTOS.resposta(resposta)}`}</p>
          {estado.desistiu && faltantes(estado).length > 0 && <p>{TEXTOS.faltantes}: {resposta}</p>}
          <button type="button" onClick={() => onProxima(concluido(estado))}>
            {TEXTOS.proxima}
          </button>
        </>
      )}
    </div>
  )
}

interface PerguntasProps {
  onVoltar: () => void
  // Rodada pronta (desafio do estudo ou revisão do dia): pula o menu e não oferece nova rodada.
  rodadaFixa?: Pergunta[]
  aoFim?: (acertos: number, total: number) => void
  // Treino separado: só bandeiras ou só capitais, com título próprio.
  tipos?: TipoSessao[]
  titulo?: string
}

export function Perguntas({ onVoltar, rodadaFixa, aoFim, tipos, titulo }: PerguntasProps) {
  const [fase, setFase] = useState<Fase>(() => (rodadaFixa ? { t: 'jogo', tipo: 'misto', rodada: rodadaFixa, i: 0, acertos: 0 } : { t: 'menu' }))

  const iniciar = (tipo: TipoSessao) => setFase({ t: 'jogo', tipo, rodada: montarRodada(PAISES, tipo, RODADA), i: 0, acertos: 0 })

  if (fase.t === 'menu') {
    return (
      <section className="perg">
        <CabecalhoTela titulo={titulo ?? TEXTOS.perguntasTitulo} icone="🏳️" />
        <div className="lista-botoes">
          {(tipos ?? MENU).map((t) => (
            <button key={t} type="button" onClick={() => iniciar(t)}>
              {TEXTOS.tiposPergunta[t]}
            </button>
          ))}
          <button type="button" onClick={onVoltar}>
            {TEXTOS.voltar}
          </button>
        </div>
      </section>
    )
  }

  if (fase.t === 'fim') {
    return (
      <section className="perg">
        <h2>{TEXTOS.fimDeJogo}</h2>
        <p>{TEXTOS.resultadoPerguntas(fase.acertos, fase.rodada.length)}</p>
        <div className="lista-botoes">
          {!rodadaFixa && (
            <button type="button" onClick={() => iniciar(fase.tipo)}>
              {TEXTOS.jogarDeNovoPerguntas}
            </button>
          )}
          <button type="button" onClick={() => (rodadaFixa ? onVoltar() : setFase({ t: 'menu' }))}>
            {TEXTOS.voltar}
          </button>
        </div>
      </section>
    )
  }

  const p = fase.rodada[fase.i]
  const proxima = (acertou: boolean) => {
    registrarResposta(idRevisao(p), acertou)
    tocar(acertou ? 'acerto' : 'erro')
    const acertos = fase.acertos + (acertou ? 1 : 0)
    if (fase.i + 1 < fase.rodada.length) {
      setFase({ ...fase, i: fase.i + 1, acertos })
    } else {
      setFase({ t: 'fim', tipo: fase.tipo, rodada: fase.rodada, acertos })
      aoFim?.(acertos, fase.rodada.length)
    }
  }

  return (
    <section className="perg">
      <div className="perg-barra">
        <span>
          {fase.i + 1}/{fase.rodada.length}
        </span>
        <span>
          {TEXTOS.progresso}: {fase.acertos}
        </span>
      </div>
      {p.tipo === 'bandeira-pais' || p.tipo === 'pais-bandeira' ? (
        <PerguntaEscolha key={fase.i} p={p} onProxima={proxima} />
      ) : (
        <PerguntaDigitar key={fase.i} p={p as Extract<Pergunta, { tipo: 'capital-pais' | 'pais-capital' }>} onProxima={proxima} />
      )}
    </section>
  )
}
