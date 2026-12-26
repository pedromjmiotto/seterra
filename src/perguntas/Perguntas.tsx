import { Reacao } from '../components/Reacao'
import { CabecalhoTela } from '../components/Cabecalho'
import { ListaItens } from '../components/ListaItens'
import { IconeInicio } from '../components/IconesInicio'
import { VoltarTopo } from '../components/VoltarTopo'
import { MenuPausa } from '../components/MenuPausa'
import { usePausaSemRelogio } from '../components/usePausa'
import { useState, type FormEvent } from 'react'
import { useTempoDeJogo } from '../game/rodada'
import { useVoltaNivel } from '../components/voltaAndroid'
import { BANDEIRAS, PAISES, type Pais } from '../data/paises'
import { aliasesBandeira, montarRodada, repetir, rodadaDe, TIPOS_PERGUNTA, type Pergunta, type TipoPergunta, type TipoSessao } from '../game/perguntas'
import type { Item } from '../data/geo'
import { Contorno } from './Contorno'
import { registrarResposta } from '../game/leitner'
import { CAMPO_DE_NOME, desistir, concluido, iniciarDigitar, tentar, type EstadoDigitar } from '../game/typeMode'
import { TEXTOS, IDIOMA } from '../textos'
import { outrosNomesCapitais, nomeDoPais, nomesCapitais } from '../data/nomesPaises'
import { aliasesDe } from '../data/aliases'
import { tocar } from '../game/som'
import { NotasDisputa } from '../components/NotasDisputa'
import { Erros, type Erro } from './Erros'
import { focar } from '../components/focar'

const nomeP = (p: Pais) => nomeDoPais(p.alpha2, p.nome)
import './Perguntas.css'

const RODADA = 10
const MENU: TipoSessao[] = [...TIPOS_PERGUNTA, 'misto']

type Fase = { t: 'menu' } | { t: 'jogo'; tipo: TipoSessao; rodada: Pergunta[]; i: number; acertos: number; erros: Pergunta[] } | { t: 'fim'; tipo: TipoSessao; rodada: Pergunta[]; acertos: number; erros: Pergunta[] }

// Cada pergunta treina o país (bandeira) ou a capital, na revisão de repetição espaçada.
function idRevisao(p: Pergunta): string {
  return p.tipo.includes('capital') ? `capital:${p.alvo.alpha2}` : `pais:${p.alvo.alpha2}`
}

function enunciado(p: Pergunta): string {
  if (p.tipo === 'contorno') return TEXTOS.perguntaContorno
  if (p.tipo === 'capital-pais') return TEXTOS.perguntaCapitalPais(nomesCapitais(p.alvo)[0])
  if (p.tipo === 'pais-capital') return TEXTOS.perguntaPaisCapital(nomeP(p.alvo))
  if (p.tipo === 'bandeira-pais') return TEXTOS.perguntaBandeiraPais
  return TEXTOS.perguntaPaisBandeira(nomeP(p.alvo))
}

// Rodada retomada não sabe os erros de antes: sem a lista inteira, não mostra nenhuma.
const errosDe = (f: { erros: Pergunta[]; rodada: Pergunta[]; acertos: number }) => (f.erros.length === f.rodada.length - f.acertos ? f.erros.map(erroDe) : [])
export const erroDe = (p: Pergunta): Erro => ({
  pergunta: enunciado(p),
  resposta: p.tipo === 'pais-bandeira' ? '' : p.tipo === 'pais-capital' ? nomesCapitais(p.alvo).join(', ') : nomeP(p.alvo),
  imagem: p.tipo.includes('bandeira') ? BANDEIRAS[p.alvo.alpha2] : undefined,
})

// Escolha entre quatro opções: nome ou bandeira.
function PerguntaEscolha({ p, forma, onResposta, onProxima }: { p: Pergunta & { opcoes?: Pais[] }; forma?: Item; onResposta: (acertou: boolean) => void; onProxima: () => void }) {
  const [escolhido, setEscolhido] = useState<string | null>(null)
  const certo = p.alvo.alpha2
  const respondeu = escolhido !== null
  const bandeiraPergunta = p.tipo === 'bandeira-pais'

  return (
    <div className="perg">
      <h2 ref={focar} tabIndex={-1}>{enunciado(p)}</h2>
      {bandeiraPergunta && <img className="perg-bandeira-grande" src={BANDEIRAS[p.alvo.alpha2]} alt="" />}
      {forma && <Contorno forma={forma} />}
      <div className={p.tipo === 'pais-bandeira' ? 'perg-opcoes perg-opcoes-bandeira' : 'perg-opcoes'}>
        {p.opcoes!.map((o) => {
          const classe = !respondeu ? '' : o.alpha2 === certo ? 'certa' : o.alpha2 === escolhido ? 'errada' : ''
          return (
            <button key={o.alpha2} type="button" className={classe} disabled={respondeu} onClick={() => {
              setEscolhido(o.alpha2)
              tocar(o.alpha2 === certo ? 'acerto' : 'erro')
              onResposta(o.alpha2 === certo)
            }}>
              {p.tipo === 'pais-bandeira' && <img className="perg-bandeira-opcao" src={BANDEIRAS[o.alpha2]} alt={respondeu ? '' : TEXTOS.bandeiraDe} />}
              {classe === 'certa' ? '✓ ' : classe === 'errada' ? '✗ ' : ''}
              {/* Depois da resposta, cada bandeira ganha o nome: quem errou vê de quem era a que escolheu. */}
              {p.tipo === 'pais-bandeira' ? respondeu && nomeP(o) : p.tipo === 'pais-capital' ? nomesCapitais(o).join(', ') : nomeP(o)}
            </button>
          )
        })}
      </div>
      {respondeu && (
        <>
          <p className={`perg-msg ${escolhido === certo ? 'certo' : 'errado'}`}>{escolhido === certo ? `✓ ${TEXTOS.certo}` : `✗ ${TEXTOS.errado} ${p.tipo === 'pais-bandeira' ? '' : TEXTOS.resposta(p.tipo === 'pais-capital' ? nomesCapitais(p.alvo).join(', ') : nomeP(p.alvo))}`}</p>
          <button ref={focar} type="button" className="botao-principal proxima" onClick={onProxima}>
            {TEXTOS.proxima}
          </button>
          <NotasDisputa paises={[certo]} />
        </>
      )}
    </div>
  )
}

// Digitar: capital → país (um nome) ou país → capital (cada capital precisa ser digitada).
function PerguntaDigitar({ p, forma, onResposta, onProxima }: { p: Pergunta; forma?: Item; onResposta: (acertou: boolean) => void; onProxima: () => void }) {
  const alvo = p.alvo
  const itens = p.tipo !== 'pais-capital' ? [{ id: alvo.alpha2, nome: nomeP(alvo) }] : nomesCapitais(alvo).map((c) => ({ id: c, nome: c }))
  const bandeira = p.tipo === 'bandeira-pais' ? aliasesBandeira(alvo.alpha2, PAISES, aliasesDe(IDIOMA)) : undefined
  const [estado, setEstado] = useState<EstadoDigitar>(() => iniciarDigitar(itens, p.tipo === 'pais-capital' ? outrosNomesCapitais(alvo) : (bandeira?.aliases ?? aliasesDe(IDIOMA))))
  const [texto, setTexto] = useState('')
  const [mensagem, setMensagem] = useState('')
  // Só vale ponto quem acerta sem errar antes.
  const [errou, setErrou] = useState(false)
  const acabou = concluido(estado) || estado.desistiu

  function enviar(e: FormEvent) {
    e.preventDefault()
    const r = tentar(estado, texto)
    setEstado(r.estado)
    if (r.resultado === 'acerto' || r.resultado === 'erro') tocar(r.resultado)
    if (r.resultado === 'erro') setErrou(true)
    if (r.resultado === 'acerto' && concluido(r.estado)) onResposta(!errou)
    if (r.resultado === 'acerto') setTexto('')
    else setMensagem(r.resultado === 'erro' ? TEXTOS.msgErro : r.resultado === 'repetido' ? TEXTOS.msgRepetido : '')
  }

  const pergunta = enunciado(p)
  const resposta = p.tipo !== 'pais-capital' ? [nomeP(alvo), bandeira?.igual].filter(Boolean).join(' · ') : nomesCapitais(alvo).join(', ')

  return (
    <div className="perg">
      <h2>{pergunta}</h2>
      {p.tipo === 'bandeira-pais' && <img className="perg-bandeira-grande" src={BANDEIRAS[alvo.alpha2]} alt="" />}
      {forma && <Contorno forma={forma} />}
      {!acabou && (
        <form className="digitar-form" onSubmit={enviar}>
          <input {...CAMPO_DE_NOME} value={texto} onChange={(e) => setTexto(e.target.value)} placeholder={TEXTOS.dicaCampo} autoFocus aria-label={TEXTOS.campoNome} />
          <button type="submit">{TEXTOS.enviar}</button>
          <button type="button" onClick={() => {
            setEstado(desistir(estado))
            tocar('erro')
            onResposta(false)
          }}>
            {TEXTOS.desistir}
          </button>
        </form>
      )}
      {!acabou && mensagem && <p className="perg-msg" role="alert">{mensagem}</p>}
      {acabou && (
        <>
          <p className={`perg-msg ${concluido(estado) ? 'certo' : 'errado'}`}>{concluido(estado) ? `✓ ${errou ? TEXTOS.certoSemPonto : TEXTOS.certo}${bandeira?.igual ? ` ${TEXTOS.resposta(resposta)}` : ''}` : `✗ ${TEXTOS.errado} ${TEXTOS.resposta(resposta)}`}</p>
          <button ref={focar} type="button" className="botao-principal proxima" onClick={onProxima}>
            {TEXTOS.proxima}
          </button>
          <NotasDisputa paises={[alvo.alpha2]} />
        </>
      )}
    </div>
  )
}

interface PerguntasProps {
  // Id do quiz, para o coração.
  favorito?: string
  // Sem onVoltar, não há seta: a tela de fora já tem a dela (desafio do estudo).
  onVoltar?: () => void
  // Rodada pronta (desafio do estudo ou revisão do dia): pula o menu e só oferece outra se houver novaRodada.
  rodadaFixa?: Pergunta[]
  novaRodada?: () => Pergunta[]
  // treino: só os erros da rodada anterior.
  aoFim?: (acertos: number, total: number, tempoMs: number, treino: boolean) => void
  aoResposta?: (acertos: number, respondidas: number, total: number) => void
  // Retoma uma rodada pela metade.
  inicio?: { i: number; acertos: number }
  // Treino separado: só bandeiras ou só capitais, com título próprio.
  tipos?: TipoSessao[]
  titulo?: string
  // Só estes países (um grupo de região); as opções de resposta também saem deles.
  alvos?: Pais[]
  // Vindo da pesquisa: começa direto, com o tipo, os países e o jeito de responder escolhidos.
  direto?: { tipo: TipoPergunta; alvos: Pais[]; resposta: 'clicar' | 'digitar'; formas?: Map<string, Item> }
}

export function Perguntas({ onVoltar, rodadaFixa, novaRodada, aoFim, aoResposta, inicio, favorito, tipos, titulo, alvos, direto }: PerguntasProps) {
  const novaDireta = (): Fase => ({ t: 'jogo', tipo: direto!.tipo, rodada: rodadaDe(direto!.alvos, PAISES, direto!.tipo, RODADA), i: 0, acertos: 0, erros: [] })
  const [fase, setFase] = useState<Fase>(() => (direto ? novaDireta() : rodadaFixa ? { t: 'jogo', tipo: 'misto', rodada: rodadaFixa, i: inicio?.i ?? 0, acertos: inicio?.acertos ?? 0, erros: [] } : { t: 'menu' }))

  // Dentro do estudo, sem seta própria, a tela de fora já tem a dela.
  // Quem guarda cada resposta (Desafio diário) não perde nada ao sair.
  const pausa = usePausaSemRelogio(fase.t === 'jogo' && !!onVoltar, fase.t === 'jogo' && !aoResposta && (fase.i > 0 || fase.acertos + fase.erros.length > 0))
  const tempo = useTempoDeJogo(pausa.pausado)
  const [treino, setTreino] = useState(false)
  const iniciar = (tipo: TipoSessao) => { tempo.zerar(); setTreino(false); setFase(direto ? novaDireta() : { t: 'jogo', tipo, rodada: novaRodada?.() ?? montarRodada(alvos ?? PAISES, tipo, RODADA), i: 0, acertos: 0, erros: [] }) }

  useVoltaNivel(!rodadaFixa && !direto && fase.t !== 'menu', () => setFase({ t: 'menu' }))
  const sair = () => (rodadaFixa || direto ? onVoltar?.() : setFase({ t: 'menu' }))

  if (fase.t === 'menu') {
    return (
      <section className="perg">
        <CabecalhoTela favorito={favorito} titulo={titulo ?? TEXTOS.perguntasTitulo} icone={<IconeInicio nome={tipos?.every((t) => t.includes('capital')) ? 'predio' : 'bandeira'} />} onVoltar={onVoltar} />
        {alvos && <ListaItens nomes={alvos.map(nomeP)} />}
        <div className="lista-botoes">
          {(tipos ?? MENU).map((t) => (
            <button key={t} type="button" onClick={() => iniciar(t)}>
              {TEXTOS.tiposPergunta[t]}
            </button>
          ))}
        </div>
      </section>
    )
  }

  if (fase.t === 'fim') {
    return (
      <section className="perg">
        {onVoltar && <VoltarTopo onClick={sair} />}
        <h2 ref={focar} tabIndex={-1}>{TEXTOS.fimDeJogo}</h2>
        <Reacao parte={fase.acertos / fase.rodada.length} />
        <p className="placar-final">{TEXTOS.resultadoPerguntas(fase.acertos, fase.rodada.length)}</p>
        <div className="lista-botoes">
          {errosDe(fase).length > 0 && (
            <button type="button" onClick={() => { tempo.zerar(); setTreino(true); setFase({ t: 'jogo', tipo: fase.tipo, rodada: repetir(fase.erros), i: 0, acertos: 0, erros: [] }) }}>
              {TEXTOS.treinarErros}
            </button>
          )}
          {(!rodadaFixa || novaRodada) && (
            <button type="button" onClick={() => iniciar(fase.tipo)}>
              {TEXTOS.jogarDeNovoPerguntas}
            </button>
          )}
        </div>
        <Erros erros={errosDe(fase)} />
      </section>
    )
  }

  const p = fase.rodada[fase.i]
  // Grava no momento da resposta; "Próxima" só avança.
  const responder = (acertou: boolean) => {
    registrarResposta(idRevisao(p), acertou)
    const acertos = fase.acertos + (acertou ? 1 : 0)
    setFase({ ...fase, acertos, erros: acertou ? fase.erros : [...fase.erros, p] })
    aoResposta?.(acertos, fase.i + 1, fase.rodada.length)
  }
  const proxima = () => {
    if (fase.i + 1 < fase.rodada.length) {
      setFase({ ...fase, i: fase.i + 1 })
    } else {
      setFase({ t: 'fim', tipo: fase.tipo, rodada: fase.rodada, acertos: fase.acertos, erros: fase.erros })
      aoFim?.(fase.acertos, fase.rodada.length, tempo.ler(), treino)
    }
  }

  return (
    <section className="perg">
      <div className="perg-barra">
        {onVoltar && <MenuPausa classe="voltar-topo" pausa={pausa} onSair={sair} />}
        <span>
          {fase.i + 1}/{fase.rodada.length}
        </span>
        <span>
          {TEXTOS.acertos}: {fase.acertos}
        </span>
      </div>
      {(direto ? direto.resposta === 'clicar' : p.tipo === 'bandeira-pais' || p.tipo === 'pais-bandeira') ? (
        <PerguntaEscolha key={fase.i} p={p} forma={direto?.formas?.get(p.alvo.alpha2)} onResposta={responder} onProxima={proxima} />
      ) : (
        <PerguntaDigitar key={fase.i} p={p} forma={direto?.formas?.get(p.alvo.alpha2)} onResposta={responder} onProxima={proxima} />
      )}
    </section>
  )
}
