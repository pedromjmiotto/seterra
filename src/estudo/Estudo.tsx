import { Reacao } from '../components/Reacao'
import { focar } from '../components/focar'
import { Erros, type Erro } from '../perguntas/Erros'
import ILHAS from '../data/ilhasOceania.json'
import { CabecalhoTela } from '../components/Cabecalho'
import { VoltarTopo } from '../components/VoltarTopo'
import { MenuPausa } from '../components/MenuPausa'
import { usePausaSemRelogio } from '../components/usePausa'
import { useEffect, useMemo, useState, type FormEvent, type ReactNode } from 'react'
import { BANDEIRAS, PAISES, type Pais } from '../data/paises'
import { nomeEstado, type Item } from '../data/geo'
import { nomeDoPais, nomesCapitais } from '../data/nomesPaises'
import { nomeRegiao } from '../data/nomesRegioes'
import CARTOES_JSON from '../data/cartoesPaises.json'
import { nomeEstadoAmerica, paisDoEstado } from '../data/nomesEstadosAmerica'

const CARTOES = CARTOES_JSON as Record<string, { en: string; nativo: string; moedas: { codigo: string; simbolo: string }[] }>
import { CONTINENTES_ESTUDO, SUBREGIOES_ESTUDO, type ItemEstudo, type SubEstudo } from '../data/study'
import './Estudo.css'
import FICHAS_JSON from '../data/fichasPaises.json'
import NOMES_LINGUAS_JSON from '../data/nomesLinguas.json'
import NOMES_MOEDAS_JSON from '../data/nomesMoedas.json'
import DISPUTAS from '../data/disputas.json'
import NOMES_SIMBOLOS from '../data/nomesSimbolos.json'
import SIMBOLOS_JSON from '../data/simbolosPaises.json'
import { focarEVoltar } from '../components/focar'
import { useEsc } from '../components/useEsc'
import { IconeContinente } from '../components/IconeContinente'
import { IconeInicio, type NomeIcone } from '../components/IconesInicio'
import { APELIDOS_EUA } from '../data/siglasEua'
import { useVoltaAndroid, useVoltaNivel } from '../components/voltaAndroid'
import { AosPoucos } from '../components/AosPoucos'
import { adiantarMapas, GeoMap, type EstadoRegiao } from '../components/GeoMap'
import { faixaDaRegiao } from '../components/mapaGeometria'
import { lerRegistros, registrarResposta, statusItem, vencidos, type Status } from '../game/leitner'
import { montarRodada, opcoesEscolha, type Pergunta } from '../game/perguntas'
import { estadosDaCidade, separarVencidos, fipsECidade } from '../game/revisao'
import { aliasesSemTipo } from '../game/dominio'
import { tocar } from '../game/som'
import { CAMPO_DE_NOME, desistir, concluido, iniciarDigitar, tentar, type EstadoDigitar } from '../game/typeMode'
import { Perguntas } from '../perguntas/Perguntas'
import { IDIOMA, LOCALE_NUMEROS, TEXTOS, textoDe } from '../textos'
import { campoDisputa, NotasDisputa } from '../components/NotasDisputa'

type Etapa = 'identidades' | 'pistas' | 'curiosidades' | 'desafio'
const ETAPAS: Etapa[] = ['identidades', 'pistas', 'curiosidades', 'desafio']
const rotuloEtapa = (e: Etapa): string => ({ identidades: TEXTOS.etapaIdentidades, pistas: TEXTOS.etapaPistas, curiosidades: TEXTOS.etapaCuriosidades, desafio: TEXTOS.etapaDesafio })[e]
const COR_STATUS: Record<Status, string> = { novo: 'var(--dominio-nenhum)', aprendendo: 'var(--dominio-parcial)', dominado: 'var(--dominio-completo)' }

type Tela = { t: 'lista' } | { t: 'continente'; nome: string } | { t: 'sub'; nome: string; etapa: Etapa } | { t: 'revisao' }

// Cartão do modo estudo: ícone à esquerda, nome, contagens e a barra do que já foi visto (verde: dominado; amarelo: aprendendo).
function CartaoEstudo({ icone, nome, c, onClick }: { icone: ReactNode; nome: string; c: ReturnType<typeof somar>; onClick: () => void }) {
  const total = c.novo + c.aprendendo + c.dominado
  return (
    <button type="button" className="estudo-card" onClick={onClick}>
      {icone}
      <span className="estudo-nome">
        {nome}
        <small>
          {/* O número não se separa da palavra na quebra de linha. */}
          {c.aprendendo}{'\u00a0'}{TEXTOS.aprendendo} · {c.dominado}{'\u00a0'}{TEXTOS.dominado}
        </small>
        <span className="estudo-barra" aria-hidden="true">
          <i style={{ width: `${(100 * c.dominado) / total}%`, background: COR_STATUS.dominado }} />
          <i style={{ width: `${(100 * c.aprendendo) / total}%`, background: COR_STATUS.aprendendo }} />
        </span>
      </span>
    </button>
  )
}

// Cartão da revisão: ícone, nome e quantos itens esperam.
function CartaoRevisao({ icone, nome, n, onClick }: { icone: NomeIcone; nome: string; n: number; onClick: () => void }) {
  return (
    <button type="button" className="estudo-card" onClick={onClick}>
      <IconeInicio nome={icone} />
      <span className="estudo-nome">
        {nome}
        <small>{n ? TEXTOS.itensVencidos(n) : TEXTOS.nenhumVencido}</small>
      </span>
    </button>
  )
}

// A revisão vai de 10 em 10, começando pelo que espera há mais tempo: uma fila de 80 perguntas ninguém termina.
const POR_VEZ = 10

// Soma das contagens de vários grupos (usado no cartão de continente).
function somar(grupos: SubEstudo[], regs: ReturnType<typeof lerRegistros>) {
  const t = { novo: 0, aprendendo: 0, dominado: 0 }
  for (const g of grupos) {
    const c = contagem(g, regs)
    t.novo += c.novo
    t.aprendendo += c.aprendendo
    t.dominado += c.dominado
  }
  return t
}

interface EstudoProps {
  paises: Item[]
  onVoltar: () => void
}

// Status de cada país no mapa de domínio: país e capital contam juntos (pior dos dois).
function statusPais(alpha2: string, regs: ReturnType<typeof lerRegistros>): Status {
  const s = [statusItem(regs[`pais:${alpha2}`]), statusItem(regs[`capital:${alpha2}`])]
  if (s.includes('novo')) return 'novo'
  return s.includes('aprendendo') ? 'aprendendo' : 'dominado'
}

function contagem(sub: SubEstudo, regs: ReturnType<typeof lerRegistros>) {
  const c = { novo: 0, aprendendo: 0, dominado: 0 }
  for (const p of sub.paises) c[statusPais(p.alpha2, regs)]++
  return c
}

function mapaDaSub(sub: SubEstudo, paises: Item[]) {
  const ids = new Set(sub.paises.map((p) => p.alpha2))
  // Nome do país em português no mapa (o do arquivo de geometria vem em inglês).
  const features = paises.filter((f) => ids.has(f.id)).map((f) => ({ ...f, properties: { ...f.properties, name: nomeDoPais(f.id, PAISES.find((p) => p.alpha2 === f.id)?.nome ?? f.properties.name) } }))
  // Todos os outros países em verde escuro, como nos quizzes de continente: escolhidos pelo centro, faltavam a Rússia e a China em volta da Ásia Central.
  return { features, contexto: paises.filter((f) => !ids.has(f.id)), faixaLat: faixaDaRegiao(features), enquadramento: 'continente' as const }
}

function Mapa({ sub, paises, regs, selecionado, onSelecionar }: { sub: SubEstudo; paises: Item[]; regs: ReturnType<typeof lerRegistros>; selecionado: string | null; onSelecionar: (id: string) => void }) {
  // Posição só quando a pessoa pede: o navegador pergunta a permissão na hora.
  const [posicao, setPosicao] = useState<[number, number]>()
  const [semPosicao, setSemPosicao] = useState(false)
  const pedirPosicao = () => navigator.geolocation.getCurrentPosition((p) => setPosicao([p.coords.longitude, p.coords.latitude]), () => setSemPosicao(true))
  const ids = useMemo(() => new Set(sub.paises.map((p) => p.alpha2)), [sub])
  const mapa = useMemo(() => mapaDaSub(sub, paises), [sub, paises])
  // Austrália e Nova Zelândia só aparecem juntas nas regiões da Oceania.
  const oceania = ids.has('AU') || ids.has('FJ') || ids.has('PG')
  const cores: Record<string, string> = {}
  const estados: Record<string, EstadoRegiao> = {}
  for (const id of ids) {
    cores[id] = COR_STATUS[statusPais(id, regs)]!
  }
  return (
    <>
      <div className="estudo-mapa">
      <GeoMap
        telaCheia
        {...mapa}
        cores={cores}
        estados={estados}
        mostrarNome={selecionado ?? undefined}
        onClique={onSelecionar}
        coordenadas
        posicao={posicao}
        nomes={oceania ? ILHAS.map((i) => ({ lon: i.lon, lat: i.lat, nome: textoDe(i) })) : undefined}
      />
      </div>
      <button type="button" onClick={pedirPosicao} disabled={!navigator.geolocation}>{TEXTOS.minhaPosicao}</button>
      {semPosicao && <p className="legenda-mapa">{TEXTOS.posicaoIndisponivel}</p>}
      <ul className="legenda-mapa legenda-status">
        {(Object.keys(COR_STATUS) as Status[]).map((s) => (
          <li key={s}>
            <i style={{ background: COR_STATUS[s] }} />
            {TEXTOS[s]}
          </li>
        ))}
      </ul>
    </>
  )
}

// Nomes do país no cartão: no idioma atual, em inglês (sempre), no idioma do próprio país e a moeda.
function CartaoNomes({ pais }: { pais: Pais }) {
  const dado = CARTOES[pais.alpha2]
  if (!dado) return null
  const atual = nomeDoPais(pais.alpha2, pais.nome)
  const nomesMostrados = new Set([atual])
  const linhas = [dado.en, dado.nativo].filter((n) => { if (nomesMostrados.has(n)) return false; nomesMostrados.add(n); return true })
  // Os dólares de Kiribati e de Tuvalu são moedas do dólar australiano, já citado, e não têm nome na fonte: só a sigla aparecia.
  const moeda = dado.moedas.flatMap((m) => {
    const nome = textoDe(NOMES_MOEDAS[m.codigo] ?? {})
    return nome ? `${nome} (${m.simbolo || m.codigo})` : []
  }).join(', ')
  return (
    <span className="estudo-cartao-nomes">
      {linhas.map((n) => <small key={n}>{n}</small>)}
      {moeda && <small>{TEXTOS.moeda}: {moeda}</small>}
    </span>
  )
}

interface DadosFicha {
  area: number | null
  populacao: number | null
  idiomas: string[][]
  vizinhos: string[]
  pontoMaisAlto?: { alt: number; pt: string; en: string; es: string }
}
// Em arquivo porque o navegador não traz os nomes dos idiomas menos comuns.
const NOMES_LINGUAS = NOMES_LINGUAS_JSON as Record<string, object>
const NOMES_MOEDAS = NOMES_MOEDAS_JSON as Record<string, object>
const FICHAS = FICHAS_JSON as unknown as Record<string, DadosFicha>

type Nomes = Record<'pt' | 'en' | 'es', string>
const SIMBOLOS = SIMBOLOS_JSON as unknown as Record<string, { animal?: Nomes; pratos?: Nomes[] }>
const nomeSimbolo = (x: Nomes) => textoDe({ ...x, ...(NOMES_SIMBOLOS as Record<string, object>)[x.pt] })

const nomeDe = (alpha2: string) => nomeDoPais(alpha2, PAISES.find((p) => p.alpha2 === alpha2)?.nome ?? alpha2)

// Curiosidade escrita para o país; sem ela, o ponto mais alto (quando há na fonte).
function curiosidadeDe(e: ItemEstudo): string {
  const pico = FICHAS[e.alpha2]?.pontoMaisAlto
  return e.curiosidade || (pico ? TEXTOS.pontoMaisAlto(textoDe(pico), pico.alt.toLocaleString(LOCALE_NUMEROS)) : '')
}

// População, área, idiomas e vizinhos.
function Numeros({ alpha2 }: { alpha2: string }) {
  const f = FICHAS[alpha2]
  if (!f) return null
  const linhas: [string, string][] = [
    [TEXTOS.populacao, f.populacao?.toLocaleString(LOCALE_NUMEROS) ?? ''],
    [TEXTOS.area, f.area ? `${f.area.toLocaleString(LOCALE_NUMEROS)} km²` : ''],
    [TEXTOS.idiomas, f.idiomas.map(([codigo, ingles]) => textoDe(NOMES_LINGUAS[codigo] ?? {}) || ingles).join(', ')],
    [TEXTOS.vizinhos, f.vizinhos.map(nomeDe).join(', ')],
    [TEXTOS.animalSimbolo, (SIMBOLOS[alpha2]?.animal ? nomeSimbolo(SIMBOLOS[alpha2].animal) : '')],
    [TEXTOS.pratoTipico, SIMBOLOS[alpha2]?.pratos?.map(nomeSimbolo).join(', ') ?? ''],
  ]
  return (
    <dl className="ficha-numeros">
      {linhas
        .filter(([, v]) => v)
        .map(([r, v]) => (
          <div key={r}>
            <dt>{r}</dt>
            <dd>{v}</dd>
          </div>
        ))}
    </dl>
  )
}

// Ficha do país: bandeira (toque para ampliar), nome, capital, pista, mnemônico e curiosidade.
function Ficha({ pais, item, onFechar }: { pais: Pais; item: ItemEstudo; onFechar: () => void }) {
  const [ampliada, setAmpliada] = useState(false)
  useEsc(true, onFechar)
  const pistas = [item.pistaVisual, item.mnemonico].filter(Boolean)
  return (
    <div className="ficha-fundo" onClick={onFechar} role="presentation">
      <div className="ficha-caixa" role="dialog" aria-modal="true" aria-label={nomeDoPais(pais.alpha2, pais.nome)} onClick={(ev) => ev.stopPropagation()}>
        <button type="button" ref={focarEVoltar} className="ficha-fechar" onClick={onFechar} aria-label={TEXTOS.voltar}>
          ×
        </button>
        <button type="button" className="ficha-bandeira" onClick={() => setAmpliada(!ampliada)} aria-pressed={ampliada} aria-label={nomeDoPais(pais.alpha2, pais.nome)}>
          <img className={ampliada ? 'ampliada' : ''} src={BANDEIRAS[pais.alpha2]} alt="" />
        </button>
        <h3>{nomeDoPais(pais.alpha2, pais.nome)}</h3>
        <p>{nomesCapitais(pais).join(', ') || TEXTOS.semCapital}</p>
        {DISPUTAS.filter((d) => d.paises.includes(pais.alpha2)).map((d) => (
          <p key={d.nome} className="ficha-disputa">
            <strong>{campoDisputa(d, 'nome')}.</strong> {campoDisputa(d, 'nota')}
          </p>
        ))}
        <Numeros alpha2={pais.alpha2} />
        {pistas.length > 0 && (
          <>
            <h4>{TEXTOS.etapaPistas}</h4>
            {pistas.map((t, i) => (
              <p key={i}>{t}</p>
            ))}
          </>
        )}
        {curiosidadeDe(item) && (
          <>
            <h4>{TEXTOS.etapaCuriosidades}</h4>
            <p>{curiosidadeDe(item)}</p>
          </>
        )}
      </div>
    </div>
  )
}

// A mesma ficha, aberta de fora do Modo estudo (país do dia).
export function FichaDoPais({ alpha2, onFechar }: { alpha2: string; onFechar: () => void }) {
  const item = SUBREGIOES_ESTUDO.flatMap((s) => s.paises).find((e) => e.alpha2 === alpha2)
  return item ? <Ficha pais={PAISES.find((p) => p.alpha2 === alpha2)!} item={item} onFechar={onFechar} /> : null
}

function Identidades({ sub, paises, regs }: { sub: SubEstudo; paises: Item[]; regs: ReturnType<typeof lerRegistros> }) {
  const [selecionado, setSelecionado] = useState<string | null>(null)
  const [ficha, setFicha] = useState<string | null>(null)
  const lista = sub.paises.map((e) => PAISES.find((p) => p.alpha2 === e.alpha2)!).filter(Boolean)
  const fichaAtual = ficha ? (sub.paises.find((e) => e.alpha2 === ficha) ?? null) : null
  const paisFicha = ficha ? PAISES.find((p) => p.alpha2 === ficha) : undefined
  return (
    <>
      <Mapa sub={sub} paises={paises} regs={regs} selecionado={selecionado} onSelecionar={setSelecionado} />
      <ul className="estudo-grade">
        <AosPoucos porVez={4} espera={3}>
        {lista.map((p) => (
          <li key={p.alpha2}>
            <button type="button" className="estudo-cartao-pais" onClick={() => setFicha(p.alpha2)}>
              <img loading="lazy" src={BANDEIRAS[p.alpha2]} alt="" />
              <strong>{nomeDoPais(p.alpha2, p.nome)}</strong>
              <small>{nomesCapitais(p).join(', ') || TEXTOS.semCapital}</small>
              <CartaoNomes pais={p} />
            </button>
          </li>
        ))}
        </AosPoucos>
      </ul>
      {fichaAtual && paisFicha && <Ficha pais={paisFicha} item={fichaAtual} onFechar={() => setFicha(null)} />}
    </>
  )
}

// Abas sem nada para mostrar ficam escondidas.
function temConteudo(sub: SubEstudo, etapa: Etapa): boolean {
  if (etapa === 'pistas') return sub.paises.some((p) => p.pistaVisual || p.mnemonico)
  if (etapa === 'curiosidades') return sub.paises.some((p) => curiosidadeDe(p))
  return true
}

function Conteudo({ sub, campo }: { sub: SubEstudo; campo: 'pistaVisual' | 'mnemonico' | 'curiosidade' }) {
  return (
    <ul className="estudo-lista">
      {sub.paises.map((e) => {
        const pais = PAISES.find((p) => p.alpha2 === e.alpha2)
        const nome = pais ? nomeDoPais(pais.alpha2, pais.nome) : e.alpha2
        return (
          <li key={e.alpha2}>
            <strong>{nome}</strong>: {(campo === 'curiosidade' ? curiosidadeDe(e) : e[campo]) || TEXTOS.conteudoVazio}
          </li>
        )
      })}
    </ul>
  )
}

// Pelo código do país: os nomes das regiões do estudo não são os mesmos de PAISES, e o desafio de metade delas saía vazio.
export const paisesDaSub = (sub: SubEstudo): Pais[] => PAISES.filter((p) => sub.paises.some((x) => x.alpha2 === p.alpha2))

// Desafio: três perguntas misturadas dos países da sub-região.
function Desafio({ sub }: { sub: SubEstudo }) {
  const nova = () => montarRodada(paisesDaSub(sub), 'misto', 3)
  const [rodada] = useState(nova)
  return <Perguntas rodadaFixa={rodada} novaRodada={nova} />
}

// Revisão de cidades: "Em qual estado fica X?", digitado. Uma por vez.
function RevisaoCidades({ ids: vencidas, onFim }: { ids: string[]; onFim: () => void }) {
  // A lista fica fixa: a cidade respondida deixa de estar vencida e mudaria a ordem no meio da revisão.
  const [ids, setIds] = useState(vencidas)
  const [i, setI] = useState(0)
  const [estado, setEstado] = useState<EstadoDigitar | null>(null)
  const [texto, setTexto] = useState('')
  const [mensagem, setMensagem] = useState('')
  const [errou, setErrou] = useState(false)
  const [erros, setErros] = useState<(Erro & { id: string })[]>([])
  // Cada resposta já fica guardada: sair no meio não perde nada.
  const pausa = usePausaSemRelogio(i < ids.length, false)

  if (i >= ids.length)
    return (
      <section className="perg">
        <VoltarTopo onClick={onFim} />
        <h2 ref={focar} tabIndex={-1}>{TEXTOS.fimDeJogo}</h2>
        <Reacao parte={(ids.length - erros.length) / ids.length} />
        <p className="placar-final">{TEXTOS.resultadoPerguntas(ids.length - erros.length, ids.length)}</p>
        {erros.length > 0 && (
          <button type="button" onClick={() => {
            setIds(erros.map((x) => x.id))
            setErros([])
            setI(0)
          }}>
            {TEXTOS.treinarErros}
          </button>
        )}
        <Erros erros={erros} />
      </section>
    )

  const atual = ids[i]
  const { fips, nome } = fipsECidade(atual)
  // Cidade dos EUA: id FIPS; da América: código do estado na Natural Earth.
  const estadoNome = nomeEstado(fips, IDIOMA) || nomeEstadoAmerica(fips, IDIOMA)
  const pais = /^\d\d$/.test(fips) ? 'US' : paisDoEstado(fips)
  const donos = estadosDaCidade(pais, fips, nome).map((id) => ({ id, nome: nomeEstado(id, IDIOMA) || nomeEstadoAmerica(id, IDIOMA), ingles: nomeEstado(id, 'en') || nomeEstadoAmerica(id, 'en') }))
  // Qualquer um dos donos é resposta certa: todos os nomes apontam para o estado da pergunta.
  const aceitos = [...donos.map((d) => [d.nome, d.id]), ...Object.entries({ ...aliasesSemTipo(donos), ...APELIDOS_EUA })].filter(([, id]) => donos.some((d) => d.id === id)).map(([n]) => [n, fips])
  const e = estado ?? iniciarDigitar([{ id: fips, nome: estadoNome }], Object.fromEntries(aceitos))
  const acabou = concluido(e) || e.desistiu
  const resposta = donos.map((d) => d.nome).join(' · ')

  function proxima() {
    setEstado(null)
    setTexto('')
    setMensagem('')
    setErrou(false)
    if (errou || e.desistiu) setErros([...erros, { id: atual, pergunta: TEXTOS.emQualEstadoFica(nome), resposta }])
    setI(i + 1)
  }

  function enviar(ev: FormEvent) {
    ev.preventDefault()
    const r = tentar(e, texto)
    setEstado(r.estado)
    if (r.resultado === 'acerto') setTexto('')
    else setMensagem(r.resultado === 'erro' ? TEXTOS.msgErro : '')
    if (r.resultado === 'acerto' || r.resultado === 'erro') tocar(r.resultado)
    // O erro é guardado na hora: quem sai antes de acertar não perde o registro.
    if (r.resultado === 'erro' && !errou) registrarResposta(atual, false)
    if (r.resultado === 'erro') setErrou(true)
    if (r.resultado === 'acerto' && !errou) registrarResposta(atual, true)
  }

  return (
    <section className="perg">
      <div className="perg-barra">
        <MenuPausa classe="voltar-topo" pausa={pausa} onSair={onFim} />
        <span>{i + 1}/{ids.length}</span>
        <span>{TEXTOS.acertos}: {i - erros.length + (concluido(e) && !errou ? 1 : 0)}</span>
      </div>
      {pais && <p>{nomeDoPais(pais, PAISES.find((p) => p.alpha2 === pais)?.nome ?? '')}</p>}
      <h2>{TEXTOS.emQualEstadoFica(nome)}</h2>
      {!acabou && (
        <form className="digitar-form" onSubmit={enviar}>
          <input {...CAMPO_DE_NOME} value={texto} onChange={(ev) => setTexto(ev.target.value)} placeholder={TEXTOS.dicaCampo} autoFocus aria-label={TEXTOS.campoNome} />
          <button type="submit">{TEXTOS.enviar}</button>
          <button type="button" onClick={() => {
            setEstado(desistir(e))
            tocar('erro')
            registrarResposta(atual, false)
          }}>
            {TEXTOS.desistir}
          </button>
        </form>
      )}
      {!acabou && mensagem && <p className="perg-msg" role="alert">{mensagem}</p>}
      {acabou && (
        <>
          <p className={`perg-msg ${concluido(e) ? 'certo' : 'errado'}`}>{concluido(e) ? `✓ ${errou ? TEXTOS.certoSemPonto : TEXTOS.certo}` : `× ${TEXTOS.errado} ${TEXTOS.resposta(resposta)}`}</p>
          <button ref={focar} type="button" className="botao-principal proxima" onClick={proxima}>
            {TEXTOS.proxima}
          </button>
          {pais && <NotasDisputa paises={[pais]} />}
        </>
      )}
    </section>
  )
}

export function Estudo({ paises, onVoltar }: EstudoProps) {
  const [tela, setTela] = useState<Tela>({ t: 'lista' })
  useVoltaAndroid(tela, setTela)
  const [rodadaRevisao, setRodadaRevisao] = useState<Pergunta[] | null>(null)
  const [revisandoCidades, setRevisandoCidades] = useState(false)
  useVoltaNivel(revisandoCidades || rodadaRevisao !== null, () => { setRevisandoCidades(false); setRodadaRevisao(null) })
  // Relê os registros a cada renderização (muda ao responder). A hora fica fixa na montagem: revisões vencem em dias, não em segundos.
  const [agora] = useState(() => Date.now())
  const regs = lerRegistros()
  const vencidosAgora = separarVencidos(vencidos(regs, agora))
  const capitais = vencidosAgora.paisesECapitais.filter((id) => id.startsWith('capital:'))
  const bandeiras = vencidosAgora.paisesECapitais.filter((id) => !id.startsWith('capital:'))
  const total = vencidosAgora.paisesECapitais.length + vencidosAgora.cidades.length

  // Na lista de regiões, os mapas delas já vão sendo calculados nas folgas, um de cada vez.
  const continente = tela.t === 'continente' ? tela.nome : undefined
  useEffect(() => {
    const subs = CONTINENTES_ESTUDO.find((c) => c.nome === continente)?.subregioes ?? []
    return adiantarMapas(subs.map((s) => () => mapaDaSub(s, paises)))
  }, [continente, paises])

  if (tela.t === 'revisao') {
    if (rodadaRevisao) {
      return <Perguntas onVoltar={() => setRodadaRevisao(null)} rodadaFixa={rodadaRevisao} />
    }
    if (revisandoCidades) {
      return <RevisaoCidades ids={vencidosAgora.cidades.slice(0, POR_VEZ)} onFim={() => setRevisandoCidades(false)} />
    }
    const revisar = (ids: string[]) => () => setRodadaRevisao(rodadaDe(ids.slice(0, POR_VEZ)))
    return (
      <section className="estudo">
        <CabecalhoTela titulo={TEXTOS.revisaoDoDia} icone={<IconeInicio nome="revisao" />} onVoltar={() => setTela({ t: 'lista' })} />
        {total === 0 && <p className="estudo-vazio"><strong>{TEXTOS.nenhumVencido}</strong></p>}
        <div className="lista-botoes grade-inicio">
          {bandeiras.length > 0 && <CartaoRevisao icone="bandeira" nome={TEXTOS.treinoBandeiras} n={bandeiras.length} onClick={revisar(bandeiras)} />}
          {capitais.length > 0 && <CartaoRevisao icone="predio" nome={TEXTOS.treinoCapitais} n={capitais.length} onClick={revisar(capitais)} />}
          {vencidosAgora.cidades.length > 0 && <CartaoRevisao icone="mapa" nome={TEXTOS.cidadesRotulo} n={vencidosAgora.cidades.length} onClick={() => setRevisandoCidades(true)} />}
        </div>
        <p className="estudo-vazio">{TEXTOS.comoFuncionaRevisao}</p>
      </section>
    )
  }

  if (tela.t === 'continente') {
    const cont = CONTINENTES_ESTUDO.find((c) => c.nome === tela.nome)!
    return (
      <section className="estudo">
        <CabecalhoTela titulo={nomeRegiao(cont.nome)} icone={<IconeContinente nome={cont.nome} />} onVoltar={() => setTela({ t: 'lista' })} />
        <div className="lista-botoes grade-inicio">
          {cont.subregioes.map((s) => (
            <CartaoEstudo
              key={s.subregiao}
              icone={<IconeContinente nome={cont.nome} sub={s.subregiao} />}
              nome={nomeRegiao(s.subregiao)}
              c={somar([s], regs)}
              onClick={() => setTela({ t: 'sub', nome: s.subregiao, etapa: 'identidades' })}
            />
          ))}
        </div>
      </section>
    )
  }

  if (tela.t === 'sub') {
    const sub = SUBREGIOES_ESTUDO.find((s) => s.subregiao === tela.nome)!
    return (
      <section className="estudo">
        <CabecalhoTela titulo={nomeRegiao(sub.subregiao)} icone={<IconeContinente nome={sub.continente} sub={sub.subregiao} />} onVoltar={() => setTela({ t: 'continente', nome: sub.continente })} />
        <div className="lista-botoes estudo-etapas">
          {ETAPAS.filter((e) => temConteudo(sub, e)).map((e) => (
            <button key={e} type="button" className={e === tela.etapa ? 'ativo' : ''} onClick={() => setTela({ ...tela, etapa: e })}>
              {rotuloEtapa(e)}
            </button>
          ))}
        </div>
        {tela.etapa === 'identidades' && <Identidades sub={sub} paises={paises} regs={regs} />}
        {tela.etapa === 'pistas' && (
          <>
            <Conteudo sub={sub} campo="pistaVisual" />
            <Conteudo sub={sub} campo="mnemonico" />
          </>
        )}
        {tela.etapa === 'curiosidades' && <Conteudo sub={sub} campo="curiosidade" />}
        {tela.etapa === 'desafio' && <Desafio key={sub.subregiao} sub={sub} />}
      </section>
    )
  }

  // Com algo esperando, a revisão vem primeiro; vazia, fica no fim.
  const revisao = <CartaoRevisao icone="revisao" nome={TEXTOS.revisaoDoDia} n={total} onClick={() => setTela({ t: 'revisao' })} />
  return (
    <section className="estudo">
      <CabecalhoTela titulo={TEXTOS.modoEstudoTitulo} icone={<IconeInicio nome="estudo" />} onVoltar={onVoltar} />
      <div className="lista-botoes grade-inicio">
        {total > 0 && revisao}
        {CONTINENTES_ESTUDO.map((cont) => (
          <CartaoEstudo
            key={cont.nome}
            icone={<IconeContinente nome={cont.nome} />}
            nome={nomeRegiao(cont.nome)}
            c={somar(cont.subregioes, regs)}
            onClick={() => setTela({ t: 'continente', nome: cont.nome })}
          />
        ))}
        {total === 0 && revisao}
      </div>
    </section>
  )
}

// Uma pergunta por país vencido (bandeira ou capital), com quatro opções nas bandeiras.
function rodadaDe(ids: string[]): Pergunta[] {
  return ids.map((id): Pergunta => {
    const alvo: Pais = PAISES.find((p) => p.alpha2 === id.split(':')[1])!
    if (id.startsWith('capital:')) return { tipo: 'pais-capital', alvo }
    const tipo = Math.random() < 0.5 ? 'bandeira-pais' : 'pais-bandeira'
    return { tipo, alvo, opcoes: opcoesEscolha(alvo, PAISES) }
  })
}
