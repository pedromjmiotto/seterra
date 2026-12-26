import { Reacao } from '../components/Reacao'
import { marcas } from '../components/Marca'
import { caixaEmGraus, maiorParte, partePrincipal, pertoDoQuadro } from '../components/mapaGeometria'
import { geoArea, geoAzimuthalEqualArea, geoBounds, geoCentroid, geoDistance, geoEqualEarth, geoMercator, geoPath } from 'd3-geo'
import { useEffect, useRef, useState, type ReactElement } from 'react'
import { usePintou } from '../components/usePintou'
import { useVoltaNivel } from '../components/voltaAndroid'
import { CabecalhoTela } from '../components/Cabecalho'
import { TelaComPausa, useAndamento } from '../components/TelaComPausa'
import { adiantarMapas, GeoMap, type EstadoRegiao } from '../components/GeoMap'
import BANDEIRAS_ESTADOS from '../data/bandeirasEstados.json'
import BANDEIRAS_REG from '../data/bandeirasRegioes.json'
import { DisputaNoMapa, NotasDisputa } from '../components/NotasDisputa'
import { focar } from '../components/focar'
import { IconeContinente } from '../components/IconeContinente'
import { IconeInicio } from '../components/IconesInicio'
import FICHAS from '../data/fichasPaises.json'
import FISICA from '../data/fisica.json'
import PONTOS from '../data/pontos.json'
import RIOS from '../data/rios.json'
import NOMES_LUGARES from '../data/nomesLugares.json'
import NOMES_SIMBOLOS from '../data/nomesSimbolos.json'
import NOMES_VIAS from '../data/nomesVias.json'
import NOMES_VULCOES from '../data/nomesVulcoes.json'
import LUGARES_NE from '../data/lugares.json'
import ILHAS_CARIBE from '../data/ilhasCaribe.json'
import ILHAS_GREGAS from '../data/ilhasGregas.json'
import ILHAS_PACIFICO from '../data/ilhasPacifico.json'
import VULCOES from '../data/vulcoes.json'
import QUIZ_PAISES from '../data/quizPaises.json'
import INDEPENDENCIA from '../data/independencia.json'
import FUSOS from '../data/fusosPaises.json'
import MOEDAS_CURTAS from '../data/moedasCurtas.json'
import RELIGIAO from '../data/religiaoMajoritaria.json'
import IDIOMAS_PAISES from '../data/paisesIdiomas.json'
import CENTROS from '../data/centrosLugares.json'
import CIDADES from '../data/maioresCidades.json'
import NOMES_LOCAIS from '../data/nomesLocais.json'
import ESTADOS_DO_QUIZ from '../data/estadosDoQuiz.json'
import LINHAS from '../data/linhasImaginarias.json'
import VIZINHOS_ALVO from '../data/vizinhosAlvo.json'
import { normalizar } from '../game/typeMode'
import LOTE3 from '../data/lote3.json'
import NOMES_LINGUAS from '../data/nomesLinguas.json'
import NOMES_MOEDAS from '../data/nomesMoedas.json'
import NOMES_PICOS from '../data/nomesPicos.json'
import MEMORIA from '../data/lote3Memoria.json'
import PAISES_FONTE from '../data/paisesFonte.json'
import type { Item } from '../data/geo'
import { comForma } from '../data/emTexto'
import { nomeEstadoAmerica, paisDoEstado } from '../data/nomesEstadosAmerica'
import { nomeDoPais, nomesCapitais } from '../data/nomesPaises'
import { nomeRegiao } from '../data/nomesRegioes'
import { BANDEIRAS, PAISES, type Pais } from '../data/paises'
import { embaralhar, repetir } from '../game/perguntas'
import { tocar } from '../game/som'
import { IDIOMA, LOCALE_NUMEROS, TEXTOS, textoDe, textoDeItem } from '../textos'
import { Erros } from '../perguntas/Erros'
import '../perguntas/Perguntas.css'
import { entrega } from './entrega'
import { GOVERNOS, governoDe } from './governo'
import { mapaDosMembros } from './mapaDosMembros'
import { TIPOS, type Tipo } from './tipos'
import { registrarRodada } from '../game/rodada'
import { adiantarRelevo, CORTE, soltarRelevos, Terra } from './Terra'
import { distancias, perguntaVizinho, sortearDistintos, sortearRota, type Vizinhos } from './logica'

const RODADA = 10
// O mapa usa a altura que sobra, até a largura dos botões: os 400 px são o resto da tela, com o botão "Próxima", e 1,3636 é a forma do quadro (300 x 220).
const ESTILO_MAPA = { width: '100%', maxWidth: 'max(420px, (100vh - 400px) * 1.3636)', background: 'var(--mar)' }
export { TIPOS, type Tipo }
// Quizzes com tela própria, fora da lista de perguntas.
const PROPRIOS = ['rota', 'ordem', 'ordemArea', 'membroUE', 'membroMercosul', 'membroOPEP', 'fronteiraBR', 'fronteiraCN', 'fronteiraRU', 'fronteiraIN', 'fronteiraDE', 'linhaEquador', 'linhaCancer', 'linhaCapricornio', 'linhaGreenwich'] as const
// Agrupa os quizzes da lista por assunto (ver src/extras/grupos.test.ts).
export const GRUPOS = {
  mapas: ['vizinhos', 'porVizinhos', 'naoVizinho', 'capitalPerto', 'capitalNorte', 'distanciaCapitais', 'hemisferioCapital', 'paisDaCidade', 'paisDoEstado', 'lugarIntruso', 'fronteirasCaminho', 'nomear', 'rota', 'linhaEquador', 'linhaCancer', 'linhaCapricornio', 'linhaGreenwich', 'fronteiras', 'semSaida', 'fronteiraBR', 'fronteiraCN', 'fronteiraRU', 'fronteiraIN', 'fronteiraDE', 'membroUE', 'membroMercosul', 'membroOPEP'],
  fisica: ['rios', 'montanhas', 'cordilheiras', 'montanhaAlta', 'picoContinente', 'desertos', 'mares', 'lagos', 'penisulas', 'golfos', 'ilhasCaribe', 'ilhasPacifico', 'ilhasIndonesia', 'ilhasGregas', 'vulcoes', 'vulcoesAtivos', 'canalPais', 'estreitos', 'ferrovias', 'fusos'],
  paises: ['maior', 'cidadeMaior', 'maiorArea', 'vezesCabe', 'densidade', 'maisAoNorte', 'continentePais', 'ordem', 'ordemArea', 'governo', 'anoCriacao', 'anoIndependencia', 'independenteAntes', 'dominio', 'codigoTelefone', 'codigoIso', 'numVizinhos', 'orgs', 'moedas', 'mesmaMoeda', 'idiomas', 'idiomaPor', 'idiomaFra', 'idiomaAra', 'idiomaSpa', 'doisIdiomas', 'maisDeTresIdiomas', 'religiao'],
  cultura: ['nomeLocal', 'pontos', 'pontosFamosos', 'sitiosPatrimonio', 'pratoTipico', 'animalSimbolo', 'esportes', 'instrumentos', 'dancas'],
  historico: ['moedaAntiga', 'nomesAntigos', 'mudouNome', 'fronteirasMudaram', 'extintos'],
} as const satisfies Record<string, readonly Tipo[]>

const ALVO_FRONTEIRA: Record<string, 'BR' | 'CN' | 'RU' | 'IN' | 'DE'> = { fronteiraBR: 'BR', fronteiraCN: 'CN', fronteiraRU: 'RU', fronteiraIN: 'IN', fronteiraDE: 'DE' }

const LINHA_DE = { linhaEquador: 'equador', linhaCancer: 'cancer', linhaCapricornio: 'capricornio', linhaGreenwich: 'greenwich' } as const
// Fora do toque: a linha só passa entre as ilhas (Kiribati, Maldivas), num ilhéu que a fonte não traz (São Tomé) ou em terra disputada (Marrocos).
const LINHA_DISCUTIVEL: Partial<Record<Tipo, string[]>> = { linhaEquador: ['KI', 'MV', 'ST'], linhaCancer: ['MA'] }

const POR_CODIGO = new Map(PAISES.map((p) => [p.alpha2, p]))
const ficha = FICHAS as unknown as Record<string, { vizinhos?: string[]; populacao?: number | null }>
// Só fronteiras entre países que o app tem.
const VIZINHOS: Vizinhos = Object.fromEntries(PAISES.map((p) => [p.alpha2, (ficha[p.alpha2]?.vizinhos ?? []).filter((a) => POR_CODIGO.has(a))]))
const nome = (a: string) => nomeDoPais(a, POR_CODIGO.get(a)!.nome)
// Nem toda lista tem nome no idioma do app: confere também em português e inglês.
const entregaPais = (texto: string, a: string) => entrega(texto, [nome(a), POR_CODIGO.get(a)!.nome, nomeDoPais(a, '', 'en')])
const doContinente = (c: string) => PAISES.filter((p) => p.continente === c).map((p) => p.alpha2)

interface Opcao {
  id: string
  rotulo: string
}
interface Pergunta {
  texto: string
  opcoes: Opcao[]
  ordemFixa?: true
  certo: string
  // Países de que a pergunta trata, para as notas de disputa; sem isto, vale a resposta certa.
  sobre?: string[]
  detalhe?: string
  marcado?: string
  lugar?: Item
  imagem?: string
}

const IMAGENS = import.meta.glob<string>('../assets/bandeiras-estados/*.png', { eager: true, query: '?url', import: 'default' })
const IMAGENS_REG = import.meta.glob<string>('../assets/bandeiras-regioes/*.png', { eager: true, query: '?url', import: 'default' })
// Os outros países: um arquivo de bandeiras por país, trazido só quando ele é escolhido (scripts/dados/build-bandeiras-paises.mjs).
const PACOTES = Object.fromEntries(Object.entries(import.meta.glob<Record<string, string>>('../data/bandeirasPaises/*.json', { import: 'default' })).map(([arquivo, trazer]) => [arquivo.slice(-7, -5), trazer]))
const bandeirasDe = new Map<string, Record<string, string>>()
export async function trazerBandeiras(pais: string) {
  if (pais in PACOTES && !bandeirasDe.has(pais)) bandeirasDe.set(pais, await PACOTES[pais]())
}
const ESTADOS = BANDEIRAS_ESTADOS as Record<string, { pt: string; en: string; es: string }>
// Bandeiras de estados, províncias e regiões: quiz à parte, aberto pela aba de bandeiras.
// Têm código US-, mas não são estados; a bandeira de US-UM é a própria bandeira dos EUA.
const TERRITORIOS_EUA = ['US-AS', 'US-GU', 'US-MP', 'US-PR', 'US-UM', 'US-VI']
// Bandeiras que trazem o próprio nome legível a 240 px, o tamanho da pergunta: entregam a resposta. Continuam como opção errada.
export const BANDEIRA_COM_NOME = [...['AR', 'CA', 'FL', 'IA', 'ID', 'IL', 'IN', 'KS', 'KY', 'ME', 'MT', 'ND', 'NE', 'NH', 'NV', 'OK', 'OR', 'SD', 'VA', 'WA', 'WI', 'WV'].map((e) => `US-${e}`), 'BR-PR', 'Q1263', 'Q1282', 'Q1443', 'Q1458']
type TipoEscolha = Exclude<Tipo, (typeof PROPRIOS)[number]> | 'bandeirasEstados'
const anoIndependencia = (a: string) => { const d = (INDEPENDENCIA as Record<string, { data?: string | null }>)[a]?.data; return d ? Number(d.slice(0, 4)) : null }
const pais = (a: string): Opcao => ({ id: a, rotulo: nome(a) })

// Moedas e idiomas oficiais confirmados de cada país, com o nome no idioma do app. Em arquivo: o navegador não traz todos (hauçá e iorubá saíam em português).
function codigosDe(campo: 'currencies' | 'languages'): Map<string, Opcao[]> {
  const nomes = (campo === 'currencies' ? NOMES_MOEDAS : NOMES_LINGUAS) as Record<string, Record<string, string>>
  const lista = campo === 'languages'
    ? IDIOMAS_PAISES.map((p) => ({ cca2: p.cca2, codigos: p.idiomas }))
    : (PAISES_FONTE as unknown as { cca2: string; currencies: object }[]).map((p) => ({ cca2: p.cca2, codigos: Object.keys(p.currencies) }))
  return new Map(
    lista
      .filter((p) => POR_CODIGO.has(p.cca2))
      .map((p) => [p.cca2, p.codigos.flatMap((c) => {
        const rotulo = nomes[c]?.[IDIOMA]
        return rotulo ? [{ id: c, rotulo }] : []
      })]),
  )
}

// Certa mais três erradas, sem repetir e sem outra que também estaria certa.
function quatro(certa: Opcao, todas: Opcao[], tambemCertas: Opcao[] = []): Opcao[] {
  const fora = new Set([certa, ...tambemCertas].map((o) => o.rotulo))
  const erradas = [...new Map(embaralhar(todas).filter((o) => !fora.has(o.rotulo)).map((o) => [o.rotulo, o])).values()].slice(0, 3)
  return embaralhar([certa, ...erradas])
}

// Códigos que começam igual ao certo: para o Brasil, só o BR entre ZW, KH e TL entregava a resposta.
// Com menos de três parecidos (+7, por exemplo), servem todos.
function codigosParecidos(certo: string, todos: Opcao[]): Opcao[] {
  const comeco = certo.replace(/^\W/, '')[0]
  const iguais = todos.filter((o) => o.rotulo.replace(/^\W/, '')[0] === comeco)
  return new Set(iguais.map((o) => o.rotulo)).size >= 4 ? iguais : todos
}

// Opções de ano em ordem cronológica, mais fáceis de comparar do que embaralhadas.
const emOrdemDeAno = (o: Opcao[]) => [...o].sort((x, y) => Number(x.id) - Number(y.id))

// Certo e três anos entre os 10 mais próximos, a pelo menos 3 de distância. `outraData`: outro marco do mesmo país (Lituânia: 1918 e 1990), que também seria defensável.
function opcoesDeAno(certo: number, anos: number[], outraData?: number | null): Opcao[] {
  const ano = (n: number) => ({ id: String(n), rotulo: String(n) })
  const longe = (n: number) => Math.abs(n - certo)
  const erradas = [...new Set(anos)].filter((n) => longe(n) >= 3 && n !== outraData).sort((a, b) => longe(a) - longe(b)).slice(0, 10)
  return emOrdemDeAno(quatro(ano(certo), erradas.map(ano)))
}

// Nome das listas de memória no idioma do app.
const nomeVia = (pt: string) => textoDe({ pt, ...(NOMES_VIAS as Record<string, object>)[pt] })
const nomeVulcao = (v: { id: string; nome: string }) => textoDe({ en: v.nome, ...(NOMES_VULCOES as Record<string, object>)[v.id] })
const nomeSimbolo = (pt: string) => textoDe({ pt, ...(NOMES_SIMBOLOS as Record<string, object>)[pt] })

// Numa rodada, no máximo dois do mesmo país: a Indonésia tem 68 vulcões.
function atePares<X>(lista: X[], paisDe: (x: X) => string, max = 2): X[] {
  const usados: Record<string, number> = {}
  return lista.filter((x) => (usados[paisDe(x)] = (usados[paisDe(x)] ?? 0) + 1) <= max)
}

// O mesmo prato ou animal com outro nome: um não serve de opção errada para o outro.
const SINONIMOS = [['Pilaf', 'Plov', 'Kabuli'], ['Ugali', 'Nshima', 'Nsima', 'Sadza', 'Sishwala', 'Papa'], ['Asado', 'Assado'], ['Kabsa', 'Machboos'], ['Camelo', 'Dromedário'], ['Torogoz', 'Udu'], ['Leopardo', 'Pantera'], ['Frango', 'Maafe', 'Domoda'], ['Fungie', 'Pepperpot'], ['Bwiro', 'Fruta'], ['Mandioca', 'Pudim']]
function parecidos(a: string, b: string): boolean {
  // Primeira palavra igual também conta: Águia e Águia-real, Lobo e Lobo-cinzento.
  const [x, y] = [a, b].map((s) => s.split(/[\s-]/)[0])
  return x === y || SINONIMOS.some((g) => g.includes(x) && g.includes(y))
}

// Rios e pontos turísticos: nomes nos outros idiomas (Wikidata), pelo código do lugar.
const comNomes = <X extends { id: string }>(lista: X[]) => lista.map((x) => ({ ...x, ...(NOMES_LUGARES as Record<string, object>)[x.id] }))

// As caixas (oeste-sul, leste-norte) de dois lugares se cruzam? A longitude dá a volta no 180°.
function caixasCruzam([a0, a1]: [[number, number], [number, number]], [b0, b1]: [[number, number], [number, number]]) {
  const leste = (de: number, ate: number) => (ate - de + 360) % 360
  return a0[1] <= b1[1] && b0[1] <= a1[1] && (leste(a0[0], b0[0]) <= leste(a0[0], a1[0]) || leste(b0[0], a0[0]) <= leste(b0[0], b1[0]))
}

// Lugares com forma no mapa: rios e relevo do projeto, e lagos, ilhas etc. do Natural Earth.
export const LUGARES = { rios: comNomes(RIOS), montanhas: FISICA.montanhas, desertos: FISICA.desertos, mares: FISICA.mares, ...LUGARES_NE, ilhasCaribe: ILHAS_CARIBE, ilhasPacifico: ILHAS_PACIFICO, ilhasGregas: ILHAS_GREGAS } as unknown as Record<string, { id: string; pt: string; en: string; es: string; raro?: true; geometry: Item['geometry'] }[]>
for (const lista of Object.values(LUGARES)) comForma(lista)
// Centro de cada lugar, pronto em arquivo (rodadas.test.ts confere com o D3): medir todos ao abrir o quiz parava a tela.
export const centroDoLugar = (tipo: string, id: string) => (CENTROS as unknown as Record<string, Record<string, [number, number]>>)[tipo][id]

// Pares que fazem fronteira ou não, conforme quem conta a terra disputada (Caxemira e Saara Ocidental).
const FRONTEIRA_DISPUTADA = new Set(['AF,IN', 'MA,MR'])
// Só para contar fronteiras por terra. Kosovo, Palestina e Saara Ocidental mudam a conta conforme quem conta; a Indonésia e as vizinhas dela só se ligam ao resto por mar.
const COM_DISCUTIVEIS: Vizinhos = { ...VIZINHOS, AF: [...VIZINHOS.AF, 'IN'], IN: [...VIZINHOS.IN, 'AF'], MA: [...VIZINHOS.MA, 'MR'], MR: [...VIZINHOS.MR, 'MA'] }
const DISCUTIVEIS = ['XK', 'PS', 'EH', 'ID', 'TL', 'PG', 'BN']
// Fronteira só de um pedaço separado do país: Ceuta e Melilla, Kaliningrado, Nakhchivan e Cabinda.
const SO_DO_PEDACO = ['ES,MA', 'PL,RU', 'LT,RU', 'AZ,TR', 'AO,CG']
const SEM_DISCUTIVEIS: Vizinhos = Object.fromEntries(Object.entries(VIZINHOS).filter(([a]) => !DISCUTIVEIS.includes(a)).map(([a, v]) => [a, v.filter((b) => !DISCUTIVEIS.includes(b) && !SO_DO_PEDACO.includes([a, b].sort().join()))]))
const POSICAO_CAPITAL = new Map(PAISES.flatMap((p) => (p.posicao ? [[p.alpha2, p.posicao] as const] : [])))

// A pergunta não trata do território do país: a nota das Ilhas Kurilas não ajuda em "Osaka".
const SEM_NOTAS = new Set<string>(['capitalNorte', 'distanciaCapitais', 'paisDaCidade', 'cidadeMaior', 'paisDoEstado', 'nomeLocal', 'hemisferioCapital', 'lugarIntruso', 'mesmaMoeda', 'independenteAntes'])
const nomeCidade = (c: { nomes: object }) => { const n = c.nomes as Partial<Record<typeof IDIOMA, string>>; return n[IDIOMA] ?? n.en! }
const NOME_LOCAL = NOMES_LOCAIS as Record<string, { nome: string }>
// Três países para errar: da mesma sub-região e, se faltar, do mesmo continente.
const paisesPerto = ({ alpha2, subregiao, continente }: Pais) => {
  const outros = embaralhar(PAISES.filter((p) => p.alpha2 !== alpha2 && p.continente === continente))
  return outros.sort((x, y) => Number(y.subregiao === subregiao) - Number(x.subregiao === subregiao)).slice(0, 3).map((p) => pais(p.alpha2))
}

// Jerusalém é disputada: um lugar de um dos dois nunca traz o outro como opção errada.
const JERUSALEM = ['IL', 'PS']

// Rodada de Sim ou Não equilibrada: de 4 a 6 "Sim". No sorteio livre quase tudo era "Não", e responder sempre "Não" bastava.
function simOuNao<T extends { cca2: string }>(lista: T[], eSim: (x: T) => boolean, texto: (x: T) => string) {
  const Q = TEXTOS.extras.quizPaises
  const opcoes = [{ id: 'sim', rotulo: Q.sim }, { id: 'nao', rotulo: Q.nao }]
  const sins = embaralhar(lista.filter(eSim)).slice(0, 4 + Math.floor(Math.random() * 3))
  const naos = embaralhar(lista.filter((x) => !eSim(x))).slice(0, RODADA - sins.length)
  return embaralhar([...sins, ...naos]).map((x) => ({ texto: texto(x), sobre: [x.cca2], opcoes, ordemFixa: true as const, certo: eSim(x) ? 'sim' : 'nao' }))
}

// Sorteia países e monta só as perguntas da rodada: montar as de todos parava o celular por mais de 0,1 s.
function primeiras<T>(lista: T[], fazer: (p: T) => Pergunta | null): Pergunta[] {
  const prontas: Pergunta[] = []
  for (const p of embaralhar(lista)) {
    if (prontas.length === RODADA) break
    const pergunta = fazer(p)
    if (pergunta) prontas.push(pergunta)
  }
  return prontas
}

// Um dos 12 primeiros da lista que ainda não apareceu na rodada; se todos já apareceram, repete.
function rivalLivre(lista: Pais[], usados: Set<string>): string {
  const livres = lista.filter((p) => !usados.has(p.alpha2))
  const rival = embaralhar((livres.length ? livres : lista).slice(0, 12))[0].alpha2
  usados.add(rival)
  return rival
}

// Área em km² de countries.json. Fora: Saara Ocidental, Marrocos e Chipre, cuja área depende de quem conta o território disputado.
const AREAS = new Map((PAISES_FONTE as unknown as { cca2: string; area: number }[]).filter((p) => POR_CODIGO.has(p.cca2) && p.area > 0 && !['EH', 'MA', 'CY'].includes(p.cca2)).map((p) => [p.cca2, p.area]))
const POPULACOES = new Map(PAISES.flatMap((p) => { const n = ficha[p.alpha2]?.populacao; return n ? [[p.alpha2, n] as const] : [] }))
// Habitantes por km², dos dois anteriores. O Vaticano fica de fora: 0,4 km² arredondado mudaria a conta.
const DENSIDADES = new Map([...POPULACOES].flatMap(([a, n]) => { const area = AREAS.get(a); return area && a !== 'VA' ? [[a, n / area] as const] : [] }))

// Par para "qual tem mais": mesmo continente, diferença mínima de 10% ou a pedida (resposta não discutível) e entre os 12 de valor mais próximo (não óbvia).
function rivalProximo(alvo: Pais, candidatos: Pais[], valor: (a: string) => number, usados: Set<string>, minimo = 1.1): string {
  const razao = (c: string) => Math.max(valor(alvo.alpha2), valor(c)) / Math.min(valor(alvo.alpha2), valor(c))
  const perto = candidatos
    .filter((p) => p.continente === alvo.continente && razao(p.alpha2) >= minimo)
    .sort((x, y) => razao(x.alpha2) - razao(y.alpha2))
  return rivalLivre(perto, usados)
}

// "Qual tem mais": cada país é a resposta uma vez só, e as erradas saem dos 12 de valor mais próximo.
// Diferença de pelo menos 2 (ou errada com só 1): a conta de fusos muda com o horário de verão, e a de vizinhos, com fronteiras em disputa.
function quemTemMais(lista: { a: string; n: number }[], minimo: number, texto: string): Pergunta[] {
  return embaralhar(lista.filter((p) => p.n >= minimo)).slice(0, RODADA).map((certo) => {
    const erradas = embaralhar(lista.filter((p) => p.n < certo.n && (p.n === 1 || p.n <= certo.n - 2))).sort((x, y) => y.n - x.n).slice(0, 12)
    return { texto, opcoes: quatro(pais(certo.a), erradas.map((p) => pais(p.a))), certo: certo.a }
  })
}

// `so`: código do país, nas bandeiras de estados.
export function montar(tipo: TipoEscolha, formas: Map<string, Item>, so?: string): Pergunta[] {
  const T = TEXTOS.extras
  if (tipo in LUGARES) {
    // Ilhas e lagos ficam perto uns dos outros, mas não se sobrepõem: ali todos servem. No mapa aberto do Pacífico, ilhas coladas viram o mesmo ponto.
    const separadas = tipo === 'lagos' || (tipo.startsWith('ilhas') && tipo !== 'ilhasPacifico')
    const itens = LUGARES[tipo].filter((x) => !x.raro).map((x) => ({ id: x.id, rotulo: textoDeItem(x), oceano: x.en.endsWith(' Ocean'), lugar: { type: 'Feature', id: x.id, properties: { name: textoDeItem(x) }, geometry: x.geometry } as unknown as Item })).map((x) => ({ ...x, centro: centroDoLugar(tipo, x.id) }))
    // Lugar vizinho, contido no certo ou que o contém (Cordilheira Branca nos Andes) não entra como opção errada.
    type Lugar = (typeof itens)[number]
    // A caixa de um rio longo é uma conta demorada: só a dos lugares próximos é feita, uma vez.
    const caixas = new Map<string, ReturnType<typeof geoBounds>>()
    const caixa = (x: Lugar) => {
      const c = caixas.get(x.id) ?? geoBounds(x.lugar)
      caixas.set(x.id, c)
      return c
    }
    const perto = (a: Lugar, b: Lugar) => !separadas && (geoDistance(a.centro, b.centro) < 0.15 || caixasCruzam(caixa(a), caixa(b)))
    // Erradas: três dos 12 mais próximos. Sorteadas do mundo inteiro, bastava descartar as de outro continente.
    // Oceano só disputa com oceano, mesmo vizinho: entre mares, a palavra "Oceano" entregava a resposta.
    const rivais = (x: Lugar) => {
      const achados: Lugar[] = []
      for (const { o } of itens.map((o) => ({ o, d: geoDistance(o.centro, x.centro) })).sort((a, b) => a.d - b.d)) {
        if (o.rotulo !== x.rotulo && (x.oceano ? o.oceano : !perto(o, x))) achados.push(o)
        if (achados.length === 12) break
      }
      return achados
    }
    return embaralhar(itens).slice(0, RODADA).map((x) => {
      // As opções de cada pergunta só quando ela aparece: medir os rios e mares das dez de uma vez parava a tela por 0,1 s num celular lento.
      let opcoes: Opcao[] | undefined
      return { texto: T.qualLugar[tipo as keyof typeof T.qualLugar], get opcoes() { return (opcoes ??= quatro(x, rivais(x))) }, certo: x.id, lugar: x.lugar }
    })
  }
  if (tipo === 'moedas' || tipo === 'idiomas') {
    // "Metical moçambicano" entregava o país: a moeda de um país só aparece sem o gentílico ("Metical").
    const curtas = MOEDAS_CURTAS as Record<string, { tipo: string; nomes: Record<string, string> }>
    const porPais = tipo === 'idiomas' ? codigosDe('languages') : new Map([...codigosDe('currencies')].map(([a, o]) => [a, o.map((x) => ({ ...x, rotulo: curtas[x.id]?.nomes[IDIOMA] ?? x.rotulo }))]))
    // "Peso chileno" para o Chile não é pergunta: só entra moeda ou idioma que não traz o nome do país.
    // País com mais de uma moeda fica fora: a secundária viraria resposta (rand para Essuatíni).
    // Idioma que só uma fonte traz não entra como opção errada.
    const duvida = new Map(IDIOMAS_PAISES.map((p) => [p.cca2, p.duvida]))
    // O nome em inglês pega o gentílico em qualquer idioma: "japonês" não começa como "Japão", mas "Japanese" é o gentílico de Japan.
    const gentilico = new Map((PAISES_FONTE as unknown as { cca2: string; demonyms: { eng?: { m: string } } }[]).map((p) => [p.cca2, p.demonyms.eng?.m ?? '']))
    const emIngles = (tipo === 'moedas' ? NOMES_MOEDAS : NOMES_LINGUAS) as Record<string, Record<string, string>>
    // Moeda já sem gentílico, ou de vários países, não passa por essa regra.
    const conferir = (id: string) => tipo === 'idiomas' || (!!curtas[id]?.nomes.en && !curtas[id].nomes[IDIOMA])
    // Nos dois sentidos: "Uzbek" é o começo de "Uzbekistan".
    const entregaEmIngles = (id: string, a: string) => {
      const item = emIngles[id]?.en ?? ''
      return conferir(id) && (entrega(item, [nomeDoPais(a, '', 'en'), gentilico.get(a)!]) || entrega(nomeDoPais(a, '', 'en'), [item]))
    }
    const semDica = (a: string, o: Opcao[]) => {
      const livres = o.filter((x) => !entregaPais(x.rotulo, a) && !entregaEmIngles(x.id, a))
      return tipo === 'moedas' && o.length > 1 ? [] : livres
    }
    // Opções erradas: só o que é resposta de algum país, para a certa (Euro) não ser a única sem gentílico.
    const todas = [...porPais].flatMap(([a, o]) => semDica(a, o))
    return embaralhar([...porPais].filter(([a, o]) => semDica(a, o).length))
      .slice(0, RODADA)
      .map(([a, certas]) => {
        const certa = embaralhar(semDica(a, certas))[0]
        return { texto: tipo === 'moedas' ? T.qualMoeda(nome(a)) : T.qualIdioma(nome(a)), sobre: [a], opcoes: quatro(certa, todas.filter((o) => (tipo === 'moedas' ? curtas[o.id]?.tipo !== curtas[certa.id]?.tipo : !duvida.get(a)!.includes(o.id))), certas), certo: certa.id }
      })
  }
  // Dados de quizPaises.json (Wikidata CC0 e countries.json). Forma de governo, ano de criação, organizações e sem saída para o mar.
  const Q = T.quizPaises
  const validosQP = QUIZ_PAISES.filter((p) => POR_CODIGO.has(p.cca2))
  if (tipo === 'governo') {
    // Só países cujos valores apontam para uma única categoria (ver governo.ts).
    const validos = validosQP.flatMap((p) => { const g = governoDe(p.cca2, p.governo); return g ? [{ a: p.cca2, g }] : [] })
    const opcoes = GOVERNOS.map((g) => ({ id: g, rotulo: Q.governos[g] }))
    return embaralhar(validos).slice(0, RODADA).map((p) => ({ texto: Q.governo(nome(p.a)), sobre: [p.a], opcoes, ordemFixa: true, certo: p.g }))
  }
  if (tipo === 'anoCriacao') {
    // Só quando a Wikidata e a lista de independência dão o mesmo ano: sozinha, ela às vezes traz outro marco (Kuwait 1991, Afeganistão 2021).
    const validos = validosQP.flatMap((p) => (p.inicio && p.inicio >= 1800 && anoIndependencia(p.cca2) === p.inicio ? [{ cca2: p.cca2, inicio: p.inicio }] : []))
    const anos = validos.map((p) => p.inicio)
    return embaralhar(validos).slice(0, RODADA).map((p) => ({ texto: Q.ano(nome(p.cca2)), sobre: [p.cca2], opcoes: opcoesDeAno(p.inicio, anos), ordemFixa: true, certo: String(p.inicio) }))
  }
  // Data de independência (src/data/independencia.json, conhecimento do modelo, marcado para revisão). Só países sem observação.
  if (tipo === 'dominio') {
    // Domínio de internet de cada país (campo tld de countries.json); só os de 2 letras, sem os de alfabeto próprio.
    const dominios = (PAISES_FONTE as unknown as { cca2: string; tld: string[] }[]).flatMap((p) => (POR_CODIGO.has(p.cca2) && /^\.[a-z]{2}$/.test(p.tld[0] ?? '') ? [{ a: p.cca2, d: p.tld[0] }] : []))
    const todos = dominios.map((p) => ({ id: p.d, rotulo: p.d }))
    return embaralhar(dominios).slice(0, RODADA).map((p) => ({ texto: Q.dominio(nome(p.a)), sobre: [p.a], opcoes: quatro({ id: p.d, rotulo: p.d }, codigosParecidos(p.d, todos)), certo: p.d }))
  }
  if (tipo === 'maiorArea' || tipo === 'densidade') {
    // O par sai de rivalProximo, com 15%: Svalbard ou o Kosovo não podem mudar a resposta. Na densidade, 30%: população e área vêm de fontes diferentes.
    const [valores, texto, unidade, minimo] = tipo === 'maiorArea' ? [AREAS, T.quemTemMaisArea, ' km²', 1.15] as const : [DENSIDADES, T.quemTemMaisDensidade, '/km²', 1.3] as const
    const numero = (c: string) => valores.get(c)!.toLocaleString(LOCALE_NUMEROS, tipo === 'densidade' ? { maximumFractionDigits: valores.get(c)! < 10 ? 1 : 0 } : undefined)
    const candidatos = PAISES.filter((p) => valores.has(p.alpha2))
    const alvos = embaralhar(candidatos).slice(0, RODADA)
    const usados = new Set(alvos.map((p) => p.alpha2))
    return alvos.map((alvo) => {
      const a = alvo.alpha2
      const outro = rivalProximo(alvo, candidatos, (c) => valores.get(c)!, usados, minimo)
      return { texto, sobre: [a, outro], opcoes: embaralhar([a, outro]).map(pais), certo: valores.get(a)! > valores.get(outro)! ? a : outro, detalhe: [a, outro].map((c) => `${nome(c)}: ${numero(c)}${unidade}`).join(' · ') }
    })
  }
  if (tipo === 'maisAoNorte') {
    // Latitude do ponto de referência de countries.json (latlng). Só pares do mesmo continente com pelo menos 5° de diferença.
    const lat = new Map((PAISES_FONTE as unknown as { cca2: string; latlng: number[] }[]).filter((p) => POR_CODIGO.has(p.cca2) && p.latlng?.length === 2).map((p) => [p.cca2, p.latlng[0]]))
    const candidatos = PAISES.filter((p) => lat.has(p.alpha2))
    const alvos = embaralhar(candidatos).slice(0, RODADA)
    const usados = new Set(alvos.map((p) => p.alpha2))
    return alvos.map((alvo) => {
      const a = alvo.alpha2
      const outro = rivalLivre(embaralhar(candidatos.filter((p) => p.continente === alvo.continente && Math.abs(lat.get(a)! - lat.get(p.alpha2)!) >= 5)), usados)
      return { texto: T.quemMaisNorte, sobre: [a, outro], opcoes: embaralhar([a, outro]).map(pais), certo: lat.get(a)! > lat.get(outro)! ? a : outro, detalhe: [a, outro].map((c) => `${nome(c)}: ${lat.get(c)!.toLocaleString(LOCALE_NUMEROS, { maximumFractionDigits: 1 })}°`).join(' · ') }
    })
  }
  if (tipo === 'continentePais') {
    // Continente de cada país nos dados do projeto; as opções são os cinco continentes, no idioma do app.
    const regioes = TEXTOS.regioes as Record<string, string>
    const continentes = ['Américas', 'Europa', 'África', 'Ásia', 'Oceania'].map((c) => ({ id: c, rotulo: regioes[c] ?? c }))
    return embaralhar(PAISES.filter((p) => !entregaPais(regioes[p.continente] ?? p.continente, p.alpha2))).slice(0, RODADA).map((p) => ({ texto: Q.continentePais(nome(p.alpha2)), sobre: [p.alpha2], opcoes: continentes, ordemFixa: true, certo: p.continente }))
  }
  if (tipo === 'codigoIso') {
    // Código ISO 3166-1 alfa-2 (cca2 de countries.json). Kosovo (XK) não tem código ISO oficial; por isso não é cobrado como pergunta nem opção.
    const oficiais = PAISES.filter((p) => p.alpha2 !== 'XK')
    const todos = oficiais.map((p) => ({ id: p.alpha2, rotulo: p.alpha2 }))
    return embaralhar(oficiais).slice(0, RODADA).map((p) => ({ texto: Q.codigoIso(nome(p.alpha2)), sobre: [p.alpha2], opcoes: quatro({ id: p.alpha2, rotulo: p.alpha2 }, codigosParecidos(p.alpha2, todos)), certo: p.alpha2 }))
  }
  if (tipo === 'numVizinhos') {
    // Fora: Brasil, Suriname, França e Espanha, cuja conta muda com a Guiana Francesa ou Gibraltar, que não são países do app.
    const contagens = PAISES.filter((p) => !['BR', 'SR', 'FR', 'ES'].includes(p.alpha2)).map((p) => ({ a: p.alpha2, n: String(VIZINHOS[p.alpha2].length) }))
    const todas = [...new Set(contagens.map((c) => c.n))].map((n) => ({ id: n, rotulo: n }))
    return embaralhar(contagens).slice(0, RODADA).map((c) => ({ texto: Q.quantosVizinhos(nome(c.a)), sobre: [c.a], opcoes: emOrdemDeAno(quatro({ id: c.n, rotulo: c.n }, todas)), ordemFixa: true, certo: c.n }))
  }
  if (tipo === 'codigoTelefone') {
    // Código de discagem (campo idd de countries.json): raiz + sufixo quando o país tem um só (+1876 Jamaica); senão só a raiz (+1, +7).
    // Fora: Vaticano e Saara Ocidental, com dois números na fonte e raiz (+3, +2) que não é código de ninguém.
    const codigos = (PAISES_FONTE as unknown as { cca2: string; idd: { root?: string; suffixes?: string[] } }[]).flatMap((p) => {
      if (!POR_CODIGO.has(p.cca2) || !p.idd?.root || ['VA', 'EH'].includes(p.cca2)) return []
      return [{ a: p.cca2, d: p.idd.root + (p.idd.suffixes?.length === 1 ? p.idd.suffixes[0] : '') }]
    })
    const todos = codigos.map((p) => ({ id: p.d, rotulo: p.d }))
    return embaralhar(codigos).slice(0, RODADA).map((p) => ({ texto: Q.codigoTelefone(nome(p.a)), sobre: [p.a], opcoes: quatro({ id: p.d, rotulo: p.d }, codigosParecidos(p.d, todos)), certo: p.d }))
  }
  if (tipo === 'anoIndependencia') {
    const validos = Object.entries(INDEPENDENCIA).flatMap(([a, x]) => (x.data && !x.nota && POR_CODIGO.has(a) ? [{ a, ano: anoIndependencia(a)! }] : []))
    const anos = validos.map((p) => p.ano)
    const criacao = new Map(validosQP.map((p) => [p.cca2, p.inicio]))
    return embaralhar(validos).slice(0, RODADA).map((p) => ({ texto: Q.anoInd(nome(p.a)), sobre: [p.a], opcoes: opcoesDeAno(p.ano, anos, criacao.get(p.a)), ordemFixa: true, certo: String(p.ano) }))
  }
  if (tipo === 'orgs') {
    // As 8 organizações se revezam, para o continente não bastar. Erradas: só as de que o país não é membro.
    const orgs = embaralhar(Object.entries(Q.org).map(([id, rotulo]) => ({ id, rotulo })))
    const membros = embaralhar(validosQP)
    const usados = new Set<string>()
    return Array.from({ length: RODADA }, (_, i) => {
      const certa = orgs[i % orgs.length]
      const p = membros.find((m) => (m.orgs as string[]).includes(certa.id) && !usados.has(m.cca2) && !entregaPais(certa.rotulo, m.cca2))!
      usados.add(p.cca2)
      return { texto: `${nome(p.cca2)}: ${Q.orgPergunta}`, sobre: [p.cca2], opcoes: quatro(certa, orgs.filter((o) => !(p.orgs as string[]).includes(o.id))), certo: certa.id }
    })
  }
  // Fronteiras (countries.json, ODbL) e idiomas oficiais: `idiomas` tem os que a Wikidata confirma, `duvida` os que só uma fonte traz.
  const dadosIdioma = IDIOMAS_PAISES.filter((p) => POR_CODIGO.has(p.cca2))
  // China: 14 vizinhos, sem Hong Kong e Macau, que a fonte conta à parte (com 16, passaria a Rússia).
  if (tipo === 'fronteiras') return quemTemMais(dadosIdioma.map((p) => ({ a: p.cca2, n: p.cca2 === 'CN' ? 14 : p.fronteiras })).filter((p) => p.n > 0), 3, T.quizPaises.maisFronteiras)
  // Nome do pico no idioma do app (nomesPicos.json, Wikidata CC0).
  const pico = (m: string) => ({ id: m, rotulo: textoDe((NOMES_PICOS as Record<string, object>)[m] ?? { pt: m }) })
  if (tipo === 'montanhaAlta') {
    const lista: { iso: string; montanha: string; tambem?: string[] }[] = LOTE3.altos.filter((x) => POR_CODIGO.has(x.iso) && x.iso !== 'AU' && !entregaPais(x.montanha, x.iso))
    // Fora a Austrália: a fonte traz o Pico Mawson, numa ilha distante, e não o Kosciuszko, o mais alto do continente.
    // Opções erradas: montanhas mais altas de outros países do mesmo continente.
    const erradas = (a: string) => lista.filter((y) => POR_CODIGO.get(y.iso)!.continente === POR_CODIGO.get(a)!.continente).map((y) => pico(y.montanha))
    return embaralhar(lista).slice(0, RODADA).map((x) => ({ texto: T.quizPaises.montanhaAlta(nome(x.iso)), sobre: [x.iso], opcoes: quatro(pico(x.montanha), erradas(x.iso), (x.tambem ?? []).map(pico)), certo: x.montanha }))
  }
  if (tipo === 'picoContinente') {
    const todas = LOTE3.continentes.map((y) => pico(y.montanha))
    const regioes = TEXTOS.regioes as Record<string, string>
    return embaralhar(LOTE3.continentes).map((x) => ({ texto: T.quizPaises.picoContinente(regioes[x.continente] ?? x.continente), opcoes: quatro(pico(x.montanha), todas), certo: x.montanha }))
  }
  if (tipo === 'esportes' || tipo === 'instrumentos' || tipo === 'dancas' || tipo === 'moedaAntiga' || tipo === 'nomesAntigos') {
    const lista = tipo === 'esportes' ? MEMORIA.esportes : tipo === 'instrumentos' ? MEMORIA.instrumentos : tipo === 'dancas' ? MEMORIA.dancas : tipo === 'moedaAntiga' ? MEMORIA.moedas : MEMORIA.nomesAntigos
    const texto = tipo === 'esportes' ? T.quizPaises.esporte : tipo === 'instrumentos' ? T.quizPaises.instrumento : tipo === 'dancas' ? T.quizPaises.danca : tipo === 'moedaAntiga' ? T.quizPaises.moedaAntiga : T.quizPaises.nomeAntigo
    const validos = (lista as { iso: string; valor: string; evita?: string[]; comum?: boolean }[]).filter((x) => POR_CODIGO.has(x.iso) && !entregaPais(nomeVia(x.valor), x.iso))
    const opcao = (valor: string) => ({ id: valor, rotulo: nomeVia(valor) })
    return embaralhar(validos).slice(0, RODADA).map((x) => ({ texto: texto(nome(x.iso)), sobre: [x.iso], opcoes: quatro(opcao(x.valor), validos.filter((y) => !y.comum && !x.evita?.includes(y.valor)).map((y) => opcao(y.valor))), certo: x.valor }))
  }
  if (tipo === 'mudouNome') {
    const lista = MEMORIA.nomesAntigos.filter((x) => POR_CODIGO.has(x.iso) && !entregaPais(nomeVia(x.valor), x.iso))
    return embaralhar(lista).slice(0, RODADA).map((x) => ({ texto: T.quizPaises.nomeAtual(nomeVia(x.valor)), sobre: [x.iso], opcoes: quatro(pais(x.iso), lista.map((y) => pais(y.iso))), certo: x.iso }))
  }
  if (tipo === 'fronteirasMudaram') {
    const origem = (o: string) => (POR_CODIGO.has(o) ? pais(o) : { id: o, rotulo: nomeVia(o) })
    const lista = MEMORIA.fronteirasMudaram.filter((x) => POR_CODIGO.has(x.iso) && !(POR_CODIGO.has(x.origem) && entregaPais(nome(x.iso), x.origem)) && !entregaPais(origem(x.origem).rotulo, x.iso))
    const origens = [...new Set(lista.map((x) => x.origem))].map(origem)
    // Metade da lista saiu da União Soviética: no máximo três por origem.
    return atePares(embaralhar(lista), (x) => x.origem, 3).slice(0, RODADA).map((x) => ({ texto: T.quizPaises.origemDe(nome(x.iso)), sobre: [x.iso, x.origem].filter((a) => POR_CODIGO.has(a)), opcoes: quatro(origem(x.origem), origens), certo: x.origem }))
  }
  if (tipo === 'extintos') {
    // Erradas entre os 6 nomes logo abaixo e os 6 logo acima em tamanho: o nome comprido não pode entregar a resposta.
    const atuais = [...POR_CODIGO.keys()].map(pais).sort((x, y) => x.rotulo.length - y.rotulo.length)
    return embaralhar(MEMORIA.extintos).slice(0, RODADA).map((d) => {
      const certa = { id: d, rotulo: nomeVia(d) }
      const maior = atuais.findIndex((p) => p.rotulo.length >= certa.rotulo.length)
      const i = maior < 0 ? atuais.length : maior
      return { texto: T.quizPaises.extinto, opcoes: embaralhar([certa, ...embaralhar(atuais.slice(Math.max(0, i - 6), i + 6)).slice(0, 3)]), certo: d }
    })
  }
  if (tipo === 'canalPais' || tipo === 'ferrovias' || tipo === 'estreitos' || tipo === 'pontosFamosos' || tipo === 'sitiosPatrimonio') {
    // Estreito fica no mar: as opções erradas só vêm de países com costa (sem os sem saída para o mar, que seriam descartados de cara).
    const semCosta = new Set(QUIZ_PAISES.filter((p) => p.semSaida).map((p) => p.cca2))
    const erradas = (a: string) => doContinente(POR_CODIGO.get(a)!.continente).filter((c) => tipo !== 'estreitos' || !semCosta.has(c)).map(pais)
    const base: { nome: string; iso: string; tambem?: string[] }[] = { canalPais: LOTE3.canais, ferrovias: LOTE3.ferrovias, estreitos: LOTE3.estreitos, pontosFamosos: MEMORIA.pontos, sitiosPatrimonio: MEMORIA.sitios }[tipo]
    const lista = base.flatMap((x) => {
      const nomes = (NOMES_VIAS as Record<string, object>)[x.nome]
      const rotulo = nomes && textoDe({ pt: x.nome, ...nomes } as Parameters<typeof textoDe>[0])
      const certos = [x.iso, ...(x.tambem ?? [])].filter((a) => POR_CODIGO.has(a))
      return rotulo && POR_CODIGO.has(x.iso) ? [{ ...x, rotulo, certos }] : []
    })
    const semDica = lista.filter((x) => !x.certos.some((a) => entregaPais(x.nome, a) || entregaPais(x.rotulo, a)))
    return atePares(embaralhar(semDica), (x) => x.iso).slice(0, RODADA).map((x) => {
      // Lugares de mesmo nome em países diferentes: o outro país não pode ser opção errada.
      const tambem = lista.filter((o) => o.rotulo === x.rotulo).flatMap((o) => o.certos)
      return { texto: T.ondeFica(x.rotulo), opcoes: quatro(pais(x.iso), erradas(x.iso), tambem.map(pais)), certo: x.iso }
    })
  }
  if (tipo === 'pratoTipico' || tipo === 'animalSimbolo') {
    const chave = tipo === 'pratoTipico' ? 'prato' : 'animal'
    const lista = LOTE3.prato.filter((x) => POR_CODIGO.has(x.iso) && x[chave] !== null && !entregaPais(x[chave], x.iso) && !entregaPais(nomeSimbolo(x[chave]), x.iso))
    const opcao = (pt: string) => ({ id: pt, rotulo: nomeSimbolo(pt) })
    // Prato de país da mesma região também seria aceitável (cuscuz no Egito), então as erradas vêm de outras regiões.
    const regiao = (a: string) => POR_CODIGO.get(a)!.subregiao
    const erradas = (x: (typeof lista)[number]) => lista.filter((y) => !parecidos(x[chave]!, y[chave]!) && (tipo === 'animalSimbolo' || regiao(y.iso) !== regiao(x.iso))).map((y) => opcao(y[chave]!))
    return embaralhar(lista).slice(0, RODADA).map((x) => ({ texto: tipo === 'pratoTipico' ? T.quizPaises.pratoTipico(nome(x.iso)) : T.quizPaises.animalSimbolo(nome(x.iso)), sobre: [x.iso], opcoes: quatro(opcao(x[chave]!), erradas(x)), certo: x[chave]! }))
  }
  if (['idiomaPor', 'idiomaFra', 'idiomaAra', 'idiomaSpa', 'doisIdiomas', 'maisDeTresIdiomas'].includes(tipo)) {
    if (tipo === 'doisIdiomas') return simOuNao(dadosIdioma.filter((p) => !p.duvida.length || p.idiomas.length > 2), (p) => p.idiomas.length === 2, (p) => T.quizPaises.dois(nome(p.cca2)))
    if (tipo === 'maisDeTresIdiomas') return simOuNao(dadosIdioma.filter((p) => p.idiomas.length > 3 || p.idiomas.length + p.duvida.length <= 3), (p) => p.idiomas.length > 3, (p) => T.quizPaises.tres(nome(p.cca2)))
    const codigo = ({ idiomaPor: 'por', idiomaFra: 'fra', idiomaAra: 'ara', idiomaSpa: 'spa' } as Record<string, string>)[tipo]
    const rotulo = textoDe((NOMES_LINGUAS as Record<string, object>)[codigo])
    return simOuNao(dadosIdioma.filter((p) => !p.duvida.includes(codigo)), (p) => p.idiomas.includes(codigo), (p) => T.quizPaises.idioma(nome(p.cca2), rotulo))
  }
  if (tipo === 'fusos') {
    // Fora: China (a hora de Urumqi não é oficial), Ucrânia (a Crimeia usa a hora de Moscou) e os países cuja conta muda com territórios de fora da Europa.
    const fora = ['CN', 'UA', 'FR', 'GB', 'DK', 'NL']
    return quemTemMais(FUSOS.filter((p) => POR_CODIGO.has(p.cca2) && !fora.includes(p.cca2)).map((p) => ({ a: p.cca2, n: p.fusos })), 2, T.quizPaises.maisFusos)
  }
  if (tipo === 'porVizinhos') {
    // Três vizinhos que juntos só servem a um país. Erradas: de preferência quem também faz fronteira com algum deles.
    return primeiras(PAISES.filter((p) => VIZINHOS[p.alpha2].length >= 3), ({ alpha2: a, continente }) => {
      const pistas = embaralhar(VIZINHOS[a]).slice(0, 3)
      const quantas = (x: string) => pistas.filter((v) => VIZINHOS[v].includes(x)).length
      if (PAISES.filter((p) => quantas(p.alpha2) === 3).length !== 1) return null
      const erradas = embaralhar(PAISES.filter((p) => p.alpha2 !== a && !pistas.includes(p.alpha2) && (quantas(p.alpha2) > 0 || p.continente === continente))).sort((x, y) => quantas(y.alpha2) - quantas(x.alpha2)).slice(0, 5)
      return { texto: Q.porVizinhos(pistas.map(nome).join(', ')), sobre: [a, ...pistas], opcoes: quatro(pais(a), erradas.map((p) => pais(p.alpha2))), certo: a }
    })
  }
  if (tipo === 'naoVizinho') {
    // O que não faz fronteira fica logo depois de um vizinho: longe, entregava a resposta.
    return primeiras(PAISES.filter((p) => VIZINHOS[p.alpha2].length >= 3), ({ alpha2: a }) => {
      const perto = [...distancias(VIZINHOS, a)].filter(([x, n]) => n === 2 && !FRONTEIRA_DISPUTADA.has([a, x].sort().join())).map(([x]) => x)
      if (!perto.length) return null
      const certo = embaralhar(perto)[0]
      return { texto: Q.naoVizinho(nome(a)), sobre: [a, certo], opcoes: embaralhar([certo, ...embaralhar(VIZINHOS[a]).slice(0, 3)]).map(pais), certo }
    })
  }
  if (tipo === 'capitalPerto') {
    // Só país de uma capital. A segunda mais perto fica pelo menos 15% mais longe, para a resposta não depender do ponto medido.
    const validos = PAISES.filter((p) => p.capitais.length === 1 && POSICAO_CAPITAL.has(p.alpha2))
    const capital = (a: string) => nomesCapitais(POR_CODIGO.get(a)!)[0]
    // Mônaco e Singapura: a capital tem o nome do país.
    const rotulo = (a: string) => (capital(a) === nome(a) ? nome(a) : `${capital(a)} (${nome(a)})`)
    return primeiras(validos, ({ alpha2: a }) => {
      const longe = validos.filter((p) => p.alpha2 !== a).map((p) => ({ a: p.alpha2, km: geoDistance(POSICAO_CAPITAL.get(a)!, POSICAO_CAPITAL.get(p.alpha2)!) * 6371 })).sort((x, y) => x.km - y.km)
      const [certa, ...outras] = longe
      const erradas = embaralhar(outras.filter((o) => o.km >= certa.km * 1.15).slice(0, 6)).slice(0, 3)
      if (outras[0].km < certa.km * 1.15) return null
      const km = (n: number) => `${(Math.round(n / 10) * 10).toLocaleString(LOCALE_NUMEROS)} km`
      return { texto: Q.capitalPerto(rotulo(a)), sobre: [a, certa.a], opcoes: embaralhar([certa, ...erradas]).map((o) => ({ id: o.a, rotulo: rotulo(o.a) })), certo: certa.a, detalhe: `${capital(certa.a)}: ${km(certa.km)}` }
    })
  }
  if (tipo === 'capitalNorte') {
    // Do mesmo continente, com pelo menos 3 graus de folga para a segunda.
    const validos = PAISES.filter((p) => p.capitais.length === 1 && POSICAO_CAPITAL.has(p.alpha2))
    const capital = (a: string) => nomesCapitais(POR_CODIGO.get(a)!)[0]
    const lat = (a: string) => POSICAO_CAPITAL.get(a)![1]
    const usadas = new Set<string>()
    return primeiras(validos, ({ alpha2: a, continente }) => {
      if (usadas.has(a)) return null
      const erradas = embaralhar(validos.filter((p) => p.continente === continente && !usadas.has(p.alpha2) && lat(p.alpha2) <= lat(a) - 3)).slice(0, 3).map((p) => p.alpha2)
      if (erradas.length < 3) return null
      for (const x of [a, ...erradas]) usadas.add(x)
      return { texto: Q.capitalNorte, sobre: [a], opcoes: embaralhar([a, ...erradas]).map((x) => ({ id: x, rotulo: capital(x) === nome(x) ? nome(x) : `${capital(x)} (${nome(x)})` })), certo: a }
    })
  }
  if (tipo === 'distanciaCapitais') {
    // Cada opção é 1,4 vez a anterior. Até 7.200 km a certa cabe em qualquer uma das quatro posições; acima, seria sempre a maior, porque nada passa de meia volta na Terra.
    const validos = PAISES.filter((p) => p.capitais.length === 1 && POSICAO_CAPITAL.has(p.alpha2))
    const capital = (a: string) => nomesCapitais(POR_CODIGO.get(a)!)[0]
    return primeiras(validos, ({ alpha2: a }) => {
      const ate = (x: string) => geoDistance(POSICAO_CAPITAL.get(a)!, POSICAO_CAPITAL.get(x)!) * 6371
      const b = embaralhar(validos).map((p) => p.alpha2).find((x) => ate(x) >= 500 && ate(x) <= 7200)
      if (!b) return null
      const km = ate(b)
      const casa = Math.floor(Math.random() * 4)
      const redondo = (n: number) => { const m = n < 1000 ? 10 : 100; return Math.round(n / m) * m }
      const opcoes = [0, 1, 2, 3].map((i) => ({ id: String(i), rotulo: `${redondo(km * 1.4 ** (i - casa)).toLocaleString(LOCALE_NUMEROS)} km` }))
      return { texto: Q.distanciaCapitais(capital(a), capital(b)), sobre: [a, b], opcoes, ordemFixa: true, certo: String(casa) }
    })
  }
  if (tipo === 'paisDaCidade') {
    return primeiras(CIDADES.filter((c) => POR_CODIGO.has(c.pais) && c.pais !== 'TW' && !entregaPais(nomeCidade(c), c.pais)), (c) => ({ texto: T.ondeFica(nomeCidade(c)), opcoes: quatro(pais(c.pais), paisesPerto(POR_CODIGO.get(c.pais)!)), certo: c.pais }))
  }
  if (tipo === 'cidadeMaior') {
    // A segunda tem no máximo três quartos da população da certa: a conta da mancha urbana varia de fonte para fonte.
    const validas = CIDADES.filter((c) => POR_CODIGO.has(c.pais))
    const usadas = new Set<string>()
    return primeiras(validas, (c) => {
      const erradas = embaralhar(validas.filter((x) => !usadas.has(x.id) && x.pop <= c.pop * 0.75)).slice(0, 3)
      if (usadas.has(c.id) || erradas.length < 3) return null
      for (const x of [c, ...erradas]) usadas.add(x.id)
      const rotulo = (x: typeof c) => (nomeCidade(x) === nome(x.pais) ? nome(x.pais) : `${nomeCidade(x)} (${nome(x.pais)})`)
      return { texto: Q.cidadeMaior, sobre: [c.pais], opcoes: embaralhar([c, ...erradas]).map((x) => ({ id: x.id, rotulo: rotulo(x) })), certo: c.id, detalhe: `${nomeCidade(c)}: ${(Math.round(c.pop / 1e5) * 1e5).toLocaleString(LOCALE_NUMEROS)}` }
    })
  }
  if (tipo === 'paisDoEstado') {
    // Um estado por país em cada rodada.
    const vistos = new Set<string>()
    return primeiras(ESTADOS_DO_QUIZ, (id) => {
      const [n, a] = [nomeEstadoAmerica(id, IDIOMA), paisDoEstado(id)!]
      if (!n || vistos.has(a) || entregaPais(n, a)) return null
      vistos.add(a)
      return { texto: T.ondeFica(n), opcoes: quatro(pais(a), paisesPerto(POR_CODIGO.get(a)!)), certo: a }
    })
  }
  if (tipo === 'hemisferioCapital') {
    // A menos de 1 grau das linhas (Londres, Acra, Quito) não dá para saber sem medir. Dois ou três de cada canto: no sorteio livre, quase tudo era Norte e Leste.
    const canto = (a: string) => { const [lon, lat] = POSICAO_CAPITAL.get(a)!; return Number(lat < 0) * 2 + Number(lon < 0) }
    const validos = embaralhar(PAISES.filter((p) => p.capitais.length === 1 && POSICAO_CAPITAL.get(p.alpha2)?.every((g) => Math.abs(g) > 1)).map((p) => p.alpha2))
    const opcoes = Q.hemisferios.map((rotulo, i) => ({ id: String(i), rotulo }))
    const porCanto = embaralhar([3, 3, 2, 2]).flatMap((n, i) => validos.filter((a) => canto(a) === i).slice(0, n))
    return embaralhar(porCanto).map((a) => {
      const capital = nomesCapitais(POR_CODIGO.get(a)!)[0]
      return { texto: Q.hemisferioCapital(capital === nome(a) ? capital : `${capital} (${nome(a)})`), sobre: [a], opcoes, ordemFixa: true, certo: String(canto(a)) }
    })
  }
  if (tipo === 'fronteirasCaminho') {
    const tamanhos = embaralhar([2, 2, 2, 3, 3, 3, 4, 4, 5, 6])
    const usados = new Set<string>()
    return tamanhos.flatMap((n) => {
      for (const a of embaralhar(Object.keys(SEM_DISCUTIVEIS))) {
        const [curta, segura] = [distancias(COM_DISCUTIVEIS, a), distancias(SEM_DISCUTIVEIS, a)]
        const b = embaralhar([...segura]).find(([x, d]) => d === n && curta.get(x) === n && !usados.has(x))?.[0]
        if (!b || usados.has(a)) continue
        usados.add(a).add(b)
        const caminho = [b]
        while (caminho.at(-1) !== a) caminho.push(SEM_DISCUTIVEIS[caminho.at(-1)!].find((x) => segura.get(x) === segura.get(caminho.at(-1)!)! - 1)!)
        const primeiro = Math.max(1, n - Math.floor(Math.random() * 4))
        return [{ texto: Q.fronteirasCaminho(nome(b), nome(a)), sobre: [a, b], opcoes: [0, 1, 2, 3].map((i) => ({ id: String(primeiro + i), rotulo: String(primeiro + i) })), ordemFixa: true as const, certo: String(n), detalhe: caminho.map(nome).join(' › ') }]
      }
      return []
    })
  }
  if (tipo === 'lugarIntruso') {
    const estadosDe = new Map<string, string[]>()
    for (const id of ESTADOS_DO_QUIZ) if (nomeEstadoAmerica(id, IDIOMA)) estadosDe.set(paisDoEstado(id)!, [...(estadosDe.get(paisDoEstado(id)!) ?? []), id])
    const opcao = (id: string) => ({ id, rotulo: nomeEstadoAmerica(id, IDIOMA)! })
    return primeiras([...estadosDe.keys()].map((a) => POR_CODIGO.get(a)!), ({ alpha2: a, continente }) => {
      const livres = embaralhar(estadosDe.get(a)!).filter((id) => !entregaPais(opcao(id).rotulo, a))
      // O intruso vem de um vizinho; sem vizinho no quiz, do mesmo continente.
      const vizinhos = VIZINHOS[a].filter((x) => estadosDe.has(x))
      const de = embaralhar(vizinhos.length ? vizinhos : [...estadosDe.keys()].filter((x) => x !== a && POR_CODIGO.get(x)!.continente === continente))[0]
      const certo = de && embaralhar(estadosDe.get(de)!).find((id) => !entregaPais(opcao(id).rotulo, de))
      if (!certo || livres.length < 3) return null
      return { texto: Q.lugarIntruso(nome(a)), sobre: [a, de], opcoes: embaralhar([certo, ...livres.slice(0, 3)]).map(opcao), certo, detalhe: `${opcao(certo).rotulo}: ${nome(de)}` }
    })
  }
  if (tipo === 'mesmaMoeda') {
    const moedas = new Map((PAISES_FONTE as unknown as { cca2: string; currencies: object }[]).filter((p) => POR_CODIGO.has(p.cca2)).map((p) => [p.cca2, Object.keys(p.currencies)]))
    // Só quem tem uma moeda. O dólar também circula em países que a fonte não marca (Libéria, Líbano): nas perguntas dele, as erradas ficam na Europa e na Ásia Oriental.
    const doDolar = PAISES.filter((p) => p.continente === 'Europa' || p.subregiao === 'Ásia Oriental').map((p) => p.alpha2)
    const vezes: Record<string, number> = {}
    const usados = new Set<string>()
    return primeiras(PAISES.filter((p) => moedas.get(p.alpha2)?.length === 1), ({ alpha2: a, continente }) => {
      const [moeda] = moedas.get(a)!
      const certo = embaralhar([...moedas]).find(([x, m]) => x !== a && m.length === 1 && m[0] === moeda && !usados.has(x))?.[0]
      if (!certo || usados.has(a) || (vezes[moeda] ?? 0) >= (moeda === 'EUR' ? 3 : 2)) return null
      const erradas = embaralhar(moeda === 'USD' ? doDolar : doContinente(continente)).filter((x) => x !== a && moedas.get(x)?.length && !moedas.get(x)!.includes(moeda)).slice(0, 3)
      if (erradas.length < 3) return null
      vezes[moeda] = (vezes[moeda] ?? 0) + 1
      usados.add(a).add(certo)
      return { texto: Q.mesmaMoeda(nome(a)), sobre: [a, certo], opcoes: embaralhar([certo, ...erradas]).map(pais), certo, detalhe: (NOMES_MOEDAS as Record<string, Record<string, string>>)[moeda]?.[IDIOMA] }
    })
  }
  if (tipo === 'vezesCabe') {
    // Cada opção é o dobro da anterior. A partir de 16 vezes a certa cabe em qualquer uma das quatro posições.
    const area = (a: string) => (FICHAS as unknown as Record<string, { area?: number | null }>)[a]?.area ?? 0
    const grandes = embaralhar(PAISES.map((p) => p.alpha2).filter((a) => area(a) >= 5e5))
    const usados = new Set<string>()
    return primeiras(grandes.map((a) => POR_CODIGO.get(a)!), ({ alpha2: a }) => {
      const b = embaralhar(PAISES).map((p) => p.alpha2).find((x) => !usados.has(x) && area(x) >= 1000 && area(a) / area(x) >= 16 && area(a) / area(x) <= 400)
      if (!b) return null
      usados.add(b)
      const vezes = area(a) / area(b)
      const casa = Math.floor(Math.random() * 4)
      const opcoes = [0, 1, 2, 3].map((i) => ({ id: String(i), rotulo: Math.round(vezes * 2 ** (i - casa)).toLocaleString(LOCALE_NUMEROS) }))
      return { texto: Q.vezesCabe(nome(a), nome(b)), sobre: [a, b], opcoes, ordemFixa: true, certo: String(casa) }
    })
  }
  if (tipo === 'independenteAntes') {
    // País com duas datas (independência e criação do Estado de hoje): a certa vence pelas duas, com 15 anos de folga.
    const criacao = new Map(validosQP.map((p) => [p.cca2, p.inicio]))
    const datas = new Map(Object.entries(INDEPENDENCIA).flatMap(([a, x]) => {
      const ano = x.data && !x.nota && POR_CODIGO.has(a) ? anoIndependencia(a)! : 0
      const outra = criacao.get(a) || ano
      return ano >= 1800 ? [[a, { ano, de: Math.min(ano, outra), ate: Math.max(ano, outra) }] as const] : []
    }))
    const usados = new Set<string>()
    return primeiras(PAISES.filter((p) => datas.has(p.alpha2)), ({ alpha2: a }) => {
      const erradas = embaralhar([...datas.keys()]).filter((x) => x !== a && !usados.has(x) && datas.get(x)!.de >= datas.get(a)!.ate + 15).slice(0, 3)
      if (usados.has(a) || erradas.length < 3) return null
      for (const x of [a, ...erradas]) usados.add(x)
      return { texto: Q.independenteAntes, sobre: [a], opcoes: embaralhar([a, ...erradas]).map(pais), certo: a, detalhe: `${nome(a)}: ${datas.get(a)!.ano}` }
    })
  }
  if (tipo === 'nomeLocal') {
    return primeiras(PAISES.filter((p) => NOME_LOCAL[p.alpha2]), (p) => {
      const local = NOME_LOCAL[p.alpha2].nome
      return entregaPais(local, p.alpha2) ? null : { texto: Q.nomeLocal(local), opcoes: quatro(pais(p.alpha2), paisesPerto(p)), certo: p.alpha2 }
    })
  }
  if (tipo === 'religiao') {
    const rotulos: Record<string, string> = T.quizPaises.religioes
    const opcao = (c: string) => ({ id: c, rotulo: rotulos[c] })
    const todas = [...new Set(RELIGIAO.map((r) => r.categoria))].map(opcao)
    // Dois terços dos países são cristãos: com teto por religião, chutar sempre a mesma não basta.
    const teto: Record<string, number> = { Christians: 4, Muslims: 3 }
    const usados: Record<string, number> = {}
    const sorteados = embaralhar(RELIGIAO.filter((r) => POR_CODIGO.has(r.cca2))).filter((r) => (usados[r.categoria] = (usados[r.categoria] ?? 0) + 1) <= (teto[r.categoria] ?? RODADA))
    const outras = sorteados.filter((r) => !(r.categoria in teto)).slice(0, RODADA - 7)
    return embaralhar([...sorteados.filter((r) => r.categoria in teto), ...outras]).map((r) => ({ texto: T.quizPaises.religiao(nome(r.cca2)), sobre: [r.cca2], opcoes: quatro(opcao(r.categoria), todas), certo: r.categoria }))
  }
  if (tipo === 'semSaida') return simOuNao(validosQP, (p) => p.semSaida, (p) => Q.semSaida(nome(p.cca2)))
  if (tipo === 'vulcoes' || tipo === 'vulcoesAtivos') {
    const validos = VULCOES.filter((v) => POR_CODIGO.has(v.pais) && (tipo === 'vulcoes' || v.ativo) && !entregaPais(v.nome, v.pais) && !entregaPais(nomeVulcao(v), v.pais))
    // Opções erradas só de países que também têm vulcão no quiz (sem isso, Catar ou Jordânia entregavam a resposta).
    const comVulcao = new Set(validos.map((v) => v.pais))
    return atePares(embaralhar(validos.filter((v) => !v.raro)), (v) => v.pais)
      .slice(0, RODADA)
      .map((v) => {
        const doMesmo = doContinente(POR_CODIGO.get(v.pais)!.continente).filter((c) => comVulcao.has(c))
        const pool = doMesmo.length >= 4 ? doMesmo : [...comVulcao] // shortcut: poucos países com vulcão no continente, usa o mundo todo
        // Há vulcões de mesmo nome em países diferentes (Cerro Azul: Equador e Chile).
        const xaras = validos.filter((o) => o.nome === v.nome || nomeVulcao(o) === nomeVulcao(v)).map((o) => pais(o.pais))
        return { texto: T.paisDoVulcao(nomeVulcao(v)), opcoes: quatro(pais(v.pais), pool.map(pais), xaras), certo: v.pais }
      })
  }
  if (tipo === 'pontos') {
    const validos = comNomes(PONTOS).filter((p) => POR_CODIGO.has(p.pais) && ![p.pt, p.en, textoDeItem(p)].some((n) => entregaPais(n, p.pais)))
    return embaralhar(validos)
      .slice(0, RODADA)
      .map((p) => ({ texto: T.ondeFica(textoDeItem(p)), opcoes: quatro(pais(p.pais), doContinente(POR_CODIGO.get(p.pais)!.continente).map(pais), JERUSALEM.includes(p.pais) ? JERUSALEM.map(pais) : []), certo: p.pais }))
  }
  if (tipo === 'bandeirasEstados') {
    // A opção errada é do mesmo país: estado contra estado, região contra região.
    const todos = [
      ...Object.entries(ESTADOS).filter(([id]) => !TERRITORIOS_EUA.includes(id)).map(([id, e]) => ({ id, pais: id.slice(0, 2), rotulo: textoDe(e), imagem: IMAGENS[`../assets/bandeiras-estados/${id}.png`] })),
      ...BANDEIRAS_REG.map((x) => ({ id: x.id, pais: x.pais, rotulo: textoDeItem(x), imagem: IMAGENS_REG[`../assets/bandeiras-regioes/${x.id}.png`] })),
      ...[...bandeirasDe].flatMap(([pais, imagens]) => Object.entries(imagens).map(([id, imagem]) => ({ id, pais, rotulo: nomeEstadoAmerica(id, IDIOMA), imagem }))),
    ]
    return embaralhar(todos.filter((e) => !BANDEIRA_COM_NOME.includes(e.id) && (!so || e.pais === so))).slice(0, RODADA).map((e) => ({ texto: T.qualEstado, opcoes: quatro(e, todos.filter((x) => x.pais === e.pais)), certo: e.id, imagem: e.imagem, detalhe: nome(e.pais) }))
  }
  const elegiveis = PAISES.filter((p) => (tipo === 'vizinhos' ? VIZINHOS[p.alpha2].length : tipo === 'maior' ? ficha[p.alpha2]?.populacao : formas.has(p.alpha2)))
  const alvos = embaralhar(elegiveis).slice(0, RODADA)
  const usados = new Set(alvos.map((p) => p.alpha2))
  return alvos.map((alvo) => {
    const a = alvo.alpha2
    if (tipo === 'vizinhos') {
      const p = perguntaVizinho(VIZINHOS, a, doContinente(alvo.continente))
      return { texto: T.quemFaz(nome(a)), sobre: [a, p.certo], opcoes: p.opcoes.map(pais), certo: p.certo }
    }
    if (tipo === 'maior') {
      const pop = (c: string) => ficha[c].populacao!
      const outro = rivalProximo(alvo, elegiveis, pop, usados)
      return { texto: T.quemTemMais, sobre: [a, outro], opcoes: embaralhar([a, outro]).map(pais), certo: pop(a) >= pop(outro) ? a : outro, detalhe: [a, outro].map((c) => `${nome(c)}: ${pop(c).toLocaleString(LOCALE_NUMEROS)}`).join(' · ') }
    }
    return { texto: T.qualMarcado, opcoes: quatro(pais(a), doContinente(alvo.continente).map(pais)), certo: a, marcado: a }
  })
}

// Os contornos dos países cobrem os lagos: sem isto, os Grandes Lagos em volta do Erie apareciam como terra.
const semNome = (x: { id: string; geometry: Item['geometry'] }): Item => ({ type: 'Feature', id: x.id, properties: { name: '' }, get geometry() { return x.geometry } })
const LAGOS = LUGARES.lagos.map(semNome)

// Porto Rico, Guadalupe e Guam são territórios e não vêm no mapa de países: as vizinhas de uma ilha sumiam do fundo.
const ILHAS = [...LUGARES.ilhasCaribe, ...LUGARES.ilhasPacifico].map(semNome)

// Altura de um lago em graus: no mapa muito aberto, um de 2 graus tem uns 5 pixels.
const altura = (x: Item) => caixaEmGraus(x)[1][1] - caixaEmGraus(x)[0][1]

// No meio de um país enorme, o mapa de perto era um quadrado verde liso, sem costa nem fronteira para se localizar (Yellowstone, Eyre): estes abrem mais longe.
// Um teste (referencia.test.ts) diz quando falta alguém aqui.
const SEM_REFERENCIA = new Set(['lago-10', 'lago-13', 'lago-14', 'lago-19', 'lago-36', 'lago-84', 'lago-85', 'lago-110', 'lago-117', 'lago-121', 'lago-123', 'lago-134', 'cord-24', 'cord-76', 'd-14', 'gol-31', 'Q142148', 'Q26428', 'Q26433'])

// Projeção do mapa de um lugar, num quadro de 300 x 220.
export function projecaoDoLugar(lugar: Item) {
  const [lon, lat] = geoCentroid(lugar)
  // Perto do polo sul, o mapa comum achata a Antártida num risco: ali ele é visto do polo, com o continente inteiro e a ponta da América do Sul.
  // O Oceano Antártico (o-2) dá a volta nele: no mapa comum era só um risco no pé.
  const projecao = lat < -65 || lugar.id === 'o-2' ? geoAzimuthalEqualArea().rotate([0, 90]).scale(150)
    // No Ártico, o achatamento some com o mapa centrado no próprio lugar.
    : (lat > 60 ? geoAzimuthalEqualArea().rotate([-lon, -lat]) : geoEqualEarth().rotate([-lon, 0]).center([0, lat])).fitExtent([[60, 40], [240, 180]], lugar)
  // Lugar pequeno não pode ampliar até sumir a referência dos países: de 600 a 1000, até ele ter uns 40 de largura (um quarto do que encheria o quadro).
  // No Pacífico, com 600 só se via mar: 140 abre até aparecer a Oceania, a Ásia ou a América.
  // As ilhas gregas são próximas umas das outras: 1800 mostra o contorno e ainda deixa ver a Grécia ou a Turquia.
  const maximo = String(lugar.id).startsWith('pac-') ? 140 : String(lugar.id).startsWith('grecia-') ? 1800 : SEM_REFERENCIA.has(String(lugar.id)) ? 450 : Math.min(1000, Math.max(600, projecao.scale() / 4))
  // Com menos de 125 (Andes), o mundo não chegava aos cantos do quadro mais largo. Oceano precisa aparecer inteiro: 95 ainda cobre o quadro normal.
  projecao.scale(Math.max(String(lugar.id).startsWith('o-') ? 95 : 125, Math.min(projecao.scale(), maximo))).translate([150, 110])
  // Ilha do sul (Chatham, Páscoa): o quadro desce só até o polo, senão sobrava mar que não existe.
  if (Math.abs(lat) <= 60) {
    const sobe = 220 - projecao([lon, -90])![1]
    const desce = -projecao([lon, 90])![1]
    projecao.translate([150, 110 + Math.max(0, sobe) + Math.min(0, desce)])
  }
  return projecao
}

// Ilhas sozinhas no mar: mais aberto, Maurício mostra Madagascar e a África, e a Islândia, a Groenlândia e a Europa.
const LONGE: Record<string, number> = { MU: 450, IS: 280 }

// Projeção do mapa em volta de um país (sem os territórios distantes), num quadro de 300 x 220.
export function projecaoDoPais(f: Item) {
  const [lon, lat] = geoCentroid(f)
  const projecao = geoMercator().rotate([-lon, 0]).center([0, lat]).fitExtent([[100, 70], [200, 150]], f)
  // Nação de ilhas da Oceania: de perto só se via mar. Aberto assim, aparecem a Austrália, a Nova Zelândia ou a Ásia.
  const ilhas = POR_CODIGO.get(String(f.id))?.continente === 'Oceania' && geoArea(maiorParte(f)) < 0.001
  // Microestado não pode ser ampliado sem limite, senão some a vizinhança.
  // País enorme (Rússia, Canadá): com menos de 70, a volta ao mundo não enchia o quadro mais largo e sobrava mar falso dos lados.
  return projecao.scale(Math.max(70, Math.min(projecao.scale(), ilhas ? 180 : LONGE[f.id] ?? 900))).translate([150, 110]).center([0, lat])
}

// Mapa feito em fatias, um país por vez: entre uma e outra o celular pode atender um toque.
type EmFatias = Generator<void, ReactElement>
function* juntar<T>(itens: Iterable<T>, desenhar: (x: T) => string | null | false): Generator<void, string> {
  let d = ''
  for (const x of itens) {
    d += desenhar(x) || ''
    yield
  }
  return d
}

// Mapa com o mundo ao fundo e a montanha, o deserto ou o mar em destaque.
function* mapaDoLugar(lugar: Item, formas: Map<string, Item>): EmFatias {
  const projecao = projecaoDoLugar(lugar)
  const perto = pertoDoQuadro(projecao, 300, 220)
  const caminho = geoPath(projecao)
  // Mapa muito aberto (Pacífico, oceanos): o contorno detalhado não se vê e travava cada pergunta.
  const deLonge = projecao.scale() < 200
  const [[x0, y0], [x1, y1]] = caminho.bounds(lugar)
  projecao.clipExtent(CORTE)
  yield
  const ilhas = yield* juntar(ILHAS, (x) => perto(x) && caminho(x))
  const paises = yield* juntar(formas, ([, x]) => perto(x) && caminho((deLonge && x.leve) || x))
  const lagos = yield* juntar(LAGOS, (x) => perto(x) && (!deLonge || altura(x) > 2) && caminho(x))
  // Mar e golfo vão por baixo da terra: o contorno deles na fonte é grosseiro e cobria a costa (o Oceano Antártico tapava metade da Antártida).
  const id = String(lugar.id)
  const mar = id.startsWith('o-') || id.startsWith('gol-')
  // Rio é linha: sem preenchimento e mais grosso. Oceano e mar (id "o-…") vão sem contorno, que riscava as emendas dos 180° e do equador.
  const destaque = <path d={caminho(lugar) ?? ''} fill={lugar.geometry.type === 'MultiLineString' ? 'none' : 'var(--mapa-piscar)'} fillOpacity="0.7" stroke="var(--mapa-piscar)" strokeWidth={lugar.geometry.type === 'MultiLineString' ? 2.5 : id.startsWith('o-') ? 0 : 1} />
  void adiantarRelevo(projecao)
  return (
    <svg className={projecao.scale() < 125 ? 'mapa-oceano' : undefined} viewBox="0 0 300 220" style={ESTILO_MAPA} aria-hidden="true">
      {mar && destaque}
      {/* Um desenho só para todos os países: com um por país, o celular montava até 239 peças a cada pergunta. */}
      <Terra projecao={projecao} d={paises} ilhas={ilhas} />
      <path d={lagos} fill="var(--mar)" />
      {/* Lugar minúsculo (Santorini, na Grécia) não se vê sozinho: ganha um círculo em volta. */}
      {Math.max(x1 - x0, y1 - y0) < 10 && <circle cx={(x0 + x1) / 2} cy={(y0 + y1) / 2} r="9" fill="none" stroke="var(--mapa-piscar)" strokeWidth="2" />}
      {!mar && destaque}
    </svg>
  )
}

function semIlhotas(f: Item): Item {
  if (f.geometry.type !== 'MultiPolygon') return f
  const area = (coordinates: number[][][]) => geoArea({ type: 'Polygon', coordinates })
  const maior = Math.max(...f.geometry.coordinates.map(area))
  return { ...f, geometry: { ...f.geometry, coordinates: f.geometry.coordinates.filter((p) => area(p) > maior / 10) } }
}

// Mapa em volta do país marcado: os demais ficam ao fundo.
function* mapaDoMarcado(alvo: string, formas: Map<string, Item>): EmFatias {
  // Território distante não conta: com a Guiana Francesa e o Caribe holandês, a França e a Holanda saíam minúsculas.
  // A Nova Zelândia são duas ilhas grandes: as ilhotas dela perto do polo e do equador a deixavam com 12 pixels.
  const f = alvo === 'NZ' ? semIlhotas(formas.get(alvo)!) : partePrincipal(formas.get(alvo)!)
  const projecao = projecaoDoPais(f)
  const perto = pertoDoQuadro(projecao, 300, 220)
  const caminho = geoPath(projecao)
  // Marcador só quando nem a maior parte do país dá para ver; envolve todas as ilhas dele.
  const [[a0, b0], [a1, b1]] = caminho.bounds(maiorParte(f))
  const [[x0, y0], [x1, y1]] = caminho.bounds(f)
  const minusculo = Math.max(a1 - a0, b1 - b0) < 12
  // Mapa aberto: o contorno detalhado dos vizinhos não se vê e atrasava a pergunta.
  const deLonge = projecao.scale() < 200
  projecao.clipExtent(CORTE)
  yield
  const vizinhos = yield* juntar(formas, ([id, x]) => id !== alvo && perto(x) && caminho((deLonge && x.leve) || x))
  void adiantarRelevo(projecao)
  return (
    <svg viewBox="0 0 300 220" style={ESTILO_MAPA} aria-hidden="true">
      <Terra projecao={projecao} d={vizinhos} />
      {/* Ilhota menor que um pixel (Maldivas): o contorno branco a cobria e o círculo parecia vazio. */}
      {/* O mesmo contorno dos vizinhos (leve ou detalhado): misturados, a fronteira saía em duas linhas. */}
      <path d={caminho((deLonge && formas.get(alvo)!.leve) || formas.get(alvo)!) ?? ''} fill="var(--mapa-piscar)" className={minusculo ? undefined : 'linha-terra marcado'} stroke={minusculo ? 'var(--mapa-piscar)' : undefined} />
      {minusculo && (
        <circle cx={(x0 + x1) / 2} cy={(y0 + y1) / 2} style={{ r: `calc(${Math.max(12, Math.hypot(x1 - x0, y1 - y0) / 2 + 4)}px * var(--marcador, 1))` }} fill="none" stroke="var(--mapa-piscar)" strokeWidth="2" strokeDasharray="2 4" strokeLinecap="round" />
      )}
    </svg>
  )
}

// Mapa de cada pergunta, desenhado uma vez só: tocar na resposta não o refaz, e o da próxima pergunta já fica pronto.
const mapasProntos = new WeakMap<Pergunta, ReactElement>()
const emPreparo = new WeakMap<Pergunta, EmFatias>()
// Adianta o mapa enquanto houver tempo; diz se ele ficou pronto.
export function prepararMapa(p: Pergunta, formas: Map<string, Item>, temTempo: () => boolean): boolean {
  if (mapasProntos.has(p) || !(p.marcado || p.lugar)) return true
  const fatias = emPreparo.get(p) ?? (p.marcado ? mapaDoMarcado(p.marcado, formas) : mapaDoLugar(p.lugar!, formas))
  emPreparo.set(p, fatias)
  do {
    const { done, value } = fatias.next()
    if (done) {
      mapasProntos.set(p, value)
      return true
    }
  } while (temTempo())
  return false
}
export function mapaDaPergunta(p: Pergunta, formas: Map<string, Item>) {
  prepararMapa(p, formas, () => true)
  return mapasProntos.get(p)
}

function Escolhas({ tipo, formas, so }: { tipo: TipoEscolha; formas: Map<string, Item>; so?: string }) {
  const [rodada, setRodada] = useState(() => montar(tipo, formas, so))
  const [i, setI] = useState(0)
  const [acertos, setAcertos] = useState(0)
  const [erros, setErros] = useState<Pergunta[]>([])
  const [escolhido, setEscolhido] = useState<string | null>(null)

  const pintou = usePintou()
  // O mapa que abre o quiz sai em fatias curtas, para a tela não travar.
  const [atual, seguinte] = [rodada[i], rodada[i + 1]]
  const [pronta, setPronta] = useState<Pergunta>()
  useEffect(() => {
    if (!pintou || !atual) return
    let espera = 0
    const fatia = () => {
      const fim = performance.now() + 12
      if (prepararMapa(atual, formas, () => performance.now() < fim)) setPronta(atual)
      else espera = window.setTimeout(fatia)
    }
    fatia()
    return () => clearTimeout(espera)
  }, [pintou, atual, formas])
  // Enquanto a pessoa lê, o mapa da próxima pergunta vai sendo desenhado.
  useEffect(() => {
    if (pronta !== atual || !seguinte || !window.requestIdleCallback) return
    const adiantar = (folga: IdleDeadline) => {
      if (!prepararMapa(seguinte, formas, () => folga.timeRemaining() > 0)) id = window.requestIdleCallback(adiantar)
      // As opções também, senão a conta ficava para o toque em "Próxima".
      else id = window.requestIdleCallback(() => void seguinte.opcoes)
    }
    let id = window.requestIdleCallback(adiantar)
    return () => window.cancelIdleCallback(id)
  }, [pronta, atual, seguinte, formas])

  useEffect(() => soltarRelevos, [])
  const tempo = useAndamento(i < rodada.length, i > 0 || escolhido !== null)
  // Treino só dos erros: não conta nas estatísticas.
  const [treino, setTreino] = useState(false)
  const jogar = (r: Pergunta[], soErros = false) => { soltarRelevos(); setRodada(r); setI(0); setAcertos(0); setErros([]); setTreino(soErros); tempo.zerar() }

  if (i >= rodada.length)
    return (
      <section className="perg">
        <h2 key="fim" ref={focar} tabIndex={-1}>{TEXTOS.fimDeJogo}</h2>
        <Reacao parte={acertos / rodada.length} />
        <p className="placar-final">{TEXTOS.resultadoPerguntas(acertos, rodada.length)}</p>
        <div className="lista-botoes">
          {erros.length > 0 && <button type="button" onClick={() => jogar(repetir(erros), true)}>{TEXTOS.treinarErros}</button>}
          <button type="button" onClick={() => jogar(montar(tipo, formas, so))}>{TEXTOS.jogarDeNovoPerguntas}</button>
        </div>
        <Erros erros={erros.map((e) => ({ pergunta: e.lugar || e.marcado ? '' : e.texto, mapa: mapaDaPergunta(e, formas), resposta: e.opcoes.find((o) => o.id === e.certo)!.rotulo, imagem: e.imagem }))} />
      </section>
    )

  const p = rodada[i]
  return (
    <section className="perg">
      <div className="perg-barra">
        <span>{i + 1}/{rodada.length}</span>
        <span>{TEXTOS.acertos}: {acertos}</span>
      </div>
      <h2 key={i} ref={focar} tabIndex={-1}>{p.texto}</h2>
      {/* Na abertura, a pergunta aparece antes do mapa, que ainda leva um instante. */}
      {i > 0 || pronta === p ? mapaDaPergunta(p, formas) : (p.marcado || p.lugar) && <svg viewBox="0 0 300 220" style={ESTILO_MAPA} aria-hidden="true" />}
      {p.imagem && <img className="perg-bandeira-grande" src={p.imagem} alt="" />}
      <div className="perg-opcoes">
        {pintou && p.opcoes.map(({ id, rotulo }) => (
          <button key={id} type="button" disabled={escolhido !== null} className={escolhido === null ? '' : id === p.certo ? 'certa' : id === escolhido ? 'errada' : ''} onClick={() => {
            setEscolhido(id)
            tocar(id === p.certo ? 'acerto' : 'erro')
            if (id === p.certo) setAcertos(acertos + 1)
            else setErros([...erros, p])
          }}>
            {escolhido !== null && id === p.certo ? '✓ ' : escolhido === id ? '× ' : ''}
            {rotulo}
          </button>
        ))}
      </div>
      {escolhido !== null && (
        <>
          {p.detalhe && <p>{p.detalhe}</p>}
          <button ref={focar} type="button" className="botao-principal proxima" onClick={() => {
            setEscolhido(null)
            setI(i + 1)
            if (i + 1 === rodada.length && !treino) registrarRodada(so ? `bandeiras:${so}` : `extra:${tipo}`, acertos, rodada.length, tempo.ler())
          }}>
            {TEXTOS.proxima}
          </button>
          {!SEM_NOTAS.has(tipo) && <NotasDisputa paises={p.sobre ?? [p.certo]} />}
        </>
      )}
    </section>
  )
}

function Rota() {
  const [rota, setRota] = useState(() => sortearRota(VIZINHOS))
  const [caminho, setCaminho] = useState<string[]>([])
  const atual = caminho.at(-1) ?? rota.origem
  const chegou = atual === rota.destino
  const tempo = useAndamento(!chegou, caminho.length > 0)
  const passos = [...VIZINHOS[atual]].sort((a, b) => nome(a).localeCompare(nome(b), IDIOMA))
  // Sem caminho até o destino não acontece: fronteira vale nos dois sentidos.
  const faltam = distancias(VIZINHOS, rota.destino).get(atual)

  return (
    <section className="perg">
      <h2 ref={caminho.length ? undefined : focar} tabIndex={-1}>{TEXTOS.extras.va(nome(rota.origem), nome(rota.destino))}</h2>
      <p>{TEXTOS.extras.minimo(rota.minimo)}</p>
      <p key={caminho.length} ref={caminho.length ? focar : undefined} tabIndex={-1}>{[rota.origem, ...caminho].map(nome).join(' → ')}</p>
      {chegou ? (
        <>
          <p className="perg-msg certo">{TEXTOS.extras.chegou(caminho.length)}</p>
          <button ref={focar} type="button" onClick={() => { tempo.zerar(); setRota(sortearRota(VIZINHOS)); setCaminho([]) }}>
            {TEXTOS.jogarDeNovoPerguntas}
          </button>
          {/* Depois do botão: uma rota longa junta muitas notas. */}
          <NotasDisputa paises={[rota.origem, ...caminho]} />
        </>
      ) : (
        <>
          <p>{TEXTOS.extras.faltam(faltam!)}</p>
          <div className="perg-opcoes">
            {passos.map((a) => (
              <button key={a} type="button" onClick={() => {
                setCaminho([...caminho, a])
                if (a !== rota.destino) return
                tocar('acerto')
                registrarRodada('extra:rota', rota.minimo, caminho.length + 1, tempo.ler())
              }}>
                {nome(a)}
              </button>
            ))}
          </div>
          {caminho.length > 0 && (
            <button type="button" onClick={() => setCaminho(caminho.slice(0, -1))}>
              {TEXTOS.extras.desfazer}
            </button>
          )}
        </>
      )}
    </section>
  )
}

// Quatro países; o jogador toca do maior valor (população ou área) ao menor. `minimo`: diferença entre dois países do grupo.
function Ordem({ tipo, valores, instrucao, unidade, minimo }: { tipo: Tipo; valores: Map<string, number>; instrucao: string; unidade: string; minimo: number }) {
  const valor = (a: string) => valores.get(a)!
  const paises = PAISES.filter((p) => valores.has(p.alpha2))
  // A partida inteira de uma vez: um país que volta já teria o valor revelado.
  const sortear = () => {
    const grupos: Pais[][] = []
    for (let i = 0; i < RODADA; i++) grupos.push(sortearDistintos(paises.filter((p) => !grupos.flat().includes(p)), (p) => valor(p.alpha2), 4, minimo))
    return grupos
  }
  const [grupos, setGrupos] = useState(sortear)
  const [feitos, setFeitos] = useState<string[]>([])
  const [erro, setErro] = useState<string | null>(null)
  // Uma rodada só conta como acerto quando a ordem inteira sai sem erro.
  const [errou, setErrou] = useState(false)
  const [rodadas, setRodadas] = useState({ rodada: 1, acertos: 0 })
  const [erros, setErros] = useState<Pais[][]>([])
  const grupo = grupos[Math.min(rodadas.rodada, grupos.length) - 1]
  const emOrdem = (g: Pais[]) => [...g].sort((a, b) => valor(b.alpha2) - valor(a.alpha2))
  const certa = emOrdem(grupo)
  const pronta = feitos.length === 4
  const gabarito = (g: Pais[]) => emOrdem(g).map((p) => `${nome(p.alpha2)}: ${valor(p.alpha2).toLocaleString(LOCALE_NUMEROS)}${unidade}`).join(' · ')
  const tocarPais = (a: string) => {
    if (pronta || feitos.includes(a)) return
    const acertou = a === certa[feitos.length].alpha2
    tocar(acertou ? 'acerto' : 'erro')
    setErro(acertou ? null : a)
    if (!acertou) return setErrou(true)
    setFeitos([...feitos, a])
    if (feitos.length < 3) return
    if (errou) setErros([...erros, grupo])
    else setRodadas({ ...rodadas, acertos: rodadas.acertos + 1 })
  }
  const abrir = (r: typeof rodadas) => { setFeitos([]); setErro(null); setErrou(false); setRodadas(r) }
  const tempo = useAndamento(rodadas.rodada <= grupos.length, rodadas.rodada > 1 || feitos.length > 0 || errou)
  const [treino, setTreino] = useState(false)
  const jogar = (g: Pais[][], soErros = false) => { setGrupos(g); abrir({ rodada: 1, acertos: 0 }); setErros([]); setTreino(soErros); tempo.zerar() }
  if (rodadas.rodada > grupos.length)
    return (
      <section className="perg">
        <h2 key="fim" ref={focar} tabIndex={-1}>{TEXTOS.fimDeJogo}</h2>
        <Reacao parte={rodadas.acertos / grupos.length} />
        <p className="placar-final">{TEXTOS.resultadoPerguntas(rodadas.acertos, grupos.length)}</p>
        <div className="lista-botoes">
          {erros.length > 0 && <button type="button" onClick={() => jogar(embaralhar(erros).map((g) => embaralhar(g)), true)}>{TEXTOS.treinarErros}</button>}
          <button type="button" onClick={() => jogar(sortear())}>{TEXTOS.jogarDeNovoPerguntas}</button>
        </div>
        <Erros erros={erros.map((g) => ({ pergunta: '', resposta: gabarito(g) }))} />
      </section>
    )
  return (
    <section className="perg">
      <div className="perg-barra">
        <span>{rodadas.rodada}/{grupos.length}</span>
        <span>{TEXTOS.acertos}: {rodadas.acertos}</span>
      </div>
      <h2 key={rodadas.rodada} ref={focar} tabIndex={-1}>{instrucao}</h2>
      <div className="perg-opcoes">
        {grupo.map((p) => (
          <button key={p.alpha2} type="button" disabled={feitos.includes(p.alpha2) || pronta} className={feitos.includes(p.alpha2) ? 'certa' : erro === p.alpha2 ? 'errada' : ''} onClick={() => tocarPais(p.alpha2)}>
            {/* O número fica no botão: numa lista em cima, cada acerto empurrava os botões para baixo. */}
            {feitos.includes(p.alpha2) && `${feitos.indexOf(p.alpha2) + 1}. `}{nome(p.alpha2)}
          </button>
        ))}
      </div>
      {erro && <p className="perg-msg">{TEXTOS.extras.ordemErrada}</p>}
      {pronta && (
        <>
          <p className="perg-msg certo">{errou ? TEXTOS.certoSemPonto : TEXTOS.extras.ordemCerta}</p>
          <p>{gabarito(grupo)}</p>
          <button ref={focar} type="button" className="botao-principal proxima" onClick={() => {
            abrir({ ...rodadas, rodada: rodadas.rodada + 1 })
            if (rodadas.rodada === grupos.length && !treino) registrarRodada(`extra:${tipo}`, rodadas.acertos, grupos.length, tempo.ler())
          }}>{TEXTOS.proxima}</button>
          {/* Depois do botão: quatro países juntam muitas notas. */}
          <NotasDisputa paises={grupo.map((p) => p.alpha2)} />
        </>
      )}
    </section>
  )
}

// Quiz no mapa: achar países que são membros da organização (ou vizinhos do país). Cada país vale uma vez e fica marcado.
function Membros({ tipo, titulo, certos, formas }: { tipo: Tipo; titulo: string; certos: string[]; formas: Map<string, Item> }) {
  const [achados, setAchados] = useState<string[]>([])
  const [tentativas, setTentativas] = useState(0)
  const [ultimo, setUltimo] = useState<string | null>(null)
  const [errados, setErrados] = useState<string[]>([])
  const [mapa] = useState(() => mapaDosMembros(certos, [...formas.values()], LINHA_DISCUTIVEL[tipo]))
  const total = Math.min(RODADA, certos.filter((a) => formas.has(a)).length)
  const acabou = achados.length >= total
  const tempo = useAndamento(!acabou, tentativas > 0)
  const acertou = ultimo !== null && certos.includes(ultimo)
  // Um erro que era o começo de um toque duplo (zoom) é desfeito.
  const antesDoErro = useRef<{ ultimo: string | null; errados: string[]; t: number } | null>(null)
  const desfazerErro = () => {
    const antes = antesDoErro.current
    antesDoErro.current = null
    if (!antes || Date.now() - antes.t > 500) return
    setTentativas((n) => n - 1)
    setUltimo(antes.ultimo)
    setErrados(antes.errados)
  }
  const clicar = (tocado: string, sob: string[] = []) => {
    // Membro ainda não achado debaixo do dedo vale: tocar na Itália, perto de Roma, contava como Vaticano.
    const a = [tocado, ...sob].find((x) => certos.includes(x) && !achados.includes(x)) ?? tocado
    if (acabou || achados.includes(a)) return
    const certo = certos.includes(a)
    antesDoErro.current = certo ? null : { ultimo, errados, t: Date.now() }
    tocar(certo ? 'acerto' : 'erro')
    setTentativas((n) => n + 1)
    setUltimo(a)
    if (certo) {
      setAchados([...achados, a])
      if (achados.length + 1 === total) registrarRodada(`extra:${tipo}`, total, tentativas + 1, tempo.ler())
    }
    else if (!errados.includes(a)) setErrados([...errados, a])
  }
  const estados: Record<string, EstadoRegiao> = Object.fromEntries(achados.map((a) => [a, 'correto']))
  if (ultimo && !acertou) estados[ultimo] = 'errado'
  // No fim, todos os erros ficam marcados no mapa, além da lista.
  if (acabou) for (const a of errados) estados[a] = 'errado'
  return (
    <section className="perg">
      <div className="perg-barra">
        <span>{achados.length}/{total}</span>
      </div>
      <h2>{acabou ? TEXTOS.fimDeJogo : titulo}</h2>
      {/* Vazia, a linha guarda o lugar: sem isso, a primeira resposta empurrava o mapa e o toque seguinte errava. */}
      <p className={`perg-msg ${acertou ? 'certo' : 'errado'}`} role="status">{ultimo ? `${acertou ? '✓' : '×'} ${nome(ultimo)}` : '\u00a0'}</p>
      {acabou && (
        <>
          <Reacao parte={achados.length / tentativas} />
          <p className="placar-final">{TEXTOS.resultadoPerguntas(achados.length, tentativas)}</p>
          <button type="button" onClick={() => { tempo.zerar(); setAchados([]); setTentativas(0); setUltimo(null); setErrados([]) }}>{TEXTOS.jogarDeNovoPerguntas}</button>
        </>
      )}
      <div className="membros-mapa">
        <GeoMap {...mapa} telaCheia estados={estados} onClique={clicar} onDuplo={desfazerErro} />
        {ultimo && <DisputaNoMapa key={ultimo} alpha2={ultimo} nome={nome(ultimo)} />}
      </div>
      {acabou && <Erros erros={errados.map((a) => ({ pergunta: '', resposta: nome(a) }))} />}
    </section>
  )
}

// Países que têm bandeiras de estados no jogo, por continente.
export const PAISES_COM_BANDEIRAS = [...new Set([...Object.keys(ESTADOS).map((id) => id.slice(0, 2)), ...BANDEIRAS_REG.map((x) => x.pais), ...Object.keys(PACOTES)])].flatMap((a) => POR_CODIGO.get(a) ?? [])
const SEM_FORMAS = new Map<string, Item>()

// Bandeiras de estados e regiões: primeiro o país, separado por continente; depois o quiz só dele.
export function BandeirasEstados({ pais: so, onEscolher }: { pais?: string; onEscolher: (pais: string) => void }) {
  const [falhou, setFalhou] = useState(false)
  if (so) return <Escolhas tipo='bandeirasEstados' formas={SEM_FORMAS} so={so} />
  return (
    <section className="bandeiras-estados">
      {falhou && <p role="alert">{TEXTOS.erroDados}</p>}
      {[...new Set(PAISES_COM_BANDEIRAS.map((p) => p.continente))].map((c) => (
        <div key={c}>
          <h2><IconeContinente nome={c} />{nomeRegiao(c)}</h2>
          <div className="lista-botoes">
            {PAISES_COM_BANDEIRAS.filter((p) => p.continente === c).sort((a, b) => nome(a.alpha2).localeCompare(nome(b.alpha2), IDIOMA)).map((p) => (
              <button key={p.alpha2} type="button" onClick={() => void trazerBandeiras(p.alpha2).then(() => onEscolher(p.alpha2), () => setFalhou(true))}>
                <img src={BANDEIRAS[p.alpha2]} alt="" />
                {nome(p.alpha2)}
              </button>
            ))}
          </div>
        </div>
      ))}
    </section>
  )
}

const ORG = { membroUE: 'ue', membroMercosul: 'mercosul', membroOPEP: 'opep' } as const
// Países a achar nos quizzes de mapa (membros e fronteiras); nos outros, nada.
const certosNoMapa = (tipo: Tipo): string[] | undefined =>
  tipo in ORG ? QUIZ_PAISES.filter((p) => p.orgs.includes(ORG[tipo as keyof typeof ORG])).map((p) => p.cca2)
  : tipo in ALVO_FRONTEIRA ? VIZINHOS_ALVO[ALVO_FRONTEIRA[tipo as keyof typeof ALVO_FRONTEIRA]]
  : tipo in LINHA_DE ? LINHAS[LINHA_DE[tipo as keyof typeof LINHA_DE]].filter((a) => !LINHA_DISCUTIVEL[tipo]?.includes(a))
  : undefined

function Partida({ tipo, formas }: { tipo: Tipo; formas: Map<string, Item> }) {
  if (tipo === 'rota') return <Rota />
  if (tipo === 'ordem') return <Ordem tipo={tipo} valores={POPULACOES} instrucao={TEXTOS.extras.ordemInstrucao} unidade="" minimo={1.1} />
  if (tipo === 'ordemArea') return <Ordem tipo={tipo} valores={AREAS} instrucao={TEXTOS.extras.ordemAreaInstrucao} unidade=" km²" minimo={1.15} />
  if (tipo === 'membroUE' || tipo === 'membroMercosul' || tipo === 'membroOPEP') {
    return <Membros tipo={tipo} titulo={TEXTOS.extras.quizPaises.mapa(TEXTOS.extras.quizPaises.orgMapa[ORG[tipo]])} certos={certosNoMapa(tipo)!} formas={formas} />
  }
  if (tipo === 'fronteiraBR' || tipo === 'fronteiraCN' || tipo === 'fronteiraRU' || tipo === 'fronteiraIN' || tipo === 'fronteiraDE') {
    return <Membros tipo={tipo} titulo={TEXTOS.extras.quizPaises.mapaFronteira(nome(ALVO_FRONTEIRA[tipo]))} certos={certosNoMapa(tipo)!} formas={formas} />
  }
  if (tipo === 'linhaEquador' || tipo === 'linhaCancer' || tipo === 'linhaCapricornio' || tipo === 'linhaGreenwich') {
    return <Membros tipo={tipo} titulo={TEXTOS.extras.quizPaises.mapaLinha(TEXTOS.extras.tipos[tipo])} certos={certosNoMapa(tipo)!} formas={formas} />
  }
  return <Escolhas tipo={tipo} formas={formas} />
}

export function Extras({ paises, direto, onVoltar }: { paises: Item[]; direto?: Tipo; onVoltar: () => void }) {
  const [tipo, setTipo] = useState<Tipo | null>(direto ?? null)
  const [busca, setBusca] = useState('')
  const [formas] = useState(() => new Map(paises.filter((f) => POR_CODIGO.has(f.id) || f.id === 'AQ').map((f) => [f.id, f])))
  const sair = direto ? onVoltar : () => setTipo(null)
  useVoltaNivel(tipo !== null && !direto, sair)
  // Na lista, os mapas de membros e de fronteiras já vão sendo calculados: eram os que mais travavam ao abrir.
  useEffect(() => {
    if (!tipo) return adiantarMapas(TIPOS.flatMap((t) => { const certos = certosNoMapa(t); return certos ? [() => mapaDosMembros(certos, [...formas.values()], LINHA_DISCUTIVEL[t])] : [] }))
  }, [tipo, formas])
  if (tipo)
    return (
      <TelaComPausa favorito={`extra:${tipo}`} titulo={TEXTOS.extras.tipos[tipo]} icone={<IconeInicio nome="quebraCabeca" />} onVoltar={sair}>
        <Partida tipo={tipo} formas={formas} />
      </TelaComPausa>
    )
  const grupos = (Object.keys(GRUPOS) as (keyof typeof GRUPOS)[]).map((g) => ({ g, lista: GRUPOS[g].filter((t) => normalizar(TEXTOS.extras.tipos[t]).includes(normalizar(busca))) })).filter(({ lista }) => lista.length > 0)
  const marcaDe = marcas()
  return (
    <section>
      <CabecalhoTela titulo={TEXTOS.extras.titulo} icone={<IconeInicio nome="quebraCabeca" />} onVoltar={onVoltar} />
      <div className="busca">
        <input type="search" maxLength={60} value={busca} placeholder={TEXTOS.rotuloBusca} aria-label={TEXTOS.rotuloBusca} onChange={(ev) => setBusca(ev.target.value)} />
      </div>
      {busca.trim() && <p role="status">{TEXTOS.busca.resultados(grupos.reduce((n, { lista }) => n + lista.length, 0))}</p>}
      {grupos.map(({ g, lista }) => (
        <div key={g}>
          <h3 className="grupo-titulo">{TEXTOS.extras.grupos[g]}</h3>
          <div className="lista-botoes lista-quizzes">
            {lista.map((t) => (
              <button key={t} type="button" onClick={() => setTipo(t)}>
                {TEXTOS.extras.tipos[t]}
                {marcaDe([`extra:${t}`])}
              </button>
            ))}
          </div>
        </div>
      ))}
    </section>
  )
}
