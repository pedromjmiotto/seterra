import { temProgresso, zerarQuiz } from './game/zerar'
import { lazy, Suspense, useCallback, useEffect, useLayoutEffect, useState, Fragment, type ReactNode } from 'react'
import { IconeContinente } from './components/IconeContinente'
import { marcas } from './components/Marca'
import { MedidorFps } from './components/MedidorFps'
import { Medalha, nomeDoNivel, SubiuNivel } from './components/Nivel'
import { telaAdiada } from './components/telaAdiada'
import { useNumeros } from './components/useNumeros'
import { useVoltaAndroid } from './components/voltaAndroid'
import { AvisoBloqueio, useBloqueio } from './components/Bloqueado'
import { carregarContornos, carregarEstadosLonLat, carregarPaises, type Item } from './data/geo'
import { QUIZZES } from './data/quizzes'
import { CONTINENTES, FAIXA_LAT_EUROPA, QUIZ_MUNDO, QUIZZES_AMERICAS, QUIZZES_MUNDO } from './data/quizzesMundo'
// Ferramenta de desenvolvimento: não entra no app publicado.
const PaginaDev = import.meta.env.DEV ? lazy(() => import('./dev/PaginaDev')) : null
// Telas pesadas (dados de cidades e de estudo) carregam só quando abertas.
import { mapaDoDominio, REGIOES, type Regiao } from './dominio/mapaDoDominio'
import type { Tela as TelaDominio } from './dominio/DominioAmerica'
const DominioAmerica = telaAdiada(() => import('./dominio/DominioAmerica').then((m) => m.DominioAmerica))
const MaioresCidades = telaAdiada(() => import('./maiores/MaioresCidades').then((m) => m.MaioresCidades))
const Perguntas = telaAdiada(() => import('./perguntas/Perguntas').then((m) => m.Perguntas))
const Extras = telaAdiada(() => import('./extras/Extras').then((m) => m.Extras))
const BandeirasEstados = telaAdiada(() => import('./extras/Extras').then((m) => m.BandeirasEstados))
const Estudo = telaAdiada(() => import('./estudo/Estudo').then((m) => m.Estudo))
const Diario = telaAdiada(() => import('./diario/Diario').then((m) => m.Diario))
const Sobre = telaAdiada(() => import('./components/Sobre').then((m) => m.Sobre))
const Ajuda = telaAdiada(() => import('./ajuda/Ajuda').then((m) => m.Ajuda))
const Codigos = telaAdiada(() => import('./components/Codigos').then((m) => m.Codigos))
const PainelLado = telaAdiada(() => import('./components/PainelLado').then((m) => m.PainelLado))
const Estatisticas = telaAdiada(() => import('./estatisticas/Estatisticas').then((m) => m.Estatisticas))
import { Pesquisa, FILTROS_INICIAIS, type Filtros } from './pesquisa/Pesquisa'
import { buscar } from './pesquisa/buscar'
import { PAISES } from './data/paises'
import MUNDO from './data/world.json'
import { ClickGame } from './game/ClickGame'
import { TypeGame } from './game/TypeGame'
import { lerRecorde, registrarRecorde, type Modo } from './game/recordes'
import { lerUsuarios, registrarHistorico, trocarUsuario, type Usuarios } from './game/usuarios'
import { Historico, TelaUsuarios } from './usuarios/Usuarios'
import { BoasVindas } from './usuarios/BoasVindas'
import { registrarResposta } from './game/leitner'
import { chaveDia, diasFeitos, sequenciaAtual } from './game/diario'
import { exportarProgresso, importarProgresso } from './game/backup'
import { ESTADOS_EN, nomeEstado } from './data/geo'
import { APELIDOS_EUA } from './data/siglasEua'
import { nomeDoPais, nomesCapitais, outrosNomesCapitais } from './data/nomesPaises'
import { nomeRegiao } from './data/nomesRegioes'
import NOMES_AMERICA from './data/estadosAmericaPaises.json'
import CIDADES_GRANDES from './data/cidadesGrandes.json'
import { divisao } from './dominio/divisoes'
import { dominioRegiao, fracao, paisLiberado, porcento, temQuizEstados } from './game/dominio'
import { Chave } from './components/Chave'
import { Ajustes } from './components/usePausa'
import { TelaComPausa } from './components/TelaComPausa'
import { Abas } from './components/Abas'
import { ListaItens } from './components/ListaItens'
import { lerFavoritos } from './game/favoritos'
import { lerRecentes } from './game/recentes'
import { useLargo } from './components/useLargo'
import { CATALOGO, CATEGORIAS } from './game/catalogo'
import { paisDaCidade } from './game/dominio'
import { registrarRodada } from './game/rodada'
import { anotarTela, telaGuardada } from './game/guardada'
import { lerEstatisticas, registrarPartida } from './game/estatisticas'
import { degrauDe, pontosDeNivel } from './game/nivel'
import { CabecalhoTela } from './components/Cabecalho'
import { GruposRegiao, paisesDoGrupo } from './perguntas/GruposRegiao'
import { GloboDecorativo } from './components/GloboDecorativo'
import { IconeInicio } from './components/IconesInicio'
import { iconeQuiz } from './components/icones'
import { adiantarMapa, adiantarMapas, adiantarPaises, type Dificuldade, type Enquadramento } from './components/GeoMap'
import { TEXTOS } from './textos'
import { aplicarConfig, lerConfig, salvarConfig, type Config, type Tema } from './config'
import { aliasesDe } from './data/aliases'
import { IDIOMAS, NOMES_IDIOMAS, TEXTOS as T, type Idioma } from './i18n/idiomas'
import pacote from '../package.json'
import type { TipoPergunta, TipoSessao } from './game/perguntas'
import type { Tipo as TipoExtra } from './extras/Extras'


const TIPOS_BANDEIRA: TipoSessao[] = ['bandeira-pais', 'pais-bandeira']
const TIPOS_CAPITAL: TipoSessao[] = ['capital-pais', 'pais-capital']

// Países: quizzes de mapa. Estados: quiz de estados por país. Domínio: cidades, liberadas pelos estados.
// Aba de bandeiras: países (grupos de região) ou estados, províncias e regiões.
const seletorBandeiras = (ativo: 'paises' | 'estados', mudar: (t: Tela) => void) => (
  <div className="seletor-modo">
    <button type="button" aria-pressed={ativo === 'paises'} className={ativo === 'paises' ? 'ativo' : ''} onClick={() => mudar({ tipo: 'bandeiras' })}>
      {TEXTOS.modoPaises}
    </button>
    <button type="button" aria-pressed={ativo === 'estados'} className={ativo === 'estados' ? 'ativo' : ''} onClick={() => mudar({ tipo: 'bandeirasEstados' })}>
      {TEXTOS.modoEstados}
    </button>
  </div>
)
const MODOS_MAPAS = ['paises', 'estados', 'dominio'] as const

const PROXIMO_TEMA: Record<Tema, Tema> = { automatico: 'claro', claro: 'escuro', escuro: 'automatico' }

type Tela =
  | { tipo: 'inicio' }
  | { tipo: 'pesquisa' }
  | { tipo: 'favoritos' }
  | { tipo: 'maiores'; pai: Tela }
  | { tipo: 'ajuda' }
  | { tipo: 'perguntaDireta'; modo: TipoPergunta; alvos: string[]; resposta: Modo }
  | { tipo: 'dominioAmerica'; regiao: Regiao; modo: 'estados' | 'cidades'; pai?: Tela; inicial?: TelaDominio }
  | { tipo: 'perguntas' }
  | { tipo: 'mapas' }
  | { tipo: 'treino' }
  | { tipo: 'configuracoes' }
  | { tipo: 'zerar' }
  | { tipo: 'usuarios' }
  | { tipo: 'bandeiras' | 'capitais'; grupo?: number; pai?: Tela }
  | { tipo: 'bandeirasEstados'; pais?: string; pai?: Tela }
  | { tipo: 'estudo' }
  | { tipo: 'diario' }
  | { tipo: 'estatisticas'; doInicio?: boolean }
  | { tipo: 'sobre' }
  | { tipo: 'codigos' }
  | { tipo: 'extras'; direto?: TipoExtra; pai?: Tela } // direto: aberto pela pesquisa, sem passar pela lista
  | { tipo: 'continente'; nome: string; pai: Tela }
  | { tipo: 'modo'; quizId: string; pai: Tela; escolhido?: Modo | 'relogio' }
  | { tipo: 'jogo'; quizId: string; modo: Modo | 'relogio'; pai: Tela }

const DIFICULDADES: Dificuldade[] = ['fronteiras', 'sem-fronteiras', 'sem-pistas']


const modos = (): { modo: Modo; rotulo: string }[] => [
  { modo: 'clicar', rotulo: TEXTOS.modoClicar },
  { modo: 'digitar', rotulo: TEXTOS.modoDigitar },
]

// Dados geográficos por tela: cada um vem do pacote local só quando a tela precisa.
type Dados = { paises?: Item[]; estadosLonLat?: Item[]; contornos?: Item[] }
const CARGA: Record<keyof Dados, (idioma: Idioma, vista: Config['vista']) => Promise<Item[]>> = {
  paises: carregarPaises,
  estadosLonLat: carregarEstadosLonLat,
  contornos: carregarContornos,
}

// Nomes dos estados em 20 idiomas (1,3 MB): só a busca e as estatísticas usam. No arquivo principal, atrasavam a abertura do app.
type NomesEstados = typeof import('./data/nomesEstadosAmerica')
const trazerNomesEstados = () => import('./data/nomesEstadosAmerica')

function necessarios(t: Tela): (keyof Dados)[] {
  if (t.tipo === 'jogo') return infoQuiz(t.quizId).estados ? ['estadosLonLat', 'paises'] : ['paises']
  if (t.tipo === 'perguntaDireta' && t.modo === 'contorno') return ['paises', 'contornos']
  if (['mundo', 'continente', 'modo', 'estudo', 'dominioAmerica', 'perguntaDireta', 'extras', 'maiores'].includes(t.tipo)) return ['paises']
  return []
}


// Dados de um quiz, do quiz base (estados/países da Parte 1) ou de um quiz do mundo.
function infoQuiz(quizId: string): { titulo: string; itens: string[]; estados: boolean; centro?: [number, number]; faixaLat?: [number, number] } {
  const base = QUIZZES.find((q) => q.id === quizId)
  if (base) return { titulo: T.quizzes[quizId], itens: base.itens, estados: quizId === 'estados-eua', faixaLat: quizId === 'europa' ? FAIXA_LAT_EUROPA : undefined }
  const m = QUIZZES_MUNDO.find((q) => q.id === quizId)!
  // Títulos de continente e do mundo são montados aqui, no idioma atual.
  const titulo = m.id === 'mundo' ? T.mundoInteiro : m.id.startsWith('cont:') ? `${nomeRegiao(m.titulo)} · ${T.continenteInteiro}` : nomeRegiao(m.titulo)
  return { titulo, itens: m.itens, estados: false, centro: m.centro, faixaLat: m.faixaLat }
}

// Nome nas estatísticas: os modos Domínio usam ids "dom:<tipo>:<lugar>".
const existeQuiz = (id: string) => CATEGORIAS.some((c) => CATALOGO[c].includes(id))
// Menus que, no computador, têm o painel ao lado. As telas de jogo usam a largura toda.
const COM_PAINEL = new Set<Tela['tipo']>(['inicio', 'treino', 'mapas', 'continente', 'modo', 'favoritos', 'bandeiras', 'capitais', 'bandeirasEstados', 'extras', 'estudo', 'diario', 'configuracoes', 'ajuda', 'usuarios'])

function tituloEstatistica(id: string, idioma: Idioma, nomes?: NomesEstados): string {
  // Progresso importado de outra versão pode trazer um quiz que esta não tem: fica o nome guardado no id.
  const [familia, qual, grupo] = id.split(':')
  if (id === 'cidades:mundo') return TEXTOS.maioresCidades
  if (familia === 'extra') return (TEXTOS.extras.tipos as Record<string, string>)[qual] ?? qual
  if (familia === 'bandeiras') return `${TEXTOS.treinoBandeiras} · ${nomeDoPais(qual, PAISES.find((p) => p.alpha2 === qual)?.nome ?? qual, idioma)}`
  if (familia === 'perg') return `${qual === 'bandeiras' ? TEXTOS.treinoBandeiras : TEXTOS.treinoCapitais} · ${TEXTOS.gruposRegiao[Number(grupo) - 1] ?? grupo}`
  if (!id.startsWith('dom:')) return [...QUIZZES, ...QUIZZES_MUNDO].some((q) => q.id === id) ? infoQuiz(id).titulo : nomeRegiao(id.slice(id.indexOf(':') + 1))
  const [, tipo, lugar, g] = id.split(':')
  if (tipo === 'eua') return `${TEXTOS.dominioEua} · ${lugar in ESTADOS_EN ? nomeEstado(lugar, idioma) : lugar}`
  if (tipo === 'am') {
    if (!nomes) return TEXTOS.modoDominio
    const a2 = nomes.paisDoEstado(lugar)
    const estado = lugar.endsWith('-pequenas') ? TEXTOS.regioesPequenas : nomes.nomeEstadoAmerica(lugar, idioma)
    const pais = a2 && (NOMES_AMERICA as Record<string, string>)[a2]
    return pais ? `${nomeDoPais(a2, pais, idioma)} · ${estado}` : `${TEXTOS.modoDominio} · ${estado}`
  }
  const d = divisao(lugar, idioma)
  return `${tipo === 'capitais' ? TEXTOS.quizCapitais(d) : TEXTOS.quizEstados(d)} · ${nomeDoPais(lugar, lugar === 'US' ? 'Estados Unidos' : ((NOMES_AMERICA as Record<string, string>)[lugar] ?? lugar), idioma)}${g ? ` · ${TEXTOS.grupo(Number(g.slice(1)))}` : ''}`
}

const paisesDoContinente = (continente: string): string[] =>
  (CONTINENTES.find((c) => c.nome === continente)?.quiz.itens ?? []).filter((a) => a in NOMES_AMERICA || a === 'US')
// Motivo do bloqueio do continente, ou undefined quando algum país dele está liberado.
const motivoContinente = (continente: string) => (paisesDoContinente(continente).some((a) => paisLiberado(a)) ? undefined : TEXTOS.bloqueadoContinente)

// Nome do botão com a porcentagem de domínio da região.
function comDominio(nome: string, continente: string, cidades: boolean): string {
  return `${nome} — ${porcento(dominioRegiao(paisesDoContinente(continente), cidades))}`
}

const regiaoDe = (a: string) => MUNDO.find((c) => c.subregioes.some((s) => s.paises.some((p) => p.alpha2 === a)))!.continente as Regiao

const CORES_MAPA: Config['corMapa'][] = ['padrao', 'bege', 'cinza']
function baixarEstatisticas() {
  const a = document.createElement('a')
  a.href = URL.createObjectURL(new Blob([localStorage.getItem('seterra:estatisticas') ?? '{}'], { type: 'application/json' }))
  a.download = `peterra-estatisticas-${chaveDia()}.json`
  a.click()
  setTimeout(() => URL.revokeObjectURL(a.href), 10_000)
}

function baixarProgresso() {
  const a = document.createElement('a')
  a.href = URL.createObjectURL(new Blob([exportarProgresso()], { type: 'application/json' }))
  a.download = `peterra-progresso-${chaveDia()}.json`
  a.click()
  setTimeout(() => URL.revokeObjectURL(a.href), 10_000)
}

async function restaurarProgresso(arquivo: File | undefined) {
  if (!arquivo || !window.confirm(TEXTOS.confirmarImportar)) return
  // Arquivo que sumiu ou não abre cai no mesmo aviso de arquivo inválido.
  if (importarProgresso(await arquivo.text().catch(() => ''))) location.reload()
  else window.alert(TEXTOS.arquivoInvalido)
}

// O mapa que o quiz abre.
function mapaDoQuiz(quizId: string, dados: Dados) {
  const info = infoQuiz(quizId)
  const features = ((info.estados ? dados.estadosLonLat : dados.paises) ?? []).filter((f) => info.itens.includes(f.id))
  const enquadramento: Enquadramento = info.estados ? 'eua' : quizId === 'mundo' ? 'mundo' : 'continente'
  // Estados: os países em volta. Continente e mundo: tudo o que não é resposta (no mundo, a Groenlândia era mar).
  const contexto = (dados.paises ?? []).filter((f) => (info.estados ? f.id === 'CA' || f.id === 'MX' : !info.itens.includes(f.id)))
  return { features, enquadramento, contexto, centro: info.centro, faixaLat: info.faixaLat }
}

export default function App() {
  if (PaginaDev && window.location.pathname === '/dev')
    return (
      <Suspense>
        <PaginaDev />
      </Suspense>
    )
  return <Jogo />
}

function Jogo() {
  const [dados, setDados] = useState<Dados>({})
  const [erro, setErro] = useState(false)
  const avisos = useBloqueio()
  const [usuarios, setUsuarios] = useState<Usuarios>(lerUsuarios)
  const atualizarUsuarios = () => setUsuarios(lerUsuarios())
  const [tela, setTela] = useState<Tela>({ tipo: 'inicio' })
  useVoltaAndroid(tela, setTela)
  // Depois da tela inicial, e não no lugar dela: assim o voltar do Android tem para onde ir.
  useLayoutEffect(() => { const t = telaGuardada(); if (t) setTela(t as Tela) }, [])
  useEffect(() => anotarTela(tela), [tela])
  useNumeros()
  const [config, setConfig] = useState<Config>(lerConfig)
  const idioma = config.idioma
  const dificuldade = config.dificuldade
  // Seletor da tela de mapas; guardado aqui para o "voltar" retornar ao mesmo modo.
  // Fica aqui, e não na tela, para voltar de Estatísticas ou Sobre na mesma aba.
  const [abaAjustes, setAbaAjustes] = useState<'jogo' | 'tela' | 'mapa' | 'audio' | 'dados'>('jogo')
  const [modoMapas, setModoMapas] = useState<(typeof MODOS_MAPAS)[number]>('paises')
  const [filtros, setFiltros] = useState<Filtros>(FILTROS_INICIAIS)
  // Força nova leitura dos recordes depois de uma partida.
  const [, setVersaoRecordes] = useState(0)

  const semNome = usuarios.lista.length === 0
  useEffect(() => {
    // Resposta atrasada do idioma anterior não vale.
    const vale = () => { const c = lerConfig(); return c.idioma === idioma && c.vista === config.vista }
    for (const k of semNome ? (['paises'] as const) : necessarios(tela)) {
      if (!dados[k]) CARGA[k](idioma, config.vista).then((v) => vale() && setDados((d) => ({ ...d, [k]: v }))).catch(() => setErro(true))
    }
  }, [semNome, tela, dados, idioma, config.vista])
  const [nomesEstados, setNomesEstados] = useState<NomesEstados>()
  const comPainel = useLargo() && COM_PAINEL.has(tela.tipo) && !('direto' in tela && tela.direto) && !('pais' in tela && tela.pais)
  const pedeNomes = !nomesEstados && (tela.tipo === 'pesquisa' || tela.tipo === 'estatisticas' || tela.tipo === 'favoritos' || (comPainel && [...lerRecentes(), ...lerFavoritos()].some((id) => id.startsWith('dom:am'))))
  useEffect(() => { if (pedeNomes) trazerNomesEstados().then(setNomesEstados, () => setErro(true)) }, [pedeNomes])

  // Com o app parado, já prepara os países e traz as telas pesadas, para abrirem sem espera. Uma etapa por folga, para não travar o toque.
  useEffect(() => {
    if (!window.requestIdleCallback) return
    let id = 0
    const etapas = [
      () => import('world-atlas/countries-50m.json'),
      () => CARGA.paises(idioma, config.vista).then((v) => id && setDados((d) => (d.paises ? d : { ...d, paises: v }))),
      Perguntas.trazer,
      () => trazerNomesEstados().then(setNomesEstados),
      Diario.trazer,
      // A primeira data por extenso carrega os nomes do idioma: era metade da espera ao abrir o Desafio diário.
      async () => new Date().toLocaleDateString(idioma, { weekday: 'short' }),
      Ajuda.trazer,
      Estudo.trazer,
      DominioAmerica.trazer,
      Estatisticas.trazer,
      Sobre.trazer,
      Codigos.trazer,
    ]
    const proxima = () => {
      const etapa = etapas.shift()
      if (etapa) id = window.requestIdleCallback(() => void etapa().catch(() => {}).then(() => id && proxima()), { timeout: 4000 })
    }
    proxima()
    return () => {
      window.cancelIdleCallback(id)
      id = 0
    }
  }, [idioma, config.vista])

  // O "Mais quizzes" é um terço da memória do jogo: só vem quando a pessoa chega perto dele.
  const pertoDosExtras = tela.tipo === 'treino' || tela.tipo === 'pesquisa'
  useEffect(() => {
    if (!pertoDosExtras || !window.requestIdleCallback) return
    const id = window.requestIdleCallback(() => void Promise.all([Extras.trazer(), BandeirasEstados.trazer()]).catch(() => {}))
    return () => window.cancelIdleCallback(id)
  }, [pertoDosExtras])

  useEffect(() => { if (dados.paises) return adiantarPaises(dados.paises) }, [dados.paises])

  // Na escolha do modo, o mapa do quiz já vai sendo calculado.
  const quizEscolhido = tela.tipo === 'modo' ? tela.quizId : undefined
  useEffect(() => {
    if (quizEscolhido && dados.paises && (dados.estadosLonLat || !infoQuiz(quizEscolhido).estados)) return adiantarMapa(mapaDoQuiz(quizEscolhido, dados))
  }, [quizEscolhido, dados])

  // Na lista de continentes do Modo domínio, os mapas deles também. Já na aba dos países: começando só na lista, quem tocava logo pegava 0,2 s de trava.
  const listaDominio = tela.tipo === 'mapas' && config.modoComplexo ? (modoMapas === 'estados' ? 'estados' : 'dominio') : undefined
  useEffect(() => {
    const { paises } = dados
    if (listaDominio && paises) return adiantarMapas(REGIOES.map((r) => () => mapaDoDominio(r, listaDominio === 'dominio', paises)))
  }, [listaDominio, dados])

  // Em Buscar, dali o quiz abre direto, sem a escolha do modo: prepara os mais prováveis, o mundo e os continentes na frente. Só 6 ficam guardados.
  const adiantarBusca = useCallback((ids: string[]) => {
    const doMundo = dados.paises && filtros.modo === 'mapa' ? ids.filter((id) => QUIZZES_MUNDO.some((q) => q.id === id)) : []
    const inteiro = (id: string) => Number(id === 'mundo' || id.startsWith('cont:'))
    return adiantarMapas(doMundo.sort((a, b) => inteiro(b) - inteiro(a)).slice(0, 6).map((id) => () => mapaDoQuiz(id, dados)))
  }, [dados, filtros.modo])

  // Recarregar é o que refaz um import que falhou (o navegador guarda a falha).
  if (erro)
    return (
      <div className="app">
        <p>{TEXTOS.erroDados}</p>
        <button type="button" onClick={() => location.reload()}>{TEXTOS.tentarDeNovo}</button>
      </div>
    )
  const mudarConfig = (c: Config) => {
    // Nomes de países vêm do dado no idioma: ao trocar, recarrega.
    if (c.idioma !== config.idioma || c.vista !== config.vista) setDados({})
    setConfig(c)
    salvarConfig(c)
    aplicarConfig(c)
  }

  // Primeira abertura: sem nome salvo, o app se apresenta e pede o nome antes de qualquer tela.
  // O idioma do aparelho é guardado no fim: com o nome salvo, a próxima abertura já não o adivinha.
  if (semNome) return <div className="app"><BoasVindas idioma={idioma} onIdioma={(i) => mudarConfig({ ...config, idioma: i })} paises={dados.paises} onFeito={() => { salvarConfig(config); atualizarUsuarios() }} /></div>
  if (necessarios(tela).some((k) => !dados[k])) return <p className="app">{TEXTOS.carregando}</p>
  const nomeTema: Record<Tema, string> = { automatico: TEXTOS.temaAutomatico, claro: TEXTOS.temaClaro, escuro: TEXTOS.temaEscuro }

  const abrir = (quizId: string, pai: Tela) => setTela({ tipo: 'modo', quizId, pai })
  // Com motivo, o botão fica bloqueado: toque mostra o aviso em vez de abrir.
  const nivelAtual = tela.tipo === 'inicio' ? degrauDe(pontosDeNivel(lerEstatisticas())) : -1
  const botao = (rotulo: string, aoClicar: () => void, icone?: ReactNode, descricao?: string, motivo?: string, aoBloquear?: () => void, classe?: string, marca?: ReactNode) => (
    <button
      key={rotulo}
      type="button"
      className={motivo ? (avisos.piscando === rotulo ? 'bloqueado piscar' : 'bloqueado') : classe}
      onClick={motivo ? (aoBloquear ?? (() => avisos.tocar(rotulo, motivo))) : aoClicar}
    >
      {motivo && <><IconeInicio nome="cadeado" /> </>}
      {icone && <span className="icone-tile" aria-hidden="true">{icone}</span>}
      {descricao ? <span className="botao-texto"><b>{rotulo}</b><small>{descricao}</small></span> : rotulo}
      {marca}
    </button>
  )

  // Lista única de "Começar" e de Mapas: eram duas telas quase iguais, uma dentro da outra.
  const marcaDe = tela.tipo === 'mapas' || tela.tipo === 'continente' || tela.tipo === 'favoritos' ? marcas() : () => null
  const botaoQuiz = (rotulo: string, aoClicar: () => void, id: string, ids = [id]) => botao(rotulo, aoClicar, iconeQuiz(id), undefined, undefined, undefined, undefined, marcaDe(ids))
  const idsDoContinente = (c: (typeof CONTINENTES)[number]) => [c.quiz.id, ...(c.subregioes.length > 1 ? c.subregioes.map((s) => s.id) : []), ...(c.nome === 'Américas' ? QUIZZES_AMERICAS.map((s) => s.id) : [])]
  const listaContinentes = (pai: Tela) => (
    <div className="lista-botoes">
      {botaoQuiz(TEXTOS.mundoInteiro, () => abrir(QUIZ_MUNDO.id, pai), 'mundo')}
      {/* Continente de uma sub-região só (Oceania): não há o que escolher. */}
      {CONTINENTES.map((c) => botaoQuiz(nomeRegiao(c.nome), () => (c.subregioes.length > 1 ? setTela({ tipo: 'continente', nome: c.nome, pai }) : abrir(c.quiz.id, pai)), c.quiz.id, idsDoContinente(c)))}
      {botaoQuiz(TEXTOS.maioresCidades, () => setTela({ tipo: 'maiores', pai }), 'cidades:mundo')}
    </div>
  )
  // Só no modo complexo: o toque explica e deixa ligar ali mesmo.
  const pedirComplexo = (id: string, depois: () => void) =>
    avisos.tocar(id, TEXTOS.bloqueadoComplexo, { rotulo: TEXTOS.ativarComplexo, fazer: () => { mudarConfig({ ...config, modoComplexo: true }); depois() } })

  const chaveComplexo = <Chave rotulo={TEXTOS.modoComplexo} marcado={config.modoComplexo} onChange={(v) => mudarConfig({ ...config, modoComplexo: v })} />

  // Quizzes que os filtros da pesquisa permitem, cada um com o que abrir.
  const resultadosBusca = () => {
    const eu: Tela = { tipo: 'pesquisa' }
    const { modo, lugar, resposta } = filtros
    // Apelidos e nome em inglês também acham ("EUA", "Germany"), como valem no modo digitar.
    const apelidos = new Map<string, [string, string][]>()
    for (const [apelido, id] of Object.entries(aliasesDe(idioma))) {
      const doPais = apelidos.get(id) ?? []
      doPais.push([apelido, doPais[0]?.[1] ?? nomeDoPais(id, PAISES.find((p) => p.alpha2 === id)?.nome ?? apelido, idioma)])
      apelidos.set(id, doPais)
    }
    const apelidosDe = (ids: string[]) => ids.flatMap((id) => apelidos.get(id) ?? [])
    const quizzesMundo = (comCapitais = false) =>
      QUIZZES_MUNDO.filter((q) => q.id !== 'sub:Oceania').map((q) => {
        const paises = PAISES.filter((p) => q.itens.includes(p.alpha2))
        return {
          id: q.id,
          nome: infoQuiz(q.id).titulo,
          paises: paises.flatMap((p) => [nomeDoPais(p.alpha2, p.nome, idioma), ...(comCapitais ? nomesCapitais(p, idioma) : [])]),
          apelidos: [...apelidosDe(q.itens), ...(comCapitais ? paises.flatMap((p) => Object.entries(outrosNomesCapitais(p, idioma))) : [])],
          abrir: () =>
            setTela(modo === 'mapa' ? { tipo: 'jogo', quizId: q.id, modo: resposta, pai: eu } : { tipo: 'perguntaDireta', modo, alvos: q.itens, resposta }),
        }
      })
    // Só quando a lista pede estados ou cidades: ler o nome de todos parava a tela ao abrir a Busca e a cada letra.
    let estados: Record<string, [string, string][]> | undefined
    const quizzesDe = (lugar: 'estado' | 'cidade') => [...Object.keys(NOMES_AMERICA), 'US']
      .filter((a) => lugar === 'cidade' || temQuizEstados(a))
      .map((a) => ({ a, nome: nomeDoPais(a, a === 'US' ? 'Estados Unidos' : (NOMES_AMERICA as Record<string, string>)[a], idioma) }))
      .sort((x, y) => x.nome.localeCompare(y.nome, idioma))
      .map(({ a, nome }) => ({
        id: a,
        nome,
        paises: lugar === 'cidade' ? (CIDADES_GRANDES as Record<string, string[]>)[a] : undefined,
        apelidos: [...((estados ??= nomesEstados?.estadosPorPais(idioma) ?? {})[a] ?? []), ...apelidosDe([a])],
        abrir: () => {
          setTela({ tipo: 'dominioAmerica', regiao: regiaoDe(a), modo: lugar === 'cidade' ? 'cidades' : 'estados', pai: eu, inicial: lugar === 'cidade' ? { t: 'cidades', pais: a } : { t: 'quizEstados', pais: a, modo: resposta } })
        },
      }))
    if (lugar !== 'pais') return quizzesDe(lugar)
    // Nenhum quiz de países com esse texto ("Califórnia"): oferece os quizzes de estados.
    const doMundo = quizzesMundo()
    // Estes não usam os filtros: só entram com texto digitado e nos filtros iniciais.
    const extras = modo === 'mapa' && filtros.texto.trim()
      ? [
          { id: 'bandeiras', nome: TEXTOS.treinoBandeiras, abrir: () => setTela({ tipo: 'bandeiras' }) },
          { id: 'capitais', nome: TEXTOS.treinoCapitais, abrir: () => setTela({ tipo: 'capitais' }) },
          { id: 'maiores', nome: TEXTOS.maioresCidades, abrir: () => setTela({ tipo: 'maiores', pai: eu }) },
          ...(Object.entries(TEXTOS.extras.tipos) as [TipoExtra, string][]).map(([t, nome]) => ({ id: `extra:${t}`, nome, complexo: !config.modoComplexo, abrir: () => setTela({ tipo: 'extras', direto: t }) })),
        ]
      : []
    if (buscar(doMundo, filtros.texto).length > 0) return [...doMundo, ...extras]
    const deEstados = modo === 'mapa' ? quizzesDe('estado').map((q) => ({ ...q, nome: `${q.nome} · ${TEXTOS.quizEstados(divisao(q.id, idioma))}` })) : []
    // E os quizzes dos países com essa capital: "Sucre" é estado na Colômbia e capital da Bolívia.
    // Cidade grande ("Campinas"): o quiz das cidades do país. O estado já foi oferecido acima.
    const deCidades = modo === 'mapa' ? quizzesDe('cidade').map((q) => ({ ...q, id: `cidades:${q.id}`, nome: `${q.nome} · ${TEXTOS.quizCidades}`, apelidos: [] })) : []
    return [...quizzesMundo(true), ...deEstados, ...deCidades, ...extras]
  }

  // Favorito de outra versão, com um quiz que esta não tem, fica fora da lista.
  const favoritos = tela.tipo === 'favoritos' ? lerFavoritos().filter(existeQuiz) : []
  // Abre a tela de começo de um quiz pelo id das estatísticas; o voltar vem para a tela de onde saiu.
  const abrirQuiz = (id: string, pai: Tela) => {
    const [familia, qual, lugar] = id.split(':')
    if (id === 'cidades:mundo') return setTela({ tipo: 'maiores', pai })
    if (familia === 'extra') return setTela({ tipo: 'extras', direto: qual as TipoExtra, pai })
    if (familia === 'perg') return setTela({ tipo: qual as 'bandeiras' | 'capitais', grupo: Number(lugar), pai })
    // O pacote de bandeiras do país vem antes de abrir, como na lista.
    if (familia === 'bandeiras') return void import('./extras/Extras').then((m) => m.trazerBandeiras(qual)).then(() => setTela({ tipo: 'bandeirasEstados', pais: qual, pai }), () => setErro(true))
    if (familia !== 'dom') return setTela({ tipo: 'modo', quizId: id, pai })
    const cidades = qual === 'am' || qual === 'eua'
    const pais = qual === 'eua' ? 'US' : cidades ? paisDaCidade(lugar)! : lugar
    setTela({ tipo: 'dominioAmerica', regiao: regiaoDe(pais), modo: cidades ? 'cidades' : 'estados', pai, inicial: cidades ? { t: 'niveis', pais, id: lugar } : { t: 'pais', pais } })
  }

  return (
    <Ajustes value={{ config, mudar: mudarConfig }}>
    <main className="app">
      {config.mostrarFps && <MedidorFps />}
      <SubiuNivel />
      <Suspense fallback={<p>{TEXTOS.carregando}</p>}>
      {tela.tipo === 'inicio' && (
        <>
          <GloboDecorativo />
          <header className="hero hero-inicio">
            <h1>{TEXTOS.titulo}</h1>
            <nav className="menu-topo">
              <button type="button" onClick={() => setTela({ tipo: 'ajuda' })}>
                <b aria-hidden="true">?</b>
                {TEXTOS.ajuda.botao}
              </button>
              <button type="button" onClick={() => setTela({ tipo: 'pesquisa' })}>
                <svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" aria-hidden="true">
                  <circle cx="10.5" cy="10.5" r="6.5" />
                  <path d="M15.5 15.5 21 21" />
                </svg>
                {TEXTOS.rotuloBusca}
              </button>
              <button type="button" className="menu-config" onClick={() => setTela({ tipo: 'configuracoes' })}>
                <svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" strokeWidth="2.8" strokeLinecap="round" aria-hidden="true">
                  <path d="M2 5h20M2 12h20M2 19h20" />
                </svg>
                {TEXTOS.rotuloAjustes}
              </button>
            </nav>
          </header>
          <div className="lista-botoes">
            {botao(TEXTOS.modoTreino, () => setTela({ tipo: 'treino' }), <IconeInicio nome="treino" />, TEXTOS.descTreino, undefined, undefined, 'botao-comecar')}
            {botao(TEXTOS.modoEstudo, () => setTela({ tipo: 'estudo' }), <IconeInicio nome="estudo" />, TEXTOS.descEstudo)}
            {botao(TEXTOS.desafioDiario, () => setTela({ tipo: 'diario' }), <IconeInicio nome="diario" />, TEXTOS.descDiario)}
            {botao(TEXTOS.favoritos, () => setTela({ tipo: 'favoritos' }), <IconeInicio nome="coracao" />)}
            <div className="selos">
              {nivelAtual >= 0 && (
                <button type="button" className="selo-nivel" onClick={() => setTela({ tipo: 'estatisticas', doInicio: true })}>
                  <Medalha degrau={nivelAtual} />
                  {nomeDoNivel(nivelAtual)}
                </button>
              )}
              {sequenciaAtual(diasFeitos()) > 0 && <p className="sequencia"><IconeInicio nome="fogo" />{TEXTOS.sequencia(sequenciaAtual(diasFeitos()))}</p>}
            </div>
          </div>
        </>
      )}

      {tela.tipo === 'favoritos' && (
        <>
          <CabecalhoTela titulo={TEXTOS.favoritos} icone={<IconeInicio nome="coracao" />} onVoltar={() => setTela({ tipo: 'inicio' })} />
          {favoritos.length === 0 && <p className="sem-favoritos">{TEXTOS.semFavoritos}</p>}
          <div className="lista-botoes">
            {favoritos.length === 0 && botao(TEXTOS.modoTreino, () => setTela({ tipo: 'treino' }), <IconeInicio nome="treino" />, TEXTOS.descTreino, undefined, undefined, 'botao-comecar')}
            {favoritos.map((id) => <Fragment key={id}>{botaoQuiz(tituloEstatistica(id, idioma, nomesEstados), () => abrirQuiz(id, { tipo: 'favoritos' }), id)}</Fragment>)}
          </div>
        </>
      )}

      {tela.tipo === 'treino' && (
        <>
          <CabecalhoTela titulo={TEXTOS.modoTreino} onVoltar={() => setTela({ tipo: 'inicio' })} />
          <div className="grade-inicio">
            {botao(TEXTOS.treinoMapas, () => setTela({ tipo: 'mapas' }), iconeQuiz('mundo'))}
            {botao(TEXTOS.treinoBandeiras, () => setTela({ tipo: 'bandeiras' }), iconeQuiz('perguntas'))}
            {botao(TEXTOS.treinoCapitais, () => setTela({ tipo: 'capitais' }), <IconeInicio nome="predio" />)}
            {botao(TEXTOS.extras.titulo, () => setTela({ tipo: 'extras' }), <IconeInicio nome="quebraCabeca" />, undefined, config.modoComplexo ? undefined : TEXTOS.bloqueadoComplexo, () => pedirComplexo(TEXTOS.extras.titulo, () => setTela({ tipo: 'extras' })))}
          </div>
          {avisos.aviso && <AvisoBloqueio texto={avisos.aviso} acao={avisos.acao} onFechar={avisos.fechar} />}
        </>
      )}

      {tela.tipo === 'configuracoes' && (
        <>
          <CabecalhoTela titulo={TEXTOS.configuracoes} onVoltar={() => setTela({ tipo: 'inicio' })} />
          <Abas
            ativa={abaAjustes}
            onMudar={setAbaAjustes}
            abas={[
              { id: 'jogo', nome: T.grupoJogo, icone: 'controle' },
              { id: 'tela', nome: T.grupoTela, icone: 'tela' },
              { id: 'mapa', nome: TEXTOS.treinoMapas, icone: 'mapa' },
              { id: 'audio', nome: T.grupoAudio, icone: 'som' },
              { id: 'dados', nome: T.grupoDados, icone: 'dados' },
            ]}
          />
          <div className="ajustes">
            {abaAjustes === 'jogo' && (
              <section className="ajustes-grupo">
                <Ajuste rotulo={TEXTOS.dificuldade} valor={TEXTOS.dificuldades[dificuldade]} onClick={() => mudarConfig({ ...config, dificuldade: DIFICULDADES[(DIFICULDADES.indexOf(dificuldade) + 1) % DIFICULDADES.length] })} />
                <label className="ajuste">
                  <span className="ajuste-rotulo">{T.idioma}</span>
                  <select className="ajuste-valor" value={config.idioma} onChange={(e) => mudarConfig({ ...config, idioma: e.target.value as Idioma })}>
                    {IDIOMAS.map((i) => (
                      <option key={i} value={i}>
                        {NOMES_IDIOMAS[i]}
                      </option>
                    ))}
                  </select>
                </label>
                {chaveComplexo}
                <Chave rotulo={TEXTOS.lupa} marcado={config.lupa} onChange={(v) => mudarConfig({ ...config, lupa: v })} />
                <Chave rotulo={TEXTOS.nomeLocal} marcado={config.nomeLocal} onChange={(v) => mudarConfig({ ...config, nomeLocal: v })} />
                <Ajuste rotulo={TEXTOS.usuarios} valor={usuarios.lista[usuarios.atual]} onClick={() => setTela({ tipo: 'usuarios' })} />
              </section>
            )}
            {abaAjustes === 'tela' && (
              <section className="ajustes-grupo">
                <Ajuste rotulo={TEXTOS.tema} valor={nomeTema[config.tema].charAt(0).toUpperCase() + nomeTema[config.tema].slice(1)} onClick={() => mudarConfig({ ...config, tema: PROXIMO_TEMA[config.tema] })} />
                <Ajuste rotulo={TEXTOS.tamanhoTexto} valor={config.tamanhoTexto === 'grande' ? TEXTOS.textoGrande : TEXTOS.textoNormal} onClick={() => mudarConfig({ ...config, tamanhoTexto: config.tamanhoTexto === 'grande' ? 'normal' : 'grande' })} />
                <Chave rotulo={TEXTOS.contraste} marcado={config.contraste} onChange={(v) => mudarConfig({ ...config, contraste: v })} />
                <Chave rotulo={TEXTOS.daltonismo} marcado={config.daltonico} onChange={(v) => mudarConfig({ ...config, daltonico: v })} />
                <Chave rotulo={TEXTOS.fonteDislexia} marcado={config.fonteDislexia} onChange={(v) => mudarConfig({ ...config, fonteDislexia: v })} />
                <Chave rotulo={TEXTOS.reduzirMovimento} marcado={config.reduzirMovimento} onChange={(v) => mudarConfig({ ...config, reduzirMovimento: v })} />
                {config.fpsLiberado && <Chave rotulo={TEXTOS.mostrarFps} marcado={config.mostrarFps} onChange={(v) => mudarConfig({ ...config, mostrarFps: v })} />}
              </section>
            )}
            {abaAjustes === 'mapa' && (
              <section className="ajustes-grupo">
                <Chave rotulo={TEXTOS.mapaRealista} marcado={config.realista} onChange={(v) => mudarConfig({ ...config, realista: v })} />
                <Chave rotulo={TEXTOS.mapaEscuro} marcado={config.mapaEscuro} onChange={(v) => mudarConfig({ ...config, mapaEscuro: v })} />
                <Ajuste rotulo={TEXTOS.corMapa} valor={TEXTOS.coresMapa[config.corMapa]} onClick={() => mudarConfig({ ...config, corMapa: CORES_MAPA[(CORES_MAPA.indexOf(config.corMapa) + 1) % CORES_MAPA.length] })} />
                <Chave rotulo={TEXTOS.mapaLimpo} marcado={config.mapaLimpo} onChange={(v) => mudarConfig({ ...config, mapaLimpo: v })} />
                <Chave rotulo={TEXTOS.tonsNoMapa} marcado={config.tons} onChange={(v) => mudarConfig({ ...config, tons: v })} />
                <Chave rotulo={TEXTOS.mostrarRios} marcado={config.mostrarRios} onChange={(v) => mudarConfig({ ...config, mostrarRios: v })} />
                <Ajuste rotulo={TEXTOS.marcador} valor={TEXTOS.marcadores[config.marcador]} onClick={() => mudarConfig({ ...config, marcador: ({ pequeno: 'medio', medio: 'grande', grande: 'pequeno' } as const)[config.marcador] })} />
                <Ajuste rotulo={TEXTOS.vista} valor={TEXTOS.vistas[config.vista]} onClick={() => mudarConfig({ ...config, vista: ({ onu: 'controle', controle: 'idioma', idioma: 'onu' } as const)[config.vista] })} />
              </section>
            )}
            {abaAjustes === 'audio' && (
              <section className="ajustes-grupo">
                <Chave rotulo={TEXTOS.efeitoSonoro} marcado={config.som} onChange={(v) => mudarConfig({ ...config, som: v })} />
                <Chave rotulo={TEXTOS.vibracao} marcado={config.vibracao} onChange={(v) => mudarConfig({ ...config, vibracao: v })} />
              </section>
            )}
            {abaAjustes === 'dados' && (
              <section className="ajustes-grupo">
                <Ajuste rotulo={TEXTOS.estatisticas} onClick={() => setTela({ tipo: 'estatisticas' })} />
                <Ajuste rotulo={TEXTOS.exportar} onClick={baixarProgresso} />
                <Ajuste rotulo={TEXTOS.exportarEstatisticas} onClick={baixarEstatisticas} />
                <Ajuste rotulo={TEXTOS.importar}>
                  <input type="file" accept="application/json,.json" className="ajuste-arquivo" onChange={(e) => {
                    void restaurarProgresso(e.target.files?.[0])
                    e.target.value = ''
                  }} />
                </Ajuste>
                <Ajuste rotulo={TEXTOS.zerarQuiz} onClick={() => setTela({ tipo: 'zerar' })} />
                <Ajuste rotulo={TEXTOS.codigos} onClick={() => setTela({ tipo: 'codigos' })} />
                <Ajuste rotulo={TEXTOS.sobre} onClick={() => setTela({ tipo: 'sobre' })} />
              </section>
            )}
          </div>
          <p className="versao">v{pacote.version}</p>
        </>
      )}

      {tela.tipo === 'zerar' && <TelaZerar onVoltar={() => setTela({ tipo: 'configuracoes' })} />}

      {tela.tipo === 'mapas' && (
        <>
          <CabecalhoTela titulo={TEXTOS.treinoMapas} icone={iconeQuiz('mundo')} onVoltar={() => setTela({ tipo: 'treino' })} />
          <div className="seletor-modo">
            {MODOS_MAPAS.map((m) => {
              const bloqueado = m !== 'paises' && !config.modoComplexo
              const ativo = m === (config.modoComplexo ? modoMapas : 'paises')
              return (
                <button key={m} type="button" aria-pressed={ativo} className={ativo ? 'ativo' : bloqueado ? (avisos.piscando === m ? 'bloqueado piscar' : 'bloqueado') : ''} onClick={() => (bloqueado ? pedirComplexo(m, () => setModoMapas(m)) : setModoMapas(m))}>
                  {bloqueado && <><IconeInicio nome="cadeado" /> </>}
                  {m === 'paises' ? TEXTOS.modoPaises : m === 'estados' ? TEXTOS.modoEstados : TEXTOS.modoDominio}
                </button>
              )
            })}
          </div>
          {(config.modoComplexo ? modoMapas : 'paises') === 'paises' ? (
            listaContinentes(tela)
          ) : modoMapas === 'estados' ? (
            <div className="lista-botoes">
              {botao(comDominio(TEXTOS.dominioAmerica, 'Américas', false), () => setTela({ tipo: 'dominioAmerica', regiao: 'Américas', modo: 'estados' }), <IconeContinente nome="Américas" />)}
              {botao(comDominio(TEXTOS.dominioEuropa, 'Europa', false), () => setTela({ tipo: 'dominioAmerica', regiao: 'Europa', modo: 'estados' }), <IconeContinente nome="Europa" />)}
              {botao(comDominio(TEXTOS.dominioAfrica, 'África', false), () => setTela({ tipo: 'dominioAmerica', regiao: 'África', modo: 'estados' }), <IconeContinente nome="África" />)}
              {botao(comDominio(TEXTOS.dominioAsia, 'Ásia', false), () => setTela({ tipo: 'dominioAmerica', regiao: 'Ásia', modo: 'estados' }), <IconeContinente nome="Ásia" />)}
              {botao(comDominio(TEXTOS.dominioOceania, 'Oceania', false), () => setTela({ tipo: 'dominioAmerica', regiao: 'Oceania', modo: 'estados' }), <IconeContinente nome="Oceania" />)}
            </div>
          ) : (
            <div className="lista-botoes">
              {/* Continente bloqueado enquanto nenhum país dele tiver cidades liberadas. */}
              {botao(comDominio(TEXTOS.dominioAmerica, 'Américas', true), () => setTela({ tipo: 'dominioAmerica', regiao: 'Américas', modo: 'cidades' }), <IconeContinente nome="Américas" />, undefined, motivoContinente('Américas'))}
              {botao(comDominio(TEXTOS.dominioEuropa, 'Europa', true), () => setTela({ tipo: 'dominioAmerica', regiao: 'Europa', modo: 'cidades' }), <IconeContinente nome="Europa" />, undefined, motivoContinente('Europa'))}
              {botao(comDominio(TEXTOS.dominioAfrica, 'África', true), () => setTela({ tipo: 'dominioAmerica', regiao: 'África', modo: 'cidades' }), <IconeContinente nome="África" />, undefined, motivoContinente('África'))}
              {botao(comDominio(TEXTOS.dominioAsia, 'Ásia', true), () => setTela({ tipo: 'dominioAmerica', regiao: 'Ásia', modo: 'cidades' }), <IconeContinente nome="Ásia" />, undefined, motivoContinente('Ásia'))}
              {botao(comDominio(TEXTOS.dominioOceania, 'Oceania', true), () => setTela({ tipo: 'dominioAmerica', regiao: 'Oceania', modo: 'cidades' }), <IconeContinente nome="Oceania" />, undefined, motivoContinente('Oceania'))}
            </div>
          )}
          {avisos.aviso && <AvisoBloqueio texto={avisos.aviso} acao={avisos.acao} onFechar={avisos.fechar} />}
        </>
      )}

      {tela.tipo === 'pesquisa' && (
        <Pesquisa filtros={filtros} onFiltros={setFiltros} dificuldade={dificuldade} onDificuldade={(d) => mudarConfig({ ...config, dificuldade: d })} resultados={resultadosBusca()} chaveComplexo={chaveComplexo} adiantar={adiantarBusca} onVoltar={() => setTela({ tipo: 'inicio' })} />
      )}

      {tela.tipo === 'perguntaDireta' && (
        <Perguntas
          onVoltar={() => setTela({ tipo: 'pesquisa' })}
          direto={{
            tipo: tela.modo,
            resposta: tela.resposta,
            alvos: PAISES.filter((p) => tela.alvos.includes(p.alpha2) && (tela.modo !== 'contorno' || dados.paises?.some((f) => f.id === p.alpha2))),
            formas: tela.modo === 'contorno' ? new Map([...(dados.paises ?? []), ...(dados.contornos ?? [])].map((f) => [f.id, f])) : undefined,
          }}
        />
      )}

      {(tela.tipo === 'bandeiras' || tela.tipo === 'capitais') && tela.grupo === undefined && (
        <GruposRegiao
          titulo={tela.tipo === 'bandeiras' ? TEXTOS.treinoBandeiras : TEXTOS.treinoCapitais}
          icone={tela.tipo === 'bandeiras' ? 'bandeira' : 'predio'}
          onVoltar={() => setTela({ tipo: 'treino' })}
          onEscolher={(grupo) => setTela({ tipo: tela.tipo, grupo })}
          topo={tela.tipo === 'bandeiras' ? seletorBandeiras('paises', setTela) : undefined}
        />
      )}
      {tela.tipo === 'bandeirasEstados' && (
        tela.pais ? (
          <TelaComPausa
            key={tela.pais}
            favorito={`bandeiras:${tela.pais}`}
            titulo={`${TEXTOS.treinoBandeiras} · ${nomeDoPais(tela.pais, PAISES.find((p) => p.alpha2 === tela.pais)?.nome ?? '', idioma)}`}
            icone={<IconeInicio nome="bandeira" />}
            onVoltar={() => setTela(tela.pai ?? { tipo: 'bandeirasEstados' })}
          >
            <BandeirasEstados pais={tela.pais} onEscolher={(pais) => setTela({ tipo: 'bandeirasEstados', pais })} />
          </TelaComPausa>
        ) : (
          <>
            <CabecalhoTela titulo={TEXTOS.treinoBandeiras} icone={<IconeInicio nome="bandeira" />} onVoltar={() => setTela(tela.pai ?? { tipo: 'treino' })} />
            {seletorBandeiras('estados', setTela)}
            <BandeirasEstados onEscolher={(pais) => setTela({ tipo: 'bandeirasEstados', pais })} />
          </>
        )
      )}
      {(tela.tipo === 'bandeiras' || tela.tipo === 'capitais') && tela.grupo !== undefined && (
        <Perguntas
          favorito={`perg:${tela.tipo}:${tela.grupo}`}
          alvos={paisesDoGrupo(tela.grupo)}
          aoFim={(acertos, total, ms, treino) => { if (!treino) registrarRodada(`perg:${tela.tipo}:${tela.grupo}`, acertos, total, ms) }}
          tipos={tela.tipo === 'bandeiras' ? TIPOS_BANDEIRA : TIPOS_CAPITAL}
          titulo={`${tela.tipo === 'bandeiras' ? TEXTOS.treinoBandeiras : TEXTOS.treinoCapitais} · ${TEXTOS.gruposRegiao[tela.grupo - 1]}`}
          onVoltar={() => setTela(tela.pai ?? { tipo: tela.tipo })}
        />
      )}


      {tela.tipo === 'dominioAmerica' && (
        <DominioAmerica key={`${tela.regiao}-${tela.modo}`} regiao={tela.regiao} alcance={tela.modo} inicial={tela.inicial} paises={dados.paises ?? []} onVoltar={() => setTela(tela.pai ?? { tipo: 'mapas' })} />
      )}

      {tela.tipo === 'maiores' && <MaioresCidades paises={dados.paises ?? []} onVoltar={() => setTela(tela.pai)} />}

      {tela.tipo === 'perguntas' && <Perguntas onVoltar={() => setTela({ tipo: 'inicio' })} />}

      {tela.tipo === 'diario' && <Diario onVoltar={() => setTela({ tipo: 'inicio' })} />}

      {tela.tipo === 'estatisticas' && <Estatisticas tituloDe={(id) => tituloEstatistica(id, idioma, nomesEstados)} onVoltar={() => setTela({ tipo: tela.doInicio ? 'inicio' : 'configuracoes' })} onJogar={() => setTela({ tipo: 'mapas' })} />}

      {tela.tipo === 'usuarios' && <TelaUsuarios usuarios={usuarios} onMudar={atualizarUsuarios} onVoltar={() => setTela({ tipo: 'configuracoes' })} />}
      {tela.tipo === 'ajuda' && <Ajuda onVoltar={() => setTela({ tipo: 'inicio' })} />}
      {tela.tipo === 'sobre' && <Sobre onVoltar={() => setTela({ tipo: 'configuracoes' })} />}

      {tela.tipo === 'codigos' && <Codigos onVoltar={() => setTela({ tipo: 'configuracoes' })} onFps={() => mudarConfig({ ...config, fpsLiberado: true })} />}

      {tela.tipo === 'extras' && <Extras key={tela.direto ?? 'lista'} paises={dados.paises ?? []} direto={tela.direto} onVoltar={() => setTela(tela.pai ?? { tipo: tela.direto ? 'pesquisa' : 'treino' })} />}

      {tela.tipo === 'estudo' && <Estudo paises={dados.paises ?? []} onVoltar={() => setTela({ tipo: 'inicio' })} />}

      {tela.tipo === 'continente' && (() => {
        const c = CONTINENTES.find((x) => x.nome === tela.nome)!
        const eu: Tela = tela
        return (
          <>
            <CabecalhoTela titulo={nomeRegiao(c.nome)} icone={iconeQuiz(c.quiz.id)} onVoltar={() => setTela(tela.pai)} />
            <p>{TEXTOS.escolhaSubregiao}</p>
            <div className="lista-botoes">
              {botaoQuiz(infoQuiz(c.quiz.id).titulo, () => abrir(c.quiz.id, eu), c.quiz.id)}
              {[...c.subregioes, ...(c.nome === 'Américas' ? QUIZZES_AMERICAS : [])].map((s) => botaoQuiz(nomeRegiao(s.titulo), () => abrir(s.id, eu), s.id))}
            </div>
          </>
        )
      })()}

      {tela.tipo === 'modo' && (() => {
        // Recorde de tempo do quiz: é o limite da contagem regressiva.
        const recordeTempo = lerRecorde(tela.quizId, 'clicar', dificuldade)
        const escolhido: Modo | 'relogio' = tela.escolhido ?? 'clicar'
        return (
        <>
          <CabecalhoTela favorito={tela.quizId} titulo={infoQuiz(tela.quizId).titulo} icone={iconeQuiz(tela.quizId)} onVoltar={() => setTela(tela.pai)} />
          {usuarios.lista.length > 1 && (
            <button type="button" className="jogando-como" onClick={() => { trocarUsuario((usuarios.atual + 1) % usuarios.lista.length); atualizarUsuarios() }}>
              {TEXTOS.jogandoComo}: {usuarios.lista[usuarios.atual]}
            </button>
          )}
          {/* Dificuldade fica nas configurações; aqui só o modo, o recorde dele e o botão de jogar. */}
          <p>{TEXTOS.escolhaModo}</p>
          <div className="lista-botoes modos-linha">
            {modos().map(({ modo, rotulo }) => (
              <button key={modo} type="button" aria-pressed={modo === escolhido} className={modo === escolhido ? 'ativo' : ''} onClick={() => setTela({ ...tela, escolhido: modo })}>
                {rotulo}
              </button>
            ))}
            {/* Só aparece depois de concluir o quiz uma vez: o recorde de tempo vira o limite. */}
            {recordeTempo !== null && (
              <button type="button" aria-pressed={escolhido === 'relogio'} className={escolhido === 'relogio' ? 'ativo' : ''} onClick={() => setTela({ ...tela, escolhido: 'relogio' })}>
                {TEXTOS.contrarrelogio}
              </button>
            )}
          </div>
          <button type="button" className="botao-principal jogar" disabled={escolhido === 'relogio' && recordeTempo === null} onClick={() => setTela({ tipo: 'jogo', quizId: tela.quizId, modo: escolhido, pai: tela.pai })}>
            {TEXTOS.jogar}
          </button>
          {dados.paises && <ListaItens key={tela.quizId} nomes={mapaDoQuiz(tela.quizId, dados).features.map((f) => f.properties.name)} />}
          <Historico quizId={tela.quizId} dificuldade={dificuldade} usuarios={usuarios} modoFixo={escolhido} />
        </>
        )
      })()}

      {tela.tipo === 'jogo' && (() => {
        const info = infoQuiz(tela.quizId)
        const { features, enquadramento, contexto } = mapaDoQuiz(tela.quizId, dados)
        // Só partida concluída conta como recorde; desistir no modo digitar não grava tempo.
        const total = features.length
        // Países alimentam a revisão do dia. No digitar, só os acertos (desistir marcaria o mapa inteiro como erro).
        const aoItem = info.estados ? undefined : (id: string, acertou: boolean) => {
          if (acertou || tela.modo !== 'digitar') registrarResposta(`pais:${id}`, acertou)
        }
        const aoFim = (ms: number, acertos: number, completo: boolean, valeTempo = true, depois = 0) => {
          // A porcentagem vem antes do tempo, então o ranking aceita partida com revelados, com desistência no digitar ou com o tempo esgotado.
          const feito = fracao({ acertos, depois, total })
          if (completo || feito > 0) registrarHistorico(tela.quizId, tela.modo, dificuldade, ms, feito)
          if (tela.modo === 'relogio') {
            // Terminar dentro do recorde também melhora o recorde de tempo.
            if (completo && valeTempo) registrarRecorde(tela.quizId, 'clicar', ms, dificuldade)
            setVersaoRecordes((v) => v + 1)
            return
          }
          if (completo && valeTempo) registrarRecorde(tela.quizId, tela.modo, ms, dificuldade)
          registrarPartida(tela.quizId, tela.modo, { tempoMs: ms, acertos, total, completo, valeTempo })
          setVersaoRecordes((v) => v + 1)
        }
        return (
          <div className="jogo-tela">
            {tela.modo !== 'digitar' ? (
              <ClickGame
                key={`c-${tela.quizId}-${tela.modo}`}
                onSair={() => setTela({ tipo: 'modo', quizId: tela.quizId, pai: tela.pai })}
                limiteMs={tela.modo === 'relogio' ? lerRecorde(tela.quizId, 'clicar', dificuldade) ?? undefined : undefined}
                aoItem={aoItem}
                features={features}
                enquadramento={enquadramento}
                centro={info.centro}
                faixaLat={info.faixaLat}
                contexto={contexto}
                dificuldade={dificuldade}
                onFim={aoFim}
                tituloQuiz={info.titulo}
              />
            ) : (
              <TypeGame
                key={`d-${tela.quizId}`}
                onSair={() => setTela({ tipo: 'modo', quizId: tela.quizId, pai: tela.pai })}
                aoItem={aoItem}
                aliases={info.estados ? APELIDOS_EUA : aliasesDe(idioma)}
                features={features}
                enquadramento={enquadramento}
                centro={info.centro}
                faixaLat={info.faixaLat}
                contexto={contexto}
                dificuldade={dificuldade}
                onFim={aoFim}
                tituloQuiz={info.titulo}
              />
            )}
          </div>
        )
      })()}
      </Suspense>
      {comPainel && (
        <Suspense fallback={null}>
          <PainelLado
            existe={existeQuiz}
            semFavoritos={tela.tipo === 'favoritos'}
            titulo={(id) => tituloEstatistica(id, idioma, nomesEstados)}
            icone={iconeQuiz}
            onQuiz={(id) => abrirQuiz(id, { tipo: 'inicio' })}
            onNivel={() => setTela({ tipo: 'estatisticas', doInicio: true })}
            onDiario={() => setTela({ tipo: 'diario' })}
          />
        </Suspense>
      )}
    </main>
    </Ajustes>
  )
}

// Linha de ajuste: rótulo à esquerda, valor ou controle à direita, sempre da mesma altura.
function Ajuste({ rotulo, valor, onClick, children }: { rotulo: string; valor?: string; onClick?: () => void; children?: ReactNode }) {
  const conteudo = (
    <>
      <span className="ajuste-rotulo">{rotulo}</span>
      <span className="ajuste-valor">
        {valor}
        {(onClick || (children && !valor)) && <span aria-hidden="true"> ›</span>}
        {children}
      </span>
    </>
  )
  return onClick ? (
    <button type="button" className="ajuste" onClick={onClick}>
      {conteudo}
    </button>
  ) : (
    // Sem clique: é o campo de arquivo (Importar), que precisa ser um rótulo para abrir ao tocar.
    <label className="ajuste">{conteudo}</label>
  )
}

// Zera o progresso de um quiz, depois de confirmar: não há como desfazer.
function TelaZerar({ onVoltar }: { onVoltar: () => void }) {
  const [feito, setFeito] = useState('')
  const quizzes = [...QUIZZES_MUNDO, { id: 'estados-eua' }].filter((q) => temProgresso(q.id))
  return (
    <>
      <CabecalhoTela titulo={TEXTOS.zerarQuiz} onVoltar={onVoltar} />
      <p>{TEXTOS.zerarExplica}</p>
      {feito && <p className="dominio-aviso">{feito}</p>}
      {quizzes.length === 0 && !feito && <p className="dominio-aviso">{TEXTOS.semProgresso}</p>}
      <div className="lista-botoes">
        {quizzes.map((q) => {
          const nome = infoQuiz(q.id).titulo
          return (
            <button key={q.id} type="button" onClick={() => window.confirm(TEXTOS.zerarConfirma(nome)) && (zerarQuiz(q.id), setFeito(TEXTOS.zerado(nome)))}>
              {nome}
            </button>
          )
        })}
      </div>
    </>
  )
}
