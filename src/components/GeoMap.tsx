import { IconeInicio } from './IconesInicio'
import { memo, useCallback, useEffect, useId, useLayoutEffect, useMemo, useRef, useState, type KeyboardEvent, type ComponentProps, type ReactNode } from 'react'
import { geoDistance, geoPath } from 'd3-geo'
import { pointer, select } from 'd3-selection'
import { zoom, zoomIdentity, zoomTransform, type ZoomBehavior } from 'd3-zoom'
import type { Item } from '../data/geo'
import { comForma } from '../data/emTexto'
import { LOCALE_NUMEROS, TEXTOS } from '../textos'
import { ajustarVolta, alcanceLateral, alvoPerto, alvosSob, ALTURA, caixaDaParte, caixaEmGraus, caberNaFaixa, centroDe, cobrirPolos, faixaDaRegiao, FOLGA_DO_PAIS, prenderNoQuiz, prenderNosPolos, enquadrarMapa, contornoDe, meioDaArea, fazFronteira, FIPS_HAVAI, ilhasMinusculas, LARGURA, larguraDoQuiz, MARGEM, MARGEM_CONTINENTE, meioDoQuiz, subirDosBotoes, LUPA_MAXIMA, maiorParte, partePrincipal, medidasAdiantadas, medidasDosEuaAdiantadas, medidasDoPaisAdiantadas, poligonos, TAMANHO_AMPLIADO, TAMANHO_PEQUENO, unirCaixas, type Caixa, quemFoiTocado, vizinhaColada } from './mapaGeometria'
import { fundoLeve } from './mapaLeve'
import { carregarFonte, gerarRelevo, pintarRelevo, type Relevo, type Trecho } from './relevo'
import { lugarEm } from './relevoContas'
import { comTelaParada, FOLGA_PARADA, umPorQuadro } from './folga'
import { areaLivre, arrumarRotulos, copiaMaisPerto, pontosSob, quantoAndar, quantoCaber } from './rotulos'
import { tonsVizinhos } from './tons'
import { aquecerPlaca, criarMapaGl, type MapaGl, type Peca as PecaGl } from './mapaGl'
import { usePintou } from './usePintou'
import './GeoMap.css'

// 'parcial': acertou depois de errar. 'piscar': alvo revelado após 3 erros, pisca até ser clicado.
export type EstadoRegiao = 'neutro' | 'correto' | 'parcial' | 'errado' | 'revelado' | 'piscar'

// 'eua': Albers a partir de longitude/latitude; Alasca no lugar verdadeiro e Havaí num quadro.
// 'mundo': mapa-múndi com rolagem horizontal infinita. 'continente': mesmo mapa, mas o arraste fica limitado aos países do quiz. 'pais': abre ajustado aos estados de um país.
export type Enquadramento = 'mundo' | 'continente' | 'eua' | 'pais'

// Níveis de dificuldade do mapa: fronteiras visíveis; sem fronteiras; sem pistas (nada de destaque no hover nem nome depois do acerto).
export type Dificuldade = 'fronteiras' | 'sem-fronteiras' | 'sem-pistas'

// Ponto fixo sobre a posição real (capital de país sem forma, ou cidade dos EUA).
export interface Ponto {
  id: string
  nome: string
  lon: number
  lat: number
}

interface GeoMapProps {
  features: Item[]
  enquadramento: Enquadramento
  // Centro da projeção [lon, lat]; sem ele, a projeção centraliza nos próprios itens.
  centro?: [number, number]
  // Faixa de latitude [sul, norte] que o zoom inicial mostra (continente).
  faixaLat?: [number, number]
  pontos?: Ponto[]
  // Contorno só para enquadrar e desenhar (não clicável), ex.: o estado de um quiz de cidades.
  contorno?: Item[]
  // Terra de fora do quiz (continente): desenhada em verde escuro, sem clique e sem influenciar o enquadramento.
  contexto?: Item[]
  estados?: Record<string, EstadoRegiao>
  // Cor fixa por região (ex.: domínio de cada estado), sobrepõe a cor padrão.
  cores?: Record<string, string>
  dificuldade?: Dificuldade
  // Jogo em tela cheia: o mapa ocupa todo o espaço disponível e não tem botão de zoom.
  telaCheia?: boolean
  // Id cujo nome aparece na frente da região (alvo revelado).
  mostrarNome?: string
  // Id clicado por engano: o nome dele aparece enquanto está vermelho.
  mostrarErro?: string
  // `sob`: pontos cobertos pelo ponto tocado.
  onClique?: (id: string, sob?: string[]) => void
  // Toque duplo (zoom): o primeiro toque já valeu como resposta, e o jogo pode desfazer.
  onDuplo?: () => void
  // Modo estudo: mostra a latitude e a longitude do ponto tocado.
  coordenadas?: boolean
  // Posição do usuário [lon, lat], desenhada como ponto azul (modo estudo).
  posicao?: [number, number]
  // Nomes fixos sobre o mapa (ilhas, no estudo).
  nomes?: { lon: number; lat: number; nome: string }[]
}

// Só redesenha quando os dados ou o estado das regiões mudam; o cronômetro do jogo não força nova geometria.
// Desenhar o mapa leva mais de 1 s em celular lento, com a tela anterior parada: o toque parecia não ter valido.
// Em tela cheia, a tela nova aparece primeiro (o lugar do mapa já com o tamanho certo), o mapa é calculado em pedaços e entra em seguida.
export const GeoMap = memo(function GeoMap(props: ComponentProps<typeof GeoMapBase>) {
  const pintou = usePintou(!props.telaCheia)
  const mapa = <GeoMapBase {...props} />
  if (!props.telaCheia) return mapa
  const lugar = <div className="geomap tela-cheia" />
  return pintou ? <ComMapaPronto mapa={props} lugar={lugar}>{mapa}</ComMapaPronto> : lugar
})

// Listas padrão fixas: um [] novo a cada render refaria toda a geometria do mapa a cada tique do cronômetro.
const SEM_PONTOS: Ponto[] = []
const SEM_ITENS: Item[] = []
const COPIAS = [-1, 0, 1, 2]
// Os testes montam o mapa fora do navegador, sem matchMedia.
const semMouse = () => typeof matchMedia !== 'undefined' && matchMedia('(hover: none)').matches
// Um elemento de cada, sem desenho: o WebGL lê deles as cores do CSS.
const AMOSTRAS = ['relevo', 'vao', 'contexto', 'contexto tom-1', 'contexto tom-2', 'contexto tom-3', 'contorno', 'quadro', 'ilhota-borda', 'rio']
const retangulo = ([x, y, w, h]: readonly [number, number, number, number]) => `M${x},${y}L${x + w},${y}L${x + w},${y + h}L${x},${y + h}Z`
// Quanto do mundo repetido fica pronto além de cada lado da tela, em larguras do desenho: aparece ao arrastar, antes de redesenhar.
const FOLGA_ARRASTE = 0.5
// Distância, em pixels da tela, em que o dedo ainda acerta uma ilhota ou cidade. Folga maior atrapalharia o toque duplo que aproxima.
const RAIO_TOQUE = 16
// Cidades a menos disto uma da outra, em pixels da tela, não dá para escolher com o dedo: o toque aproxima em vez de responder.
const AMONTOADAS = 8
// Países menores que isto na tela, em pixels, podem ficar três ou mais debaixo da ponta do dedo (mundo inteiro no celular).
const PAIS_MIUDO = 24
const PONTA_DO_DEDO = 4
// Continente abre aproximado; a pessoa afasta até a área inteira do quiz, e arrasta para ver os extremos.
const ZOOM_INICIAL_CONTINENTE = 1.5
// Ilhas menores que isto (em pixels do mapa) ganham um círculo de toque transparente, para o dedo acertar.
const LIMITE_PEQUENA = 20
// Microestados encravados num vizinho (Vaticano e San Marino, dentro da Itália): a lupa vale mesmo tocando o vizinho.
const ENCRAVADOS = new Set(['VA', 'SM'])
// Caixa do país em graus: dois países se tocam se as caixas se cruzam.
const cruzam = (a: Caixa, b: Caixa) => a[0][0] <= b[1][0] && b[0][0] <= a[1][0] && a[0][1] <= b[1][1] && b[0][1] <= a[1][1]

// Faixa de latitude do quiz: do polo sul (a Antártida fica reta lá embaixo) se o quiz chega perto dele, senão a menor latitude do quiz; até um pouco acima da maior.
function faixaDosItens(features: Item[]): [number, number] | undefined {
  let sul = 90
  let norte = -90
  for (const f of features) {
    const [[, a], [, b]] = caixaEmGraus(f)
    sul = Math.min(sul, a)
    norte = Math.max(norte, b)
  }
  if (!Number.isFinite(sul) || !Number.isFinite(norte)) return undefined
  return [sul < -50 ? -90 : Math.floor(sul) - 2, Math.min(90, Math.ceil(norte) + 1)]
}

function calcularMapa(features: Item[], enquadramento: Enquadramento, centro: [number, number] | undefined, faixaLat: [number, number] | undefined, pontos: Ponto[], contorno: Item[], fundo: Item[], lupa: boolean) {
  const contexto = enquadramento === 'continente' || enquadramento === 'pais' ? fundoLeve(features.length ? features : contorno, fundo) : fundo
  // Mundo só com cidades: os países são fundo, mas é por eles que o mapa se enquadra.
  const { projecao, quadros = [], vbW, vbH, periodo, limites, partes: medidas, medir } = enquadrarMapa(features.length || enquadramento !== 'mundo' ? features : fundo, enquadramento, contorno, centro, pontos)
  const caminho = geoPath(projecao)
  const caminhos = new Map(quadros.flatMap((q) => q.ids.map((id) => [id, geoPath(q.projecao)] as const)))
  const desenho = (id: string) => caminhos.get(id) ?? caminho
  // Caixa de cada parte do país no desenho, medida uma vez: projetar de novo a cada uso travava a abertura por segundos no celular.
  const partesDe = new Map<Item, Caixa[]>(medidas)
  const partes = (f: Item) => {
    let l = partesDe.get(f)
    if (!l) {
      l = poligonos(f).map(medir ?? ((coordinates) => caixaDaParte(caminho, coordinates)))
      partesDe.set(f, l)
    }
    return l
  }
  // Guardada: a caixa das ilhas em quadro era medida de novo quatro vezes.
  const caixas = new Map<Item, Caixa>()
  const caixaDe = (f: Item): Caixa => {
    let c = caixas.get(f)
    if (!c) caixas.set(f, (c = caminhos.get(f.id)?.bounds(f) ?? unirCaixas(partes(f))))
    return c
  }
  // Contorno detalhado (d) e leve (dLeve), cada um calculado só quando é usado.
  const caminhosDe = (f: Item, caminhoDe: typeof caminho) => {
    const leve = f.leve
    let d: string | undefined
    let dLeve: string | undefined
    const detalhado = () => (d ??= contornoDe(caminhoDe, f.geometry) ?? '')
    return {
      get d() {
        return detalhado()
      },
      get dLeve() {
        return (dLeve ??= leve ? (contornoDe(caminhoDe, leve) ?? detalhado()) : detalhado())
      },
    }
  }
  const havai = quadros.find((q) => q.ids.includes(FIPS_HAVAI))?.projecao
  // Região pequena (ex.: Mônaco) ganha um alvo de clique invisível no centro: ela aparece só no contorno.
  const alvos = features.flatMap((f) => {
    const d = desenho(f.id)
    const pequeno = ([[x0, y0], [x1, y1]]: [[number, number], [number, number]]) => x1 - x0 < LIMITE_PEQUENA && y1 - y0 < LIMITE_PEQUENA
    const ponto = (cx: number, cy: number) => (Number.isFinite(cx) && Number.isFinite(cy) ? [{ id: f.id, cx, cy }] : [])
    const [[x0, y0], [x1, y1]] = caixaDe(f)
    if (pequeno([[x0, y0], [x1, y1]])) {
      const c = meioDaArea(d, f.geometry)
      return ponto(Number.isFinite(c[0]) ? c[0] : (x0 + x1) / 2, Number.isFinite(c[1]) ? c[1] : (y0 + y1) / 2)
    }
    // País de várias ilhas espalhadas (ex.: Kiribati): cada ilha pequena ganha o seu alvo.
    if (f.geometry.type !== 'MultiPolygon') return []
    return f.geometry.coordinates.flatMap((coordinates, i) => {
      const c = caminhos.has(f.id) ? d.bounds({ type: 'Polygon', coordinates }) : partes(f)[i]
      // Numa ilhota, o meio da caixa já medida serve de alvo: projetar de novo atrasava a abertura.
      return pequeno(c) ? ponto((c[0][0] + c[1][0]) / 2, (c[0][1] + c[1][1]) / 2) : []
    })
  })
  const xy = pontos.flatMap((p) => {
    // Cidades do Havaí vão para o quadro.
    const q = (havai && p.lon < -150 && p.lat < 25 ? havai : projecao)([p.lon, p.lat])
    return q && Number.isFinite(q[0]) ? [{ ...p, cx: q[0], cy: q[1] }] : []
  })
  // Quiz de cidades muito juntas num estado grande: guarda a caixa delas para abrir já aproximado.
  const caixaPontos = features.length === 0 && xy.length > 1
    ? [Math.min(...xy.map((p) => p.cx)), Math.min(...xy.map((p) => p.cy)), Math.max(...xy.map((p) => p.cx)), Math.max(...xy.map((p) => p.cy))]
    : undefined
  // Vizinhos juntos por quadrado do mapa. Num desenho só, o mundo inteiro era repintado a cada movimento; um por país são centenas, e o quiz demorava a abrir.
  const juntarPorArea = (lista: { d: string; dLeve: string }[], caixas: Caixa[]) => {
    const lado = vbW / 6
    const areas = new Map<string, { d: string; dLeve: string }[]>()
    lista.forEach((c, i) => {
      const [[x0, y0], [x1, y1]] = caixas[i]
      const onde = `${Math.floor((x0 + x1) / 2 / lado)},${Math.floor((y0 + y1) / 2 / lado)}`
      areas.set(onde, [...(areas.get(onde) ?? []), c])
    })
    const grupos = [...areas.values()].map((paises) => {
      let d: string | undefined
      let dLeve: string | undefined
      return {
        get d() {
          return (d ??= paises.map((c) => c.d).join(''))
        },
        get dLeve() {
          return (dLeve ??= paises.map((c) => c.dLeve).join(''))
        },
      }
    })
    // Um por um, para o recorte do relevo: o navegador erra ao unir um desenho só muito complexo.
    return { lista, grupos }
  }
  // Zoom inicial de continente: com faixa de latitude, abre mostrando só essa faixa (ex.: Europa).
  // Faixa de latitude: o zoom inicial mostra essa altura na tela (medida no efeito de zoom).
  // Centro horizontal: o meio dos países do quiz.
  const caixasQuiz = features.flatMap(partes)
  const [[qx0], [qx1]] = unirCaixas(caixasQuiz)
  let faixaV: { span: number; largura?: number; lados?: [number, number] } | undefined
  let foco: [number, number] = [vbW / 2, vbH / 2]
  const faixa = faixaLat ?? (enquadramento === 'continente' ? faixaDosItens(features) : undefined)
  if (enquadramento === 'continente' && faixa && faixa[1] - faixa[0] > 180) {
    // Faixa inteira: abre mostrando o desenho todo, sem zoom nem deslocamento (span infinito dá k = 1).
    faixaV = { span: Infinity }
  } else if (enquadramento === 'continente' && faixa) {
    // A projeção já gira pela longitude do meio do quiz (com ou sem centro definido).
    const lon = -(projecao as { rotate(): number[] }).rotate()[0]
    const y0 = projecao([lon, faixa[0]])![1]
    const y1 = projecao([lon, faixa[1]])![1]
    faixaV = { span: Math.abs(y1 - y0), largura: qx1 - qx0, lados: larguraDoQuiz(features, projecao, partes) }
    // Centro horizontal: o meio dos países do quiz, para as duas pontas (oeste e leste) ficarem nas bordas.
    // Na vertical, o meio do desenho, e não a latitude média: a projeção achata perto do polo, e o sul da Europa abria embaixo da resposta.
    foco = [(qx0 + qx1) / 2, (y0 + y1) / 2]
  }
  // Mapa que abre aproximado (continente) precisa de menos aumento: mede pela altura que aparece na tela.
  const escala = faixaV && Number.isFinite(faixaV.span) ? Math.min(1.4, faixaV.span / 600) : 1
  // Faixa horizontal ocupada por uma volta do desenho: as cópias fora da tela não são mostradas.
  const [[fx0], [fx1]] = unirCaixas([...features, ...contexto].flatMap(partes))
  const vizinhos = contexto.filter((f) => !f.vao)
  const todosItens = [...features, ...contexto, ...contorno]
  const area = unirCaixas(todosItens.flatMap(partes))
  // Onde cada parte do quiz aparece: a ilha com quadro conta no quadro dela.
  const caixasNaTela = quadros.length ? features.flatMap((f) => (caminhos.has(f.id) ? [caixaDe(f)] : partes(f))) : caixasQuiz
  const area2 = ([[a, b], [c, d]]: Caixa) => (c - a) * (d - b)
  const meioDaMaior = (f: Item): [number, number] => {
    const [[a, b], [c, d]] = (caminhos.has(f.id) ? [caixaDe(f)] : partes(f)).reduce((m, x) => (area2(x) > area2(m) ? x : m))
    return [(a + c) / 2, (b + d) / 2]
  }
  const centros = features.flatMap((f): [number, number][] => {
    return caminhos.has(f.id) || partes(f).length ? [meioDaMaior(f)] : []
  }).concat(xy.map((p) => [p.cx, p.cy]))
  return {
    caixasQuiz,
    caixasNaTela,
    centros,
    meioY: meioDoQuiz(features.map(partes)),
    escala,
    projecao,
    area,
    faixa: [fx0, fx1] as [number, number],
    // Os aumentados pela lupa vão por último, para ficarem por cima dos vizinhos.
    regioes: features.map((f) => {
      // A lupa só age em ilha que não encosta em outra terra, ou em microestado encravado.
      const isolada = () => !todosItens.some((g) => g !== f && cruzam(caixaEmGraus(f), caixaEmGraus(g)))
      const caminhoDe = desenho(f.id)
      const [[a0, b0], [a1, b1]] = caixaDe(f)
      const tamanho = Math.max(a1 - a0, b1 - b0)
      // País inteiro pequeno (ilha, microestado): fino, e a lupa aumenta ele no próprio lugar, com a forma preservada.
      const miudo = tamanho > 0 && tamanho < TAMANHO_PEQUENO * escala
      // Ilha por ilha: as caixas de dois atóis vizinhos se cruzam sem que eles se encostem.
      const semVizinho = () => !todosItens.some((g) => g !== f && cruzam(caixaEmGraus(f), caixaEmGraus(g)) && partes(g).some((q) => partes(f).some((p) => cruzam(p, q))))
      // País maior: o retângulo dos Estados Unidos cobre as Bahamas, então vale a fronteira de verdade. Sem isso, Honduras e Panamá, cheios de ilhotas, ganhavam traço grosso.
      const semFronteira = () => !todosItens.some((g) => g !== f && cruzam(caixaEmGraus(f), caixaEmGraus(g)) && fazFronteira(f, g))
      const ilhota = (fator: number) => enquadramento !== 'eua' && ilhasMinusculas(partes(f), escala / fator) && (!miudo && enquadramento !== 'pais' ? semFronteira() : semVizinho())
      if (lupa && miudo && (isolada() || ENCRAVADOS.has(f.id))) {
        const cheio = (TAMANHO_AMPLIADO * escala) / tamanho
        const fator = Math.min(LUPA_MAXIMA, cheio)
        const cx = (a0 + a1) / 2
        const cy = (b0 + b1) / 2
        // O aumento diminui conforme a pessoa aproxima (--lupa): fixo, a Jamaica cobria o Haiti. O Vaticano, que nem com o máximo fica visível, continua no máximo.
        const tf = { transform: `translate(${cx}px, ${cy}px) scale(max(1, min(${fator.toFixed(3)}, ${cheio.toFixed(3)} * var(--lupa, 1)))) translate(${-cx}px, ${-cy}px)` }
        const d = caminhoDe(f) ?? ''
        return { id: f.id, d, dLeve: d, tf, lupa: { cx, cy, fator, cheio }, ampliado: true, ilhota: ilhota(fator), meio: [cx, cy] as [number, number] }
      }
      // assign, e não espalhar: espalhar calcularia os dois contornos já.
      return Object.assign(caminhosDe(f, caminhoDe), { id: f.id, tf: undefined, lupa: undefined, ampliado: false, ilhota: ilhota(1), meio: meioDaMaior(f) })
    }).sort((a, b) => Number(a.ampliado) - Number(b.ampliado)),
    alvos,
    faixaV,
    foco,
    pontosXY: xy,
    contornoPath: contorno.map((f) => ({ id: f.id, d: contornoDe(desenho(f.id), f.geometry) ?? '' })),
    // Vizinhos num desenho só: eram centenas de elementos, vezes as quatro cópias do mundo.
    contextoPath: juntarPorArea(vizinhos.map((f) => caminhosDe(f, desenho(f.id))), vizinhos.map(caixaDe)),
    vaos: contexto.filter((f) => f.vao).map((f) => caminhosDe(f, desenho(f.id))),
    desenho,
    quadros,
    caixaPontos,
    // Mapa que abre inteiro não repete o desenho na horizontal: os pontos (cidades) não têm cópia e sumiriam.
    periodo: faixaV?.span === Infinity ? 0 : periodo,
    vbW,
    vbH,
    limites,
  }
}

// As telas montam a lista de países de novo a cada mudança (filtro, aviso de bloqueio). Lista igual à de antes conta como a mesma:
// senão o mapa inteiro era recalculado, travava o celular e perdia o zoom da pessoa.
const LISTAS: Item[][] = []
export function mesmaLista(lista: Item[]): Item[] {
  const igual = LISTAS.find((l) => l === lista || (l.length === lista.length && l.every((a, i) => a.geometry === lista[i].geometry && a.id === lista[i].id && a.properties.name === lista[i].properties.name)))
  if (igual) return igual
  LISTAS.unshift(lista)
  LISTAS.length = Math.min(LISTAS.length, 12)
  return lista
}

// Os últimos mapas ficam prontos: voltar de um quiz para a lista de países não calcula tudo outra vez.
// O desenho não usa o nome das regiões: o quiz de capitais aproveita o mapa do quiz de estados.
type Peca = Partial<Item & Ponto> | number
const mesmaPeca = (a: Peca, b: Peca) => a === b || (typeof a === 'object' && typeof b === 'object' && a.id === b.id && a.geometry === b.geometry && a.nome === b.nome && a.lon === b.lon && a.lat === b.lat)
const mesmoDesenho = (a: unknown, b: unknown) => a === b || (Array.isArray(a) && Array.isArray(b) && a.length === b.length && a.every((x, i) => mesmaPeca(x, b[i])))
const PRONTOS: { chave: unknown[]; mapa: ReturnType<typeof calcularMapa> }[] = []
// Com os contornos também calculados: só medido, o mapa ainda parava a tela ao abrir.
const COMPLETOS = new WeakSet<object>()
const jaPronto = (chave: unknown[]) => PRONTOS.find((p) => p.chave.every((v, i) => mesmoDesenho(v, chave[i])))
function mapaPronto(...chave: Parameters<typeof calcularMapa>) {
  const pronto = jaPronto(chave)
  if (pronto) return pronto.mapa
  const mapa = calcularMapa(...chave)
  PRONTOS.unshift({ chave, mapa })
  // 8: os quizzes de membros e fronteiras.
  PRONTOS.length = Math.min(PRONTOS.length, 8)
  return mapa
}

// O texto do contorno nasce em milhares de pedaços, e o navegador só os junta ao usar: ler uma letra junta já, fora do gesto.
const preparar = (d?: string) => void d?.charCodeAt(0)

const abreLeve = (features: Item[], enquadramento: Enquadramento) => enquadramento === 'mundo' || features.some((f) => f.leve)

// Calcula o mapa na folga, enquanto a pessoa escolhe o modo: o quiz abre com ele pronto. Devolve como cancelar.
export function adiantarMapa({ features, enquadramento, centro, faixaLat, pontos = SEM_PONTOS, contorno = SEM_ITENS, contexto = SEM_ITENS }: GeoMapProps, depois?: () => void, quando: typeof umPorQuadro = comTelaParada): () => void {
  let medidas: (() => unknown)[] | undefined
  let cancelar = quando(function medir(prazo) {
    medidas ??= enquadramento === 'mundo' || enquadramento === 'continente' ? medidasAdiantadas(features, [...contorno, ...(enquadramento === 'mundo' ? contexto : fundoLeve(features.length ? features : contorno, contexto))], centro) : enquadramento === 'pais' ? medidasDoPaisAdiantadas(features, contorno, fundoLeve(features.length ? features : contorno, contexto), centro, pontos) : medidasDosEuaAdiantadas([...features, ...contorno, ...contexto])
    while (medidas.length && prazo.timeRemaining() > FOLGA_PARADA) medidas.pop()!()
    if (medidas.length) {
      cancelar = quando(medir)
      return
    }
    const mapa = mapaPronto(features, enquadramento, centro, faixaLat, pontos, contorno, contexto, document.documentElement.dataset.lupa === 'sim')
    const { regioes, contextoPath, vaos } = mapa
    const fila = [...vaos, ...contextoPath.grupos, ...contextoPath.lista, ...regioes]
    const leve = abreLeve(features, enquadramento)
    cancelar = quando(function contornos(prazo) {
      do {
        const r = fila.pop()
        preparar(leve ? r?.dLeve : r?.d)
      } while (fila.length && prazo.timeRemaining() > FOLGA_PARADA)
      if (fila.length) cancelar = quando(contornos)
      else {
        COMPLETOS.add(mapa)
        // A mesma lista que o mapa vai usar ao abrir: com outra, igual por dentro, a conta era refeita no toque em "Jogar".
        tonsVizinhos(mesmaLista(features))
        // Mapa realista: ler a imagem da Terra era metade da espera pelo relevo.
        if (document.documentElement.dataset.realista === 'sim') carregarFonte().catch(() => {})
        depois?.()
      }
    })
  })
  return () => cancelar()
}

// O que vem com o mapa só entra com ele calculado, um pedaço por quadro, e o título aparece antes: na lista de cidades da Espanha, a conta parava a tela por 0,2 s num celular lento.
export function ComMapaPronto({ mapa, lugar, children }: { mapa: GeoMapProps; lugar?: ReactNode; children: ReactNode }) {
  const { features, enquadramento, centro, faixaLat, pontos = SEM_PONTOS, contorno = SEM_ITENS, contexto = SEM_ITENS } = mapa
  const [pronto, setPronto] = useState(() => COMPLETOS.has(jaPronto([features, enquadramento, centro, faixaLat, pontos, contorno, contexto, document.documentElement.dataset.lupa === 'sim'])?.mapa ?? {}))
  const inicial = useRef(mapa)
  useEffect(() => (pronto ? undefined : adiantarMapa(inicial.current, () => setPronto(true), umPorQuadro)), [pronto])
  return pronto ? children : lugar
}

// O que não muda de um mapa para outro (limites e centro de cada país), país por país, nas folgas; por fim, a placa de vídeo. Devolve como cancelar.
export function adiantarPaises(paises: Item[]): () => void {
  const fila = [...paises]
  let cancelar = comTelaParada(function medir(prazo) {
    while (fila.length && prazo.timeRemaining() > FOLGA_PARADA) {
      const f = fila.pop()!
      caixaEmGraus(f)
      centroDe(f)
    }
    cancelar = comTelaParada(fila.length ? medir : aquecerPlaca)
  })
  return () => cancelar()
}

// Vários mapas, um de cada vez: na lista que leva a eles, ainda não se sabe qual a pessoa vai abrir.
export function adiantarMapas(mapas: (() => GeoMapProps)[]): () => void {
  let parar = () => {}
  const proximo = (i: number) => {
    if (mapas[i]) parar = adiantarMapa(mapas[i](), () => proximo(i + 1))
  }
  proximo(0)
  return () => parar()
}

function GeoMapBase({ features: itens, enquadramento, centro, faixaLat, pontos = SEM_PONTOS, contorno: borda = SEM_ITENS, contexto: volta = SEM_ITENS, estados = {}, cores, dificuldade = 'fronteiras', telaCheia = false, mostrarNome, mostrarErro, onClique, onDuplo, coordenadas, nomes, posicao }: GeoMapProps) {
  const features = mesmaLista(itens)
  const contorno = mesmaLista(borda)
  const fundo = mesmaLista(volta)
  const svgRef = useRef<SVGSVGElement>(null)
  const gRef = useRef<SVGGElement>(null)
  const zoomRef = useRef<ZoomBehavior<SVGSVGElement, unknown> | null>(null)
  const arrastou = useRef(false)
  const abriuGrupo = useRef(0)
  const fimRef = useRef(false)
  const dedoRef = useRef<{ clientX: number; clientY: number } | null>(null)
  const onDuploRef = useRef(onDuplo)
  useEffect(() => {
    onDuploRef.current = onDuplo
  })
  const periodoRef = useRef(0)
  const copiasRef = useRef<(SVGGElement | null)[]>([])
  const faixaRef = useRef<[number, number]>([0, 0])
  const centrosRef = useRef<[number, number][]>([])
  const vbWRef = useRef(LARGURA)

  // Lido ao montar, como o mapa realista.
  const lupa = document.documentElement.dataset.lupa === 'sim'
  // Caminhos calculados uma vez por dado; o zoom não recalcula nada.
  const { faixa, regioes, alvos, pontosXY, faixaV, foco, contornoPath, contextoPath, vaos, desenho, quadros, caixaPontos, periodo, limites, vbW, vbH, projecao, area, escala, caixasQuiz, caixasNaTela, centros, meioY } = useMemo(
    () => mapaPronto(features, enquadramento, centro, faixaLat, pontos, contorno, fundo, lupa),
    [features, enquadramento, centro, faixaLat, pontos, contorno, fundo, lupa],
  )
  // Tocar no mar do quadro vale pela ilha, quando ela está sozinha nele e é do quiz.
  const soDele = (q: (typeof quadros)[number]) => (q.ids.length === 1 && regioes.some((r) => r.id === q.ids[0]) ? q.ids[0] : undefined)
  // Lido ao montar: a chave fica nas Configurações, fora da tela do mapa.
  // Ajustes mudados na pausa valem na hora: o mapa relê e se pinta de novo.
  const [, relerAjustes] = useState(0)
  useEffect(() => {
    const vigia = new MutationObserver(() => {
      relerAjustes((v) => v + 1)
      pintarRef.current()
    })
    vigia.observe(document.documentElement, { attributes: true, attributeFilter: ['data-realista', 'data-mapa-escuro'] })
    return () => vigia.disconnect()
  }, [])
  const realista = document.documentElement.dataset.realista === 'sim'
  // Rios e lagos: a chave fica nas Configurações e o arquivo só é carregado quando ela está ligada.
  const mostrarRios = document.documentElement.dataset.rios === 'sim'
  const [riosDados, setRiosDados] = useState<Item[]>()
  useEffect(() => {
    if (!mostrarRios) return
    let vivo = true
    import('../data/rios.json').then((m) => vivo && setRiosDados(comForma(m.default as unknown as Item[])))
    return () => {
      vivo = false
    }
  }, [mostrarRios])
  // Um desenho por rio: todos num só, o mundo inteiro era repintado a cada movimento.
  const riosD = useMemo(() => riosDados?.map((r) => desenho('')({ type: 'Feature', geometry: r.geometry, properties: {} }) ?? ''), [riosDados, desenho])
  // Só nos mapas de estados (ids FIPS ou com traço): nos de países o mar e os vizinhos já separam.
  const tons = useMemo(() => tonsVizinhos(features), [features])
  // Mundo só com cidades: o fundo ganha os tons. A placa de vídeo desenha país por país; sem ela, vão juntos, numa cor só.
  const tomDoFundo = useMemo(() => {
    if (features.length || enquadramento !== 'mundo' || !fundo.length) return undefined
    const t = tonsVizinhos(fundo)
    return fundo.filter((f) => !f.vao).map((f) => t[f.id])
  }, [features, enquadramento, fundo])
  const recorte = useId()
  const [relevo, setRelevo] = useState<Relevo & { chao: Record<string, string> }>()
  // Posto antes de qualquer espera: quem chegar por último, o relevo ou a placa de vídeo, vê o outro.
  const relevoRef = useRef<Relevo>(undefined)
  // Com o mapa parado, pinta de novo o trecho à vista, com o terreno nítido.
  const nitidoRef = useRef(() => {})
  // No celular em pé, a cópia do meio enche a tela ao abrir, e a placa de vídeo logo desenha as outras: as quatro dobravam a espera. Sem a placa, entram todas.
  const [todasAsCopias, setTodasAsCopias] = useState(() => !semMouse() || innerWidth > innerHeight)
  const aplicarRef = useRef(() => {})
  useEffect(() => {
    const [[x0, y0], [x1, y1]] = area
    if (!realista || !(x1 > x0 && y1 > y0)) return
    let vivo = true
    const caixa: [[number, number], [number, number]] = [
      // Na altura, mais que na largura: no celular em pé o relevo acabava antes da tela e a última linha virava riscos.
      [Math.max(x0, -LARGURA), Math.max(y0, -2 * ALTURA)],
      [Math.min(x1, 2 * LARGURA), Math.min(y1, 3 * ALTURA)],
    ]
    // Se a imagem falhar, o mapa continua no desenho normal.
    let href = ''
    // Cor do terreno no meio de cada ilhota, para o ponto que marca o lugar dela de longe.
    const ilhotas = regioes.filter((p) => p.ilhota)
    gerarRelevo(projecao, caixa, quadros, ilhotas.map((p) => lugarEm(projecao, quadros, p.meio)!)).then(async ({ relevo: r, cores }) => {
      href = r.href
      // O recorte usa os contornos detalhados: calculados todos juntos, o mapa parava quando o relevo entrava.
      let inicio = performance.now()
      for (const c of [...vaos, ...contextoPath.lista, ...regioes, ...contornoPath]) {
        if (!vivo) break
        void c.d
        if (performance.now() - inicio < 8) continue
        await new Promise((ok) => setTimeout(ok))
        inicio = performance.now()
      }
      if (vivo) relevoRef.current = r
      if (vivo) await glRef.current?.porRelevo(r, () => svgRef.current?.querySelector('.amostras .relevo') ?? null)
      const chao = Object.fromEntries(ilhotas.map((p, i) => [p.id, `rgb(${cores[4 * i]} ${cores[4 * i + 1]} ${cores[4 * i + 2]})`]))
      if (vivo) setRelevo({ ...r, chao })
      else URL.revokeObjectURL(href)
      nitidoRef.current()
    }).catch(() => {})
    let ultimo: (Trecho & { gl: MapaGl }) | undefined
    let pedidos = 0
    nitidoRef.current = () => {
      const [svg, gl, base] = [svgRef.current, glRef.current, relevoRef.current]
      if (!vivo || !svg || !gl || !base) return
      const tela = svg.getBoundingClientRect()
      const escala = Math.min(tela.width / vbW, tela.height / vbH)
      const t = zoomTransform(svg)
      // Três quartos dos pontos da tela: a fonte raramente tem mais que isso para mostrar.
      const pontos = escala * t.k * devicePixelRatio * 0.75
      if (!(pontos > base.pontos * 1.3)) return
      // Em qual cópia do mundo o meio da tela está.
      const meio = (vbW / 2 - t.x) / t.k
      const copia = periodo > 0 ? Math.round((meio - base.x - base.width / 2) / periodo) * periodo : 0
      const trecho = (folga: number) => {
        const [l, a] = [tela.width * folga / escala / t.k, tela.height * folga / escala / t.k]
        const [x, y] = [meio - copia, (vbH / 2 - t.y) / t.k]
        return [[Math.max(base.x, x - l), Math.max(base.y, y - a)], [Math.min(base.x + base.width, x + l), Math.min(base.y + base.height, y + a)]] as [[number, number], [number, number]]
      }
      const [[x0, y0], [x1, y1]] = trecho(0.5)
      if (!(x1 > x0 && y1 > y0)) return
      if (ultimo?.gl === gl && ultimo.pontos > pontos * 0.7 && x0 >= ultimo.x && y0 >= ultimo.y && x1 <= ultimo.x + ultimo.width && y1 <= ultimo.y + ultimo.height) return
      const n = ++pedidos
      pintarRelevo(projecao, trecho(0.65), quadros, [], pontos).then(async ({ trecho: novo }) => {
        if (!vivo || n !== pedidos || glRef.current !== gl) return
        await gl.porNitido(novo)
        ultimo = { ...novo, gl }
        if (vivo) redesenharGl.current()
      }).catch(() => {})
    }
    return () => {
      vivo = false
      relevoRef.current = undefined
      nitidoRef.current = () => {}
      setRelevo(undefined)
      if (href) URL.revokeObjectURL(href)
    }
  }, [realista, projecao, quadros, area, vaos, contextoPath, regioes, contornoPath, periodo, vbW, vbH])
  const inicialRef = useRef(zoomIdentity)
  // Mapa desenhado pela placa de vídeo. Enquanto não fica pronto, ou se o aparelho não tem WebGL, vale o SVG.
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const glRef = useRef<MapaGl | undefined>(undefined)
  const pintarRef = useRef<() => void>(() => {})
  const redesenharGl = useRef<() => void>(() => {})
  // Formas invisíveis do svg (mouse, teclado e leitor de tela) ainda por acertar com o zoom atual.
  // O país num ponto da tela, pela malha; sem WebGL, quem chama pergunta ao navegador.
  const regiaoNaTela = useCallback(() => {
    const [gl, canto] = [glRef.current, canvasRef.current?.getBoundingClientRect()]
    return gl && canto && ((x: number, y: number) => gl.regiaoEm(x - canto.left, y - canto.top)?.id)
  }, [])
  const formasRef = useRef<SVGGElement>(null)
  const mexendoRef = useRef(false)
  const acertarRef = useRef<(() => void) | undefined>(undefined)
  const [comGl, setComGl] = useState(false)
  const [placaVoltou, setPlacaVoltou] = useState(0)
  const [telaNova, setTelaNova] = useState(0)
  // O celular nem sempre devolve a placa de vídeo que tirou, e o mapa ficava no desenho lento até o fim do quiz: troca o canvas. Até 3 vezes, até a pessoa sair do app e voltar.
  const jaTevePlaca = useRef(false)
  const recuperarRef = useRef(() => {})
  useEffect(() => {
    let espera = 0
    let tentativas = 0
    recuperarRef.current = () => {
      clearTimeout(espera)
      if (document.hidden || !jaTevePlaca.current || tentativas >= 3) return
      espera = window.setTimeout(() => {
        const placa = canvasRef.current?.getContext('webgl2')
        if (document.hidden || (placa && !placa.isContextLost())) return
        tentativas++
        setTelaNova((v) => v + 1)
      }, 700 * 2 ** tentativas)
    }
    const voltou = () => {
      tentativas = 0
      recuperarRef.current()
    }
    document.addEventListener('visibilitychange', voltou)
    return () => {
      clearTimeout(espera)
      document.removeEventListener('visibilitychange', voltou)
    }
  }, [])
  const poloRef = useRef<number | undefined>(undefined)
// Continente no zoom mínimo: só arrasta na horizontal (o mar em cima e embaixo não aparece).
const travarVertical = useRef(false)
  // Bolinha já respondida que foi tocada: o nome dela aparece mesmo com o mapa cheio.
  const [tocado, setTocado] = useState<string>()
  const escalaRef = useRef<HTMLDivElement>(null)
  const [ponto, setPonto] = useState<string>()
  const projecaoRef = useRef(projecao)
  // Mapa com contornos leves já abre neles: os detalhados só são calculados se a pessoa aproximar.
  const temLeve = abreLeve(features, enquadramento)
  // Cópias do mundo com contorno detalhado, um bit por cópia: só as que aparecem (as quatro de uma vez paravam a tela ao aproximar).
  const [detalhe, setDetalhe] = useState(temLeve ? 0 : -1)
  const detalheRef = useRef(detalhe)
  // Nomes, seta e posição da pessoa: um desenho só, posto na cópia do mundo que está na tela.
  const meioRef = useRef(0)
  const porNaCopia = useCallback(() => {
    for (const el of gRef.current?.querySelectorAll<SVGGElement>('.na-copia') ?? []) el.setAttribute('transform', `translate(${copiaMaisPerto(Number(el.dataset.x), meioRef.current, periodoRef.current)} 0)`)
  }, [])
  const enquadrarRef = useRef<((medidaNova?: { virou: boolean }) => void) | undefined>(undefined)
  const leveRef = useRef(temLeve)
  const temLeveRef = useRef(temLeve)
  // Contornos detalhados já calculados? Até lá, aproximar mantém os leves: calcular todos de uma vez parava o mapa-múndi por 0,4 s.
  // No toque com a placa de vídeo, as formas do svg só servem ao leitor de tela: ficam no contorno leve. Trocá-las parava a Rússia por até 0,2 s, com o dedo no mapa.
  // Esperando a placa, também: o detalhado de todos os vizinhos entrava por 0,1 s e saía, e a África Meridional parava a tela ao abrir.
  const semPlacaRef = useRef(false)
  const detalheNoSvg = () => (detalheRef.current > 0 && !semPlacaRef.current && semMouse() ? 0 : detalheRef.current)
  const detalhadosRef = useRef(true)
  const enquadramentoRef = useRef(enquadramento)
  useLayoutEffect(() => {
    enquadramentoRef.current = enquadramento
    temLeveRef.current = temLeve
  }, [enquadramento, temLeve])
  // Onde vai o nome de cada lugar. Guardado: são todos os pontos da fronteira, três vezes, e na Rússia o toque travava 0,05 s.
  const lugarDoNome = useMemo(() => {
    const prontos = new Map<Item, { x: number; y: number; parte: Caixa; caixa: Caixa }>()
    return (f: Item) => {
      let lugar = prontos.get(f)
      if (!lugar) {
        const caminhoDe = desenho(f.id)
        const medir = (g: Item) => unirCaixas(poligonos(g).map((c) => caixaDaParte(caminhoDe, c)))
        const maior = maiorParte(f)
        const principal = partePrincipal(f)
        const [x, y] = meioDaArea(caminhoDe, maior.geometry)
        const parte = medir(maior)
        prontos.set(f, (lugar = { x, y, parte, caixa: principal.geometry.type === 'Polygon' ? parte : medir(principal) }))
      }
      return lugar
    }
  }, [desenho])
  useEffect(() => {
    if (!window.requestIdleCallback) return
    const fila = [...features]
    let id = window.requestIdleCallback(function medir(prazo) {
      while (fila.length && !mexendoRef.current && prazo.timeRemaining() > 8) lugarDoNome(fila.pop()!)
      if (fila.length) id = window.requestIdleCallback(medir)
    })
    return () => window.cancelIdleCallback(id)
  }, [features, lugarDoNome])
  // Nome revelado: só recalcula o ponto do rótulo, não as formas dos países.
  const nomeNoMapa = useCallback(
    (id?: string) => {
      const regiao = features.find((f) => f.id === id)
      if (regiao) {
        const { x, y, parte: [[x0, y0], [x1, y1]], caixa } = lugarDoNome(regiao)
        const local = regiao.properties.local
        const nome = document.documentElement.dataset.nomeLocal === 'sim' && local && local !== regiao.properties.name ? `${regiao.properties.name} · ${local}` : regiao.properties.name
        if (Number.isFinite(x))
          return { x, y, nome, caixa: () => caixa, minusculo: Math.max(x1 - x0, y1 - y0) < TAMANHO_PEQUENO * escala }
      }
      const ponto = pontosXY.find((p) => p.id === id)
      return ponto ? { x: ponto.cx, y: ponto.cy, nome: ponto.nome, caixa: (): Caixa => [[ponto.cx, ponto.cy], [ponto.cx, ponto.cy]], minusculo: false } : undefined
    },
    [features, pontosXY, lugarDoNome, escala],
  )
  const rotulo = useMemo(() => nomeNoMapa(mostrarNome), [nomeNoMapa, mostrarNome])
  const errado = useMemo(() => nomeNoMapa(mostrarErro), [nomeNoMapa, mostrarErro])
  useLayoutEffect(() => {
    periodoRef.current = periodo
    faixaRef.current = faixa
    centrosRef.current = centros
    vbWRef.current = vbW
    projecaoRef.current = projecao
    poloRef.current = (enquadramento === 'mundo' || enquadramento === 'continente') && !quadros.length ? projecao([0, -90])![1] : undefined
  }, [enquadramento, quadros, periodo, faixa, vbW, projecao, centros])

  useLayoutEffect(() => {
    if (!svgRef.current) return
    let pendente: { k: number; x: number; y: number } | null = null
    let agendado = false
    let redesenhar = 0
    // Redesenhar o mapa a cada quadro do gesto derruba o FPS (medido: 9 no mundo). Durante o gesto só a
    // imagem pronta é movida e ampliada (CSS, feito pela placa de vídeo); o mapa é redesenhado quando o dedo solta.
    let desenhado: { k: number; x: number; y: number } | null = null
    let emGesto = false
    let ctmParado: DOMMatrix | null = null
    const no = svgRef.current
    // Mapa dentro de uma página (domínio, estudo), no tamanho em que abriu: o dedo para cima ou para baixo rola a página.
    const naPagina = !no.closest('.jogo-tela')
    const rolaPagina = () => naPagina && zoomTransform(no).k <= inicialRef.current.k * 1.001
    let dedo: { x: number; y: number; vertical?: boolean } | null = null
    const rolar = (e: TouchEvent) => {
      const [{ clientX: x, clientY: y }] = e.touches
      if (e.type === 'touchstart') dedo = e.touches.length === 1 && rolaPagina() ? { x, y } : null
      // O d3 cancela o rolar da página em todo movimento: o vertical não chega a ele.
      else if (dedo && (dedo.vertical ??= Math.abs(y - dedo.y) > Math.abs(x - dedo.x))) e.stopImmediatePropagation()
    }
    no.addEventListener('touchstart', rolar, { capture: true, passive: true })
    no.addEventListener('touchmove', rolar, { capture: true, passive: true })
    const ctmOriginal = no.getScreenCTM.bind(no)
    // O d3 mede o toque pelo CTM do svg: enquanto ele está ampliado, vale o de antes da ampliação.
    no.getScreenCTM = () => ctmParado ?? ctmOriginal()
    let canto = { ox: 0, oy: 0 }
    const ampliarImagem = (t: { k: number; x: number; y: number }) => {
      const d = desenhado
      if (!d) return false
      const r = t.k / d.k
      // Ampliação grande demais fica borrada, e encolhida demais mostra o que não foi desenhado: redesenha no meio do gesto.
      if (r > 3 || r < 0.5) return false
      // Mundo repetido: só vale enquanto a tela está dentro das cópias desenhadas (FOLGA_ARRASTE de cada lado).
      const L = vbWRef.current
      const F = L * FOLGA_ARRASTE
      if (periodoRef.current > 0 && (-t.x / t.k < (-d.x - F) / d.k || (L - t.x) / t.k > (L + F - d.x) / d.k)) return false
      // Medido uma vez por gesto: a cada quadro, a pergunta obrigava o navegador a refazer o layout.
      if (!ctmParado) {
        ctmParado = ctmOriginal()
        if (!ctmParado) return false
        const caixa = no.getBoundingClientRect()
        const vb = no.viewBox.baseVal
        // Canto do viewBox dentro do svg, em px, sem a ampliação em curso.
        canto = { ox: (no.clientWidth || caixa.width) / 2 - (vb.width * ctmParado.a) / 2, oy: (no.clientHeight || caixa.height) / 2 - (vb.height * ctmParado.a) / 2 }
        // Camada própria na placa de vídeo só durante o gesto: fixa, gastaria memória.
        no.style.willChange = 'transform'
        // Mesmo invisíveis, as formas custavam até 10 ms por quadro no mundo. Voltam com a tela parada, para o leitor de tela (acertarFormas).
        if (glRef.current && semMouse()) for (const el of copiasRef.current) if (el) el.style.display = 'none'
        no.style.transformOrigin = '0 0'
      }
      const { ox, oy } = canto
      const escala = ctmParado.a
      no.style.transform = `translate(${(1 - r) * ox + escala * (t.x - r * d.x)}px, ${(1 - r) * oy + escala * (t.y - r * d.y)}px) scale(${r})`
      return true
    }
    // Do desenho para a tela, medido com o svg parado: durante o gesto ele está ampliado.
    let base: { escala: number; ex: number; ey: number; largura: number; altura: number } | null = null
    let encolhe = 1
    let formasTimer = 0
    let nitidoTimer = 0
    const desenharGl = (t: { k: number; x: number; y: number }) => {
      if (!base || !glRef.current) return
      const kTela = t.k * encolhe
      glRef.current.desenhar({ k: t.k, x: ajustarVolta(t.x, periodoRef.current, t.k), y: t.y, ...base, lupa: Math.sqrt(inicialRef.current.k / t.k), deLonge: temLeveRef.current && kTela < 3, polo: poloRef.current })
    }
    redesenharGl.current = () => pendente && desenharGl(pendente)
    const aplicar = aplicarRef.current = () => {
      agendado = false
      const t = pendente
      if (!t) return
      if (emGesto && ampliarImagem(t)) return desenharGl(t)
      clearTimeout(redesenhar)
      if (ctmParado) {
        no.style.transform = ''
        no.style.willChange = ''
        ctmParado = null
      }
      const desenhadoAntes = desenhado?.k ?? 0
      desenhado = { k: t.k, x: t.x, y: t.y }
      // O navegador só lê isso no próximo toque, e trocar refaz o estilo de todas as formas: espera o dedo sair.
      if (naPagina && !emGesto) no.style.touchAction = rolaPagina() ? 'pan-y' : ''
      const k = t.k
      // Histerese: entra no contorno leve abaixo de 3x e volta ao detalhado acima de 3,5x, sem piscar na fronteira.
      // Com os dedos afastando, o leve entra já em 7x: os vizinhos detalhados pesavam na placa de vídeo. Ao soltar, vale a regra de sempre.
      // Em tela estreita o desenho aparece menor: o detalhe só faz diferença com mais zoom (a Europa abria com 430 mil pontos no celular).
      encolhe = Math.min(1, no.clientWidth / vbWRef.current || 1)
      const kTela = k * encolhe
      const deveLeve = temLeveRef.current && (kTela < 3 || (kTela < 3.5 && leveRef.current) || (emGesto && kTela < 7 && (leveRef.current || t.k < desenhadoAntes)))
      // Trocar o contorno de todos os países custa caro: espera o dedo sair da tela. Afastando, o leve entra já, porque redesenhar com o detalhado custa mais.
      const trocar = !emGesto || (deveLeve && !leveRef.current)
      if (trocar) leveRef.current = deveLeve
      // Mede a tela antes de mexer no desenho: medir depois faz o navegador recalcular o estilo de todos os países.
      const tela = no.getBoundingClientRect()
      const janela = no.parentElement!.getBoundingClientRect()
      const vb = no.viewBox.baseVal
      const escala = vb ? Math.min(tela.width / vb.width, tela.height / vb.height) : 0
      const quadroCaixa = no.parentElement!.getBoundingClientRect()
      base = { escala, ex: tela.left - quadroCaixa.left + (tela.width - vb.width * escala) / 2, ey: tela.top - quadroCaixa.top + (tela.height - vb.height * escala) / 2, largura: quadroCaixa.width, altura: quadroCaixa.height }
      desenharGl(t)
      // Com o mapa repetido, a posição horizontal volta para uma volta: o desenho é igual.
      const x = ajustarVolta(t.x, periodoRef.current, k)
      // Antes de mexer no mapa: medir a régua depois fazia o navegador refazer o layout de todos os países.
      // Escala de distância: quantos km cabem em até 120 px no meio da tela, arredondado para 1, 2 ou 5 (a barra fica com 48 px ou mais, e "2000 km" cabe).
      const barra = escalaRef.current
      if (barra && vb && escala > 0) {
        const cx = (vbWRef.current / 2 - x) / k
        const cy = (vb.height / 2 - t.y) / k
        const a = projecaoRef.current.invert?.([cx - 50, cy])
        const b = projecaoRef.current.invert?.([cx + 50, cy])
        const kmPorPx = a && b ? (geoDistance(a, b) * 6371) / 100 / (escala * k) : 0
        // Perto do polo, no mapa dos Estados Unidos, a conta dava "2e-13 km".
        const vale = kmPorPx > 1e-6
        barra.hidden = !vale
        // Fundo que sobra abaixo do polo Sul: nos quizzes de membros, a régua fica na borda do mapa, e não solta no vazio.
        const fimDoMapa = projecaoRef.current([0, -90])?.[1]
        const sobra = travarVertical.current && fimDoMapa !== undefined ? tela.height / 2 - (t.y + fimDoMapa * k - vb.height / 2) * escala : 0
        barra.style.setProperty('--sobra', `${Math.max(0, sobra)}px`)
        if (vale) {
          const maximo = kmPorPx * 120
          const base = 10 ** Math.floor(Math.log10(maximo))
          const km = (maximo >= 5 * base ? 5 : maximo >= 2 * base ? 2 : 1) * base
          barra.style.width = `${km / kmPorPx}px`
          barra.textContent = `${Number(km.toPrecision(1))} km`
          // Ao abrir, a régua sai se cobre o meio de uma região (San Andrés, na Colômbia); aproximando, ela volta.
          if (barra.closest('.jogo-tela') && k <= inicialRef.current.k * 1.001) {
            const b = barra.getBoundingClientRect()
            barra.hidden = centrosRef.current.some(([cx, cy]) => {
              const px = tela.left + tela.width / 2 + (x + cx * k - vb.width / 2) * escala
              const py = tela.top + tela.height / 2 + (t.y + cy * k - vb.height / 2) * escala
              // 8 px de folga: em Yāpanaya (Sri Lanka), o centro cai logo abaixo da régua, que cobre mais de um terço dela.
              return px > b.left - 8 && px < b.right + 8 && py > b.top - 8 && py < b.bottom + 8
            })
          }
        }
      }
      const lugar = `translate(${x} ${t.y}) scale(${k})`
      gRef.current?.setAttribute('transform', lugar)
      // Só nos grupos que usam as medidas: no mapa inteiro, o navegador recalculava o estilo de todos os vizinhos.
      const medidas: [string, number][] = [['--k', k], ['--lupa', Math.sqrt(inicialRef.current.k / k)]]
      // Unidades do desenho que valem 1 px da tela: pontos e nomes têm o mesmo tamanho em qualquer aparelho.
      if (escala > 0) medidas.push(['--px', 1 / (escala * k)])
      const medir = (g: SVGElement) => { for (const [nome, valor] of medidas) g.style.setProperty(nome, String(valor)) }
      medir(no.querySelector<SVGElement>('.com-medidas.soltas')!)
      // Cópia do mundo só é desenhada se cai na tela: fora dela, some do DOM de desenho.
      const [a, b] = faixaRef.current
      const folga = vbWRef.current * FOLGA_ARRASTE
      // O desenho aparece além do svg: em tela larga e ao lado do resultado, faltava o mundo à direita.
      const naJanela = (px: number) => (escala > 0 ? vbWRef.current / 2 + (px - tela.left - tela.width / 2) / escala : 0)
      const esq = (Math.min(0, naJanela(janela.left)) - x - folga) / k
      const dir = (Math.max(vbWRef.current, naJanela(janela.right)) + folga - x) / k
      const P = periodoRef.current
      let visiveis = 0
      COPIAS.forEach((j, i) => { if (P === 0 || (b + j * P >= esq && a + j * P <= dir)) visiveis |= 1 << i })
      if (trocar) detalheRef.current = deveLeve ? 0 : temLeveRef.current ? detalheRef.current | visiveis : -1
      const acertarFormas = () => {
        acertarRef.current = undefined
        formasRef.current?.setAttribute('transform', lugar)
        // Com o WebGL, só as ilhas aumentadas usam uma medida: mudar o grupo refazia o estilo das 800 formas (41 ms num celular lento).
        const lupas = glRef.current || lupaPorForma ? [...no.querySelectorAll<SVGElement>('.com-medidas:not(.soltas) [style*="--lupa"]')] : []
        if (glRef.current) {
          lupaPorForma = true
          for (const el of lupas) el.style.setProperty('--lupa', String(medidas[1][1]))
        } else {
          for (const el of lupas) el.style.removeProperty('--lupa')
          lupaPorForma = false
          no.querySelectorAll<SVGElement>('.com-medidas:not(.soltas)').forEach(medir)
        }
        copiasRef.current.forEach((el, i) => { if (el) el.style.display = visiveis & (1 << i) ? '' : 'none' })
      }
      const detalhar = () => trocar && setDetalhe(detalhadosRef.current ? detalheNoSvg() : 0)
      // Antes das formas: o trabalho pesado é fora da página, e esperar por elas deixava o trecho borrado quase o dobro do tempo.
      clearTimeout(nitidoTimer)
      nitidoTimer = window.setTimeout(() => { if (!emGesto) nitidoRef.current() }, 120)
      clearTimeout(formasTimer)
      // Com o WebGL, as formas do svg só servem ao mouse, ao teclado e ao leitor de tela: mudar as 800 a cada quadro derrubava o FPS. Acertam com a tela parada.
      if (glRef.current) {
        acertarRef.current = acertarFormas
        const comTelaParada = () => {
          if (emGesto) {
            formasTimer = window.setTimeout(comTelaParada, 500)
            return
          }
          acertarRef.current?.()
          detalhar()
        }
        formasTimer = window.setTimeout(comTelaParada, 500)
      } else {
        acertarFormas()
        detalhar()
      }
      meioRef.current = (vbWRef.current / 2 - x) / k
      porNaCopia()
      agendarRotulos()
    }
    // Reposicionar os nomes mede cada rótulo na tela (força o navegador a recalcular o layout): faz só quando o gesto para.
    let rotulosTimer = 0
    let lupaPorForma = false
    const agendarRotulos = () => {
      clearTimeout(rotulosTimer)
      rotulosTimer = window.setTimeout(() => svgRef.current && arrumarRotulos(svgRef.current, regiaoNaTela()), 120)
    }
    const svg = select(svgRef.current)
    const comportamento = zoom<SVGSVGElement, unknown>()
      // Zoom alto: distritos pequenos (ex.: San Marino) precisam de muito aumento para o dedo acertar.
      .scaleExtent([1, 1000])
      .translateExtent([
        [-LARGURA, -ALTURA],
        [2 * LARGURA, 2 * ALTURA],
      ])
      .on('start', (e) => {
        arrastou.current = false
        if (!e.sourceEvent) return
        emGesto = mexendoRef.current = true
        clearTimeout(redesenhar)
      })
      .on('end', () => {
        if (!emGesto) return
        emGesto = mexendoRef.current = false
        // Gestos seguidos: redesenhar a cada vez que o dedo sai atrasava o gesto seguinte. Espera um instante.
        if (arrastou.current) redesenhar = window.setTimeout(aplicar, 150)
        // Toque logo depois de um gesto: redesenha já, porque a resposta é medida no mapa desenhado.
        else if (ctmParado) aplicar()
      })
      .on('zoom', (e) => {
        if (travarVertical.current && e.transform.k <= inicialRef.current.k + 1e-9 && e.transform.y !== inicialRef.current.y) {
          select(svgRef.current!).call(zoomRef.current!.transform, zoomIdentity.translate(e.transform.x, inicialRef.current.y).scale(e.transform.k))
          return
        }
        // Sem re-render do React. Gestos chegam mais rápido que a tela: aplica só o último, uma vez por quadro.
        // Enquadramento feito pelo código também gera 'zoom' (sem sourceEvent): não conta como arraste.
        if (e.sourceEvent) arrastou.current = true
        pendente = e.transform
        // O primeiro desenho sai já no enquadramento certo: numa posição provisória antes, o navegador media o mundo inteiro mais duas vezes.
        if (!desenhado) aplicar()
        else if (!agendado) {
          agendado = true
          requestAnimationFrame(aplicar)
        }
      })
    svg.call(comportamento)
    // Toque duplo e segurar são feitos aqui, para funcionar no celular; o duplo clique padrão sai.
    svg.on('dblclick.zoom', null)
    zoomRef.current = comportamento
    let ultimo = { t: 0, x: 0, y: 0 }
    let inicio = { x: 0, y: 0 }
    let segurar: number | undefined
    let movido = false
    const aproximarEm = (p: [number, number], fator: number) => svg.call(comportamento.scaleBy, fator, p)
    svg.on('pointerdown.gesto', (e: PointerEvent) => {
      const [x, y] = pointer(e, svg.node())
      inicio = { x, y }
      dedoRef.current = { clientX: e.clientX, clientY: e.clientY }
      movido = false
      arrastou.current = false
      window.clearTimeout(segurar)
      // Segurar o dedo aproxima bem mais, no ponto tocado (lupa).
      segurar = window.setTimeout(() => {
        if (movido) return
        arrastou.current = true
        aproximarEm([x, y], 2.5)
        if (navigator.vibrate) navigator.vibrate(15)
      }, 500)
    })
    svg.on('pointermove.gesto', (e: PointerEvent) => {
      const [x, y] = pointer(e, svg.node())
      if (Math.hypot(x - inicio.x, y - inicio.y) > 10) {
        movido = true
        window.clearTimeout(segurar)
      }
    })
    // A página começou a rolar: segurar o dedo não aproxima mais.
    svg.on('pointercancel.gesto', () => window.clearTimeout(segurar))
    svg.on('pointerup.gesto', (e: PointerEvent) => {
      window.clearTimeout(segurar)
      if (movido || arrastou.current) return
      const [x, y] = pointer(e, svg.node())
      const agora = Date.now()
      // Dois toques seguidos no mesmo lugar: aproxima ali.
      if (agora - ultimo.t < 300 && Math.hypot(x - ultimo.x, y - ultimo.y) < 30) {
        // O primeiro toque já aproximou um amontoado de cidades: o segundo não desfaz.
        if (agora - abriuGrupo.current < 400) arrastou.current = true
        // Com o mapa já aproximado, o toque duplo volta ao enquadramento inicial.
        else if (zoomTransform(no).k > inicialRef.current.k * 1.5) svg.call(comportamento.transform, inicialRef.current)
        else aproximarEm([x, y], 2)
        ultimo = { t: 0, x: 0, y: 0 }
        // O clique deste segundo toque não conta como resposta.
        arrastou.current = true
        onDuploRef.current?.()
      } else {
        ultimo = { t: agora, x, y }
      }
    })
    pendente = { k: 1, x: 0, y: 0 }
    let [largura, altura] = [no.clientWidth, no.clientHeight]
    let avisado = false
    const observador = new ResizeObserver(() => {
      // O primeiro aviso é só o do começo: o mapa já foi desenhado, menos se ainda não tinha tamanho.
      if (avisado || !desenhado) aplicar()
      avisado = true
      // Celular virado ou teclado aberto: refaz o enquadramento para o espaço que sobrou.
      const virou = no.clientWidth !== largura
      if (!virou && no.clientHeight === altura) return
      ;[largura, altura] = [no.clientWidth, no.clientHeight]
      enquadrarRef.current?.({ virou })
    })
    observador.observe(svgRef.current)
    return () => {
      observador.disconnect()
      clearTimeout(rotulosTimer)
      clearTimeout(redesenhar)
      clearTimeout(nitidoTimer)
      clearTimeout(formasTimer)
      svg.on('.zoom', null)
      svg.on('.gesto', null)
      no.removeEventListener('touchstart', rolar, true)
      no.removeEventListener('touchmove', rolar, true)
      no.getScreenCTM = ctmOriginal
      window.clearTimeout(segurar)
    }
  }, [porNaCopia, regiaoNaTela])

  // Limite de arraste: no mundo é infinito na horizontal; no continente, fica na área dos países do quiz.
  useLayoutEffect(() => {
    if (!zoomRef.current || !svgRef.current) return
    const polos: [number, number] = [projecao([0, 90])![1], projecao([0, -90])![1]]
    // A parte do mapa que aparece, entre a barra do jogo e o painel de digitar ou o resultado (com a tela deitada, ele fica ao lado do mapa).
    const livre = () => {
      const svg = svgRef.current!.getBoundingClientRect()
      const mapa = svgRef.current!.closest('.geomap')!.getBoundingClientRect()
      const jogo = svgRef.current!.closest('.jogo-tela')
      const topo = jogo?.querySelector('.clicar-barra, .digitar-barra')?.getBoundingClientRect().bottom ?? mapa.top
      const embaixo = jogo?.querySelector('.digitar-painel, .clicar-resumo')?.getBoundingClientRect()
      const base = embaixo && embaixo.left < svg.right ? embaixo.top : mapa.bottom
      return svg.width > 0 && base > topo ? { svg, topo: topo - svg.top, base: base - svg.top } : undefined
    }
    // O enquadramento que cobre essa parte de um polo ao outro.
    const cobrir = () => {
      const l = livre()
      return l && cobrirPolos([vbW, vbH], [l.svg.width, l.svg.height], [l.topo, l.base], polos)
    }
    zoomRef.current.translateExtent(
      enquadramento === 'mundo'
        // Na vertical, a faixa do próprio mapa; na horizontal, só até onde há cópias do mundo desenhadas (sem borda).
        ? [[faixa[0] - periodo, polos[0]], [faixa[1] + 2 * periodo, polos[1]]]
        : quadros.length || caixaPontos
          // Mapas com quadros (ilhas afastadas) ou de cidades: o desenho pode sair do quadro principal, então o arraste fica livre.
          ? [[-LARGURA, -ALTURA], [2 * LARGURA, 2 * ALTURA]]
          // Continente: o arraste fica na área do desenho (e do mar em volta), sem ir além dela.
          : [[Math.min(0, area[0][0]) - 20, Math.min(0, area[0][1]) - 20], [Math.max(vbW, area[1][0]) + 20, Math.max(vbH, area[1][1]) + 20]],
    )
    // Fim do quiz: o mapa fica com metade da tela, e de polo a polo os erros quase sumiam. Abre nos países do quiz; afastar continua indo até os polos.
    const noFim = () => {
      const jogo = svgRef.current!.closest('.jogo-tela')
      const l = jogo?.querySelector('.clicar-resumo, .digitar-faltantes') && livre()
      const graus = l && faixaDaRegiao(features)
      if (!graus || !faixaV?.lados) return undefined
      const { width, height, top } = l.svg
      // Botões de zoom deitados: ficam no alto.
      const q = jogo!.querySelector('.geomap-zoom')?.getBoundingClientRect()
      if (q && q.width > q.height) l.topo = Math.max(l.topo, q.bottom - top)
      const [oeste, leste] = faixaV.lados
      const lon = -(projecao as { rotate(): number[] }).rotate()[0]
      const [sul, norte] = graus.map((g) => projecao([lon, g])![1])
      const { x, y, k } = caberNaFaixa([[oeste, norte], [leste, sul]], [vbW, vbH], [width, height], [l.topo, Math.min(l.base, height)], inicialRef.current.k)
      const t = zoomIdentity.translate(x, y).scale(k)
      const z = zoomRef.current!
      return z.constrain()(t, z.extent().call(svgRef.current!, undefined), z.translateExtent())
    }
    const enquadrar = (medidaNova?: { virou: boolean }) => {
      if (!zoomRef.current || !svgRef.current) return
      const antes = inicialRef.current
      travarVertical.current = enquadramento === 'continente'
      if (enquadramento === 'continente') {
        // Zoom inicial centrado no quiz; o limite de afastamento continua sendo a área do quiz.
        // Celular em pé: abre com o continente inteiro na largura; aproximado, cortava os lados (ex.: Indonésia).
        const tela = svgRef.current.getBoundingClientRect()
        let k = tela.width < tela.height ? 1 : ZOOM_INICIAL_CONTINENTE
        let [focoX, focoY] = foco
        const c = quadros.length || caixaPontos ? undefined : cobrir()
        if (faixaV && svgRef.current) {
          // Tela medida: com o desenho em "caber" (meet), a altura visível em unidades é altura da tela / escala base.
          const r = svgRef.current.getBoundingClientRect()
          const escala = Math.min(r.width / vbW, r.height / vbH)
          k = Math.max(1, (r.height * 0.9) / (escala * faixaV.span))
          // Todo país do quiz aparece ao abrir: no celular em pé, quem manda é a largura (a Espanha abria cortada).
          if (faixaV.lados) {
            const [oeste, leste] = faixaV.lados
            k = Math.max(1, Math.min(k, (r.width * 0.94) / (escala * (leste - oeste))))
            // Aproxima até cobrir a tela de polo a polo, sem cortar país nos lados (eles podem encostar na borda).
            if (c) k = Math.max(k, Math.min(c.k, r.width / (escala * (leste - oeste))))
            // Se nem tudo cabe (a Rússia, na Europa), o centro é o dos outros países.
            if (faixaV.largura! * escala * k > r.width) focoX = (oeste + leste) / 2
          }
          const b = svgRef.current.closest('.geomap')?.querySelector('.geomap-zoom')?.getBoundingClientRect()
          if (b) {
            const naTela = ([x, y]: [number, number]): [number, number] => [r.width / 2 + (x - focoX) * escala * k, r.height / 2 + (y - focoY) * escala * k]
            const subir = subirDosBotoes(caixasQuiz.map(([p, q]) => [naTela(p), naTela(q)]), [[b.left - r.left, b.top - r.top], [b.right - r.left, b.bottom - r.top]], r.height, r.height * 0.15)
            // Só sobe até a borda de baixo do desenho: além dela não há mapa.
            const sobra = naTela([0, Math.max(vbH, area[1][1])])[1] - r.height
            focoY += Math.max(0, Math.min(subir, sobra)) / (escala * k)
          }
        }
        let y = vbH / 2 - focoY * k
        if (c) {
          const [[, topo], [, base]] = c.janela
          y = prenderNosPolos(y, k, [topo, base], polos)
          // Para os lados, só até o país do quiz que ficou fora da tela: o mapa não roda até os outros continentes.
          const r = svgRef.current.getBoundingClientRect()
          const meia = r.width / Math.min(r.width / vbW, r.height / vbH) / 2
          const bordas: [number, number] = [vbW / 2 - meia, vbW / 2 + meia]
          const lados = alcanceLateral(bordas.map((b) => focoX + (b - vbW / 2) / k) as [number, number], [unirCaixas(caixasQuiz)[0][0], unirCaixas(caixasQuiz)[1][0]])
          // O d3 só conhece o viewBox; a tela em pé mostra bem mais, e arrastar passava dos polos.
          zoomRef.current.extent([[0, topo], [vbW, base]]).constrain((t) =>
            zoomIdentity.translate(prenderNosPolos(t.x, t.k, bordas, lados), prenderNosPolos(t.y, t.k, [topo, base], polos)).scale(t.k))
        }
        inicialRef.current = zoomIdentity.translate(vbW / 2 - focoX * k, y).scale(k)
      } else if (enquadramento === 'mundo') {
        const c = cobrir()
        if (!c) return
        // O d3 só conhece o viewBox; a tela em pé mostra bem mais, e arrastar passava dos polos.
        zoomRef.current.extent(c.janela)
        inicialRef.current = zoomIdentity.translate(c.x, c.y).scale(c.k)
      } else {
        inicialRef.current = zoomIdentity
        const l = livre()
        if (l) {
          // O país abre o maior possível: com a folga fixa em volta, o Chile usava metade da largura do celular.
          const { width, height } = l.svg
          const escala = Math.min(width / vbW, height / vbH)
          const b = svgRef.current.closest('.geomap')?.querySelector('.geomap-zoom')?.getBoundingClientRect()
          // Celular em pé, modo digitar: botões deitados no alto, ao lado do mini-mapa. O país abre abaixo dos dois.
          if (b && b.width > b.height && b.top - l.svg.top < height / 2) l.topo = b.bottom - l.svg.top
          const alto = Math.min(l.base, height) - l.topo
          const folga = enquadramento === 'pais' ? (quadros.length ? MARGEM_CONTINENTE : FOLGA_DO_PAIS) : quadros.length ? MARGEM : 0
          let k = Math.min(width / (vbW - 2 * folga), alto / (vbH - 2 * folga)) * 0.94 / escala
          let [x0, y0, x1, y1] = [folga, folga, vbW - folga, vbH - folga]
          // Cidades juntas num canto do estado (São Paulo): abre nelas. Os 38% de folga mostram o contorno em volta, para dar noção de lugar.
          if (caixaPontos) {
            const [a0, b0, a1, b1] = caixaPontos
            const perto = Math.min(3, Math.min(width / (a1 - a0), alto / (b1 - b0)) * 0.62 / escala)
            if (perto > k) [k, x0, y0, x1, y1] = [perto, a0, b0, a1, b1]
          }
          const [cx, cy] = [(x0 + x1) / 2, (y0 + y1) / 2]
          const meio = l.topo + alto / 2
          const medidos = caixaPontos ? pontosXY.map((p): Caixa => [[p.cx, p.cy], [p.cx, p.cy]]) : caixasNaTela
          const caixas = (acima: number) => medidos.map((c) => c.map(([x, y]) => [width / 2 + (x - cx) * escala * k, meio - acima + (y - cy) * escala * k]) as typeof c)
          const desviar = (acima: number, topo = l.topo + 8) => (b ? subirDosBotoes(caixas(acima), [[b.left - l.svg.left, b.top - l.svg.top], [b.right - l.svg.left, b.bottom - l.svg.top]], height, topo) : 0)
          let subir = desviar(0)
          // Sem espaço para subir (Filipinas), abre um pouco menor; se nem assim, fica do tamanho que cabia.
          const cheio = { k, subir }
          while (desviar(subir, -Infinity) > 0) {
            k *= 0.95
            if (k < cheio.k * 0.75) {
              ;({ k, subir } = cheio)
              break
            }
            subir = desviar(0)
          }
          // Botões no alto (modo digitar): desce para o norte aparecer, se sobra espaço embaixo.
          const metade = ((y1 - y0) * escala * k) / 2
          if (b && b.top - l.svg.top < height / 2) subir = -Math.max(0, Math.min(b.bottom - l.svg.top + 8 - meio + metade, alto / 2 - metade - 8))
          // O botão de voltar passa da barra: se cobre o meio de algo (Atsikí, no Egeu Setentrional), o mapa desce esse pouco.
          const v = svgRef.current.closest('.jogo-tela')?.querySelector('.jogo-voltar')?.getBoundingClientRect()
          if (v) {
            const atras = caixas(subir).map(([[a, b], [c, d]]) => [(a + c) / 2 + l.svg.left, (b + d) / 2 + l.svg.top]).filter(([x, y]) => x > v.left && x < v.right && y > l.topo + l.svg.top && y < v.bottom)
            if (atras.length) subir -= v.bottom + 6 - Math.min(...atras.map((q) => q[1]))
          }
          // Ilhas e cidades fora da caixa (Ilha de Páscoa) continuam ao alcance do arraste.
          const [[a, c], [b2, d]] = unirCaixas([[[x0, y0], [x1, y1]], [[folga, folga], [vbW - folga, vbH - folga]], ...caixasNaTela.filter((q) => Number.isFinite(q[0][0])), ...pontosXY.map((p): Caixa => [[p.cx, p.cy], [p.cx, p.cy]])])
          const meioTela = vbH / 2 + (meio - height / 2) / escala
          zoomRef.current.constrain((t) => zoomIdentity.translate(prenderNoQuiz(t.x, t.k, vbW / 2, [a, b2]), prenderNoQuiz(t.y, t.k, meioTela, [c, d])).scale(t.k))
          inicialRef.current = zoomIdentity.translate(vbW / 2, vbH / 2 + (meio - subir - height / 2) / escala).scale(k).translate(-cx, -cy)
        }
      }
      // O zoom inicial é o mínimo: a pessoa não afasta além do enquadramento do quiz (não aparece mar extra).
      zoomRef.current.scaleExtent([inicialRef.current.k, 1000])
      // Teclado aberto ou fechado: quem já aproximou o mapa fica onde está. Celular virado: enquadra sempre.
      const aproximado = zoomTransform(svgRef.current).k > Math.max(antes.k, inicialRef.current.k) * 1.001
      const final = enquadramento === 'continente' ? noFim() : undefined
      const mudouFase = !!final !== fimRef.current
      fimRef.current = !!final
      if (medidaNova && !medidaNova.virou && !mudouFase && (aproximado || String(antes) === String(inicialRef.current))) return
      select(svgRef.current).call(zoomRef.current.transform, final ?? inicialRef.current)
    }
    enquadrarRef.current = enquadrar
    enquadrar()
  }, [enquadramento, limites, vbW, vbH, faixaV, foco, caixaPontos, pontosXY, faixa, periodo, quadros, area, caixasQuiz, caixasNaTela, projecao, features])

  useEffect(() => {
    const ligar = () => {
      const [canvas, svg] = [canvasRef.current, svgRef.current]
      if (!canvas || !svg) return
      const amostra = (nome: string) => () => svg.querySelector<SVGElement>(`.amostras .${nome}`)
      // O que está com o dedo, o mouse ou o foco tem visual próprio, e pode ser de qualquer cópia do mundo.
      const soltos = new Map<string, SVGElement>()
      let porId = new Map<string, SVGElement>()
      const daRegiao = (r: (typeof regioes)[number], borda = false): PecaGl => ({ id: borda ? undefined : r.id, get d() { return r.d }, get dLeve() { return r.dLeve }, lupa: r.lupa, comRelevo: !borda, elemento: borda ? amostra('ilhota-borda') : () => soltos.get(r.id) ?? porId.get(r.id) })
      const fixa = (c: { readonly d: string; readonly dLeve?: string }, nome: string, comRelevo = false, umaVez = false): PecaGl => ({ comRelevo, umaVez, get d() { return c.d }, get dLeve() { return c.dLeve ?? c.d }, elemento: amostra(nome) })
      // Contorno e chão das ilhotas embaixo de tudo: na mesma camada, o contorno aparecia também por dentro da ilha, e a linha ficava dobrada.
      const noQuadro = (r: (typeof regioes)[number]) => quadros.some((q) => q.ids.includes(r.id))
      const ilhotas = regioes.filter((r) => r.ilhota && !noQuadro(r))
      const chao = (r: (typeof regioes)[number]): PecaGl => ({ lupa: r.lupa, tracoDeTerra: true, get d() { return r.d }, get dLeve() { return r.dLeve }, elemento: () => svg.querySelector<SVGElement>(`.amostras [data-chao="${r.id}"]`) })
      const camadas: PecaGl[][] = [
        [...ilhotas.map((r) => daRegiao(r, true)), ...ilhotas.map(chao)],
        contextoPath.lista.map((c, n) => fixa(c, tomDoFundo?.[n] ? `contexto.tom-${tomDoFundo[n]}` : 'contexto', true)),
        vaos.map((c) => fixa(c, 'vao', true, true)),
        quadros.map((q) => ({ ...fixa({ d: retangulo(q.caixa) }, 'quadro'), d: retangulo(q.caixa), dLeve: retangulo(q.caixa), id: soDele(q) })),
        regioes.filter((r) => r.ilhota && noQuadro(r)).flatMap((r) => [daRegiao(r, true), chao(r)]),
        regioes.filter((r) => !r.ampliado).map((r) => daRegiao(r)),
        contornoPath.map((c) => fixa(c, 'contorno', true)),
        regioes.filter((r) => r.ampliado).map((r) => daRegiao(r)),
        (riosD ?? []).map((d) => ({ d, dLeve: d, elemento: amostra('rio'), unica: true })),
      ]
      let montado = true
      let piscar = 0
      let quadro = 0
      const pintar = () => {
        quadro = 0
        soltos.clear()
        for (const el of svg.querySelectorAll<SVGElement>('path.regiao:is(:hover, :active, :focus-visible)')) soltos.set(el.dataset.id!, el)
        gl.pintar(new Set(soltos.values()))
        const pisca = !!svg.querySelector('path.estado-piscar')
        if (pisca && !piscar) piscar = window.setInterval(() => gl.pintar(), 150)
        if (!pisca && piscar) {
          window.clearInterval(piscar)
          piscar = 0
        }
      }
      const agendar = () => { quadro ||= requestAnimationFrame(pintar) }
      const criado = criarMapaGl(canvas, camadas, periodo > 0 ? COPIAS.map((j) => j * periodo) : [0], periodo > 0 ? [-0.5, 0.5].map((v) => projecao.translate()[0] + v * periodo) : [], async () => {
        // Quando a placa volta, o relevo já existia.
        if (relevoRef.current) await gl.porRelevo(relevoRef.current, amostra('relevo')).catch(() => {})
        if (!montado) return
        glRef.current = gl
        semPlacaRef.current = false
        jaTevePlaca.current = true
        // Só da cópia que fica: as outras saem no celular, e um elemento fora da página não tem cor (os países sumiam).
        porId = new Map([...copiasRef.current[periodo > 0 ? COPIAS.indexOf(0) : 0]!.querySelectorAll<SVGElement>('path.regiao[data-id]')].map((el) => [el.dataset.id!, el]))
        pintar()
        redesenharGl.current()
        nitidoRef.current()
        setComGl(true)
      }, () => {
        glRef.current = undefined
        semPlacaRef.current = true
        acertarRef.current?.()
        setTodasAsCopias(true)
        setComGl(false)
        setDetalhe(detalheRef.current)
        recuperarRef.current()
      })
      // O celular tira a placa de vídeo do app em segundo plano: quando ela volta, o mapa é montado de novo.
      const voltou = () => setPlacaVoltou((v) => v + 1)
      canvas.addEventListener('webglcontextrestored', voltou)
      if (!criado) {
        semPlacaRef.current = true
        setTodasAsCopias(true)
        setDetalhe(detalheRef.current)
        recuperarRef.current()
      }
      if (!criado) return () => canvas.removeEventListener('webglcontextrestored', voltou)
      const gl = criado
      pintarRef.current = agendar
      const comMouse = ['pointerdown', 'pointerup', 'pointercancel', 'pointerover', 'pointerout'] as const
      // Sem mouse, o dedo não muda a cor de nada: só o foco do teclado conta.
      const avisos = matchMedia('(hover: hover)').matches ? ([...comMouse, 'focusin', 'focusout'] as const) : (['focusin', 'focusout'] as const)
      for (const a of avisos) svg.addEventListener(a, agendar)
      const tema = matchMedia('(prefers-color-scheme: dark)')
      tema.addEventListener('change', agendar)
      return () => {
        for (const a of avisos) svg.removeEventListener(a, agendar)
        tema.removeEventListener('change', agendar)
        window.clearInterval(piscar)
        cancelAnimationFrame(quadro)
        montado = false
        canvas.removeEventListener('webglcontextrestored', voltou)
        gl.destruir()
        glRef.current = undefined
        pintarRef.current = () => {}
        setComGl(false)
      }
    }
    // Numa tarefa à parte: ligar a placa junto com a primeira medida da tela dava uma pausa só, de 0,1 s num celular lento.
    let desligar: ReturnType<typeof ligar>
    const espera = window.setTimeout(() => { desligar = ligar() })
    return () => {
      clearTimeout(espera)
      desligar?.()
    }
  }, [regioes, vaos, contextoPath, contornoPath, quadros, riosD, periodo, projecao, placaVoltou, telaNova])

  // Cópias que entraram depois ainda não têm as medidas do zoom.
  const tinhaTodas = useRef(todasAsCopias)
  useEffect(() => {
    if (tinhaTodas.current !== todasAsCopias) aplicarRef.current()
    tinhaTodas.current = todasAsCopias
  }, [todasAsCopias])

  // Resposta nova, cor nova: o visual sai das classes que o React acabou de pôr.
  useEffect(() => {
    pintarRef.current()
  })

  // Contornos detalhados calculados um a um com a tela parada: todos de uma vez, ao aproximar, travavam a Noruega por meio segundo.
  useEffect(() => {
    if (!temLeve || !window.requestIdleCallback) return
    const fila = [...vaos, ...contextoPath.grupos, ...contextoPath.lista, ...regioes]
    detalhadosRef.current = false
    let id = window.requestIdleCallback(function adiantar(prazo) {
      // Durante um gesto o prazo nunca passa de um quadro (16 ms): mais que isso, a tela está parada.
      // Já aproximado, o detalhe faz falta: anda mesmo com uma animação na tela, que nunca deixa 20 ms livres.
      while (fila.length && prazo.timeRemaining() > (leveRef.current ? 20 : 5)) preparar(fila.pop()?.d)
      if (fila.length) id = window.requestIdleCallback(adiantar)
      else {
        detalhadosRef.current = true
        setDetalhe(detalheNoSvg())
      }
    })
    return () => {
      window.cancelIdleCallback(id)
      detalhadosRef.current = true
    }
  }, [temLeve, vaos, contextoPath, regioes])

  useEffect(() => {
    porNaCopia()
    if (svgRef.current) arrumarRotulos(svgRef.current, regiaoNaTela())
  }, [estados, rotulo, errado, pontosXY, tocado, nomes, posicao, porNaCopia, regiaoNaTela])

  // Alvo revelado fora da tela (mapa aproximado): leva o mapa até ele.
  useEffect(() => {
    const svg = svgRef.current
    if (!rotulo || !svg || !zoomRef.current) return
    const tela = svg.getBoundingClientRect()
    const escala = Math.min(tela.width / vbW, tela.height / vbH)
    if (!(escala > 0)) return
    const livre = areaLivre(svg)
    // Aproximado demais para a resposta caber (Svalbard, com o mapa em Oslo): afasta até ela aparecer inteira.
    const [[x0, y0], [x1, y1]] = rotulo.caixa()
    const cabe = Math.max(inicialRef.current.k, Math.min((livre.w * 0.9) / (x1 - x0), (livre.h * 0.9) / (y1 - y0)) / escala)
    if (cabe < zoomTransform(svg).k) select(svg).call(zoomRef.current.scaleTo, cabe)
    const t = zoomTransform(svg)
    const naCopia = rotulo.x + copiaMaisPerto(rotulo.x, (vbW / 2 - t.x) / t.k, periodoRef.current)
    // Anda só o necessário: centralizar Cabo Verde tirava metade da África da tela. Em cima do país ainda cabem o nome e a seta.
    const topo = livre.y - tela.top
    let dx = quantoAndar(tela.width / 2 + (naCopia * t.k + t.x - vbW / 2) * escala, tela.width, 0.08, 0.92)
    let dy = quantoAndar(tela.height / 2 + (rotulo.y * t.k + t.y - vbH / 2) * escala, tela.height, (topo + (rotulo.minusculo ? 80 : 40)) / tela.height, (topo + livre.h - 24) / tela.height)
    // O nome já estava na tela, mas o lugar aparecia só por uma ponta (Møre og Romsdal): anda até ele caber.
    const esquerda = livre.x - tela.left
    const x = (v: number) => tela.width / 2 + ((v + naCopia - rotulo.x) * t.k + t.x - vbW / 2) * escala + dx
    const y = (v: number) => tela.height / 2 + (v * t.k + t.y - vbH / 2) * escala + dy
    dx += quantoCaber(x(x0), x(x1), esquerda, esquerda + livre.w)
    dy += quantoCaber(y(y0), y(y1), topo, topo + livre.h)
    if (dx || dy) select(svg).call(zoomRef.current.translateBy, dx / escala / t.k, dy / escala / t.k)
  }, [rotulo, vbW, vbH])

  function marcarPonto(e: React.MouseEvent) {
    if (!coordenadas || arrastou.current || !gRef.current) return
    const [x, y] = pointer(e, gRef.current)
    const P = periodoRef.current
    const ll = projecao.invert?.([x, y])
    if (!ll || !Number.isFinite(ll[0]) || Math.abs(ll[1]) > 90) return
    const lon = P > 0 ? ((((ll[0] + 180) % 360) + 360) % 360) - 180 : ll[0]
    const grau = (v: number, mais: string, menos: string) => `${Math.abs(v).toLocaleString(LOCALE_NUMEROS, { maximumFractionDigits: 1 })}° ${v >= 0 ? mais : menos}`
    setPonto(`${grau(ll[1], 'N', 'S')}, ${grau(lon, TEXTOS.leste, TEXTOS.oeste)}`)
  }

  // Leva o amontoado para o meio da tela: aproximando no dedo, o lugar procurado podia sair pela borda.
  function abrirGrupo(e: React.MouseEvent<SVGSVGElement>, [cx, cy]: [number, number], fator: number) {
    e.stopPropagation()
    abriuGrupo.current = Date.now()
    const z = zoomRef.current!
    const t = zoomIdentity.translate(vbW / 2, vbH / 2).scale(zoomTransform(e.currentTarget).k * fator).translate(-cx, -cy)
    // Perto dos polos, o meio da tela mostraria mar que não existe.
    select(e.currentTarget).call(z.transform, enquadramento === 'mundo' || enquadramento === 'continente' ? z.constrain()(t, z.extent().call(e.currentTarget, undefined), z.translateExtent()) : t)
  }

  const semResposta = (id: string) => !estados[id] || estados[id] === 'errado'

  // Países sob a ponta do dedo: primeiro o do meio, depois os da volta (no mar, a costa encostada no dedo).
  function sobODedo({ clientX, clientY }: { clientX: number; clientY: number }) {
    const volta = Array.from({ length: 8 }, (_, i) => [Math.cos((i * Math.PI) / 4), Math.sin((i * Math.PI) / 4)])
    // O anel do meio pega o país estreito que cabia entre o dedo e a volta.
    const pontos = [[0, 0], ...volta.map(([x, y]) => [x / 2, y / 2]), ...volta]
    // Com o WebGL, a conta é na malha dele: perguntar ao navegador recalculava o estilo das 800 formas.
    const [gl, canto] = [glRef.current, canvasRef.current?.getBoundingClientRect()]
    return pontos.flatMap(([a, b]) => {
      const [x, y] = [clientX + PONTA_DO_DEDO * a, clientY + PONTA_DO_DEDO * b]
      if (gl && canto) return gl.regiaoEm(x - canto.left, y - canto.top) ?? []
      const el = document.elementFromPoint(x, y)?.closest<SVGElement>('path.regiao[data-id]')
      const r = el?.getBoundingClientRect()
      return el && r ? { id: el.dataset.id!, tamanho: Math.max(r.width, r.height) } : []
    })
  }

  // Três ou mais países debaixo da ponta do dedo, e o tocado é miúdo: a resposta seria um sorteio.
  function dedoCobreVarios(regioes: { id: string; tamanho: number }[], perto?: string) {
    if (regioes[0]?.tamanho > PAIS_MIUDO) return false
    const ids = new Set(regioes.map((p) => p.id))
    if (perto) ids.add(perto)
    return ids.size > 2 && [...ids].some(semResposta)
  }

  // Conta, e não um círculo invisível por ilhota: eram 1.497 no mundo, e pesavam em cada quadro do arraste.
  function tocarPerto(e: React.MouseEvent<SVGSVGElement>) {
    if (!gRef.current) return
    // No celular, o navegador empurra o clique alguns pixels para o alvo que acha mais provável: tocar no Peru virava Equador. Vale onde o dedo encostou.
    // detail 0: clique sem dedo nem mouse (leitor de tela).
    const dedo = (e.detail && dedoRef.current) || e
    dedoRef.current = null
    const podeAbrir = !arrastou.current && !Object.values(estados).includes('piscar')
    const raio = RAIO_TOQUE * (parseFloat(gRef.current.querySelector<SVGElement>('.com-medidas.soltas')!.style.getPropertyValue('--px')) || 1)
    // Quiz de cidades: vale a mais perto do dedo, mesmo tocando ao lado dela ou onde duas se cobrem.
    if (features.length === 0) {
      const cidade = alvoPerto(pontosXY, pointer(dedo, gRef.current), raio, periodo)
      const grupo = !podeAbrir ? undefined : vizinhaColada(pontosXY, pontosXY.filter((p) => semResposta(p.id)), cidade, AMONTOADAS * raio / RAIO_TOQUE)
      if (grupo && zoomTransform(e.currentTarget).k < inicialRef.current.k * 100) {
        const { cx, cy } = pontosXY.find((p) => p.id === cidade)!
        abrirGrupo(e, [cx + copiaMaisPerto(cx, meioRef.current, periodo), cy], grupo.fator)
        return
      }
      const circulo = [...gRef.current.querySelectorAll<SVGCircleElement>('circle.ponto')].find((c) => c.dataset.id === cidade)
      if (!circulo) return
      e.stopPropagation()
      marcarPonto(e)
      tocarPonto(circulo)
      return
    }
    if ((e.target as Element).classList.contains('ponto')) return
    // O ajuste "Marcador de país pequeno" também muda o alcance do toque.
    const marcador = parseFloat(getComputedStyle(gRef.current).getPropertyValue('--marcador')) || 1
    const debaixo = sobODedo(dedo)
    const direto = debaixo[0]?.id
    const toque = quemFoiTocado(alvos, pointer(dedo, gRef.current), raio * marcador, periodo, direto) ?? (direto ? [direto] as [string] : undefined)
    if (podeAbrir && dedoCobreVarios(debaixo, toque?.[0])) {
      abrirGrupo(e, pointer(dedo, gRef.current), 4)
      return
    }
    if (!toque) return
    e.stopPropagation()
    marcarPonto(e)
    // Tudo o que está sob a ponta do dedo vale: na divisa, o toque caía no vizinho, e num vizinho já respondido não fazia nada.
    clicar(toque[0], [...(toque[1] ?? []), ...alvosSob(alvos, pointer(dedo, gRef.current), (raio * marcador) / 3, periodo), ...debaixo.map((p) => p.id)])
  }

  function tocarPonto(circulo: SVGCircleElement) {
    const id = circulo.dataset.id!
    if (estados[id] === 'correto' || estados[id] === 'parcial') setTocado(id)
    clicar(id, pontosSob(circulo))
  }

  // Setas do teclado arrastam o mapa (foco no mapa; Tab entra nele).
  function teclaSetas(e: KeyboardEvent<SVGSVGElement>) {
    const passo: Record<string, [number, number]> = { ArrowLeft: [40, 0], ArrowRight: [-40, 0], ArrowUp: [0, 40], ArrowDown: [0, -40] }
    const d = passo[e.key]
    if (!d || !svgRef.current || !zoomRef.current) return
    e.preventDefault()
    select(svgRef.current).call(zoomRef.current.translateBy, d[0], d[1])
  }

  function clicar(id: string, sob?: string[]) {
    // Um arraste termina em clique no navegador; ignora para não marcar sem querer.
    if (arrastou.current) return
    onClique?.(id, sob)
  }

  // Botões de zoom: aproximar, afastar e voltar ao enquadramento inicial.
  function aproximar(fator?: number) {
    if (!svgRef.current || !zoomRef.current) return
    const svg = select(svgRef.current)
    if (fator) {
      // Primeiro "+": leva os países do quiz para o meio da tela. Sem isso, na América Central ele aproximava o Canadá.
      const mirar = fator > 1 && enquadramento === 'continente' && features.length > 0 && String(zoomTransform(svgRef.current)) === String(inicialRef.current)
      svg.call(zoomRef.current.scaleBy, fator)
      if (mirar) svg.call(zoomRef.current.translateTo, inicialRef.current.invertX(vbW / 2), meioY)
    } else svg.call(zoomRef.current.transform, inicialRef.current)
  }

  // Jogar pelo teclado. O rótulo é um número: o nome entregaria a resposta.
  function teclado(id: string, n: number, ativo: boolean) {
    if (!onClique || !ativo) return {}
    return {
      tabIndex: 0,
      role: 'button',
      'aria-label': TEXTOS.regiaoN(n + 1),
      onKeyDown: (e: KeyboardEvent<SVGElement>) => {
        // Setas andam para o país seguinte ou anterior da lista; Enter ou espaço escolhe.
        const passo = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }[e.key]
        if (passo) {
          e.preventDefault()
          // Sem isto, a seta também panorama o mapa (o svg ouve o mesmo evento).
          e.stopPropagation()
          const todos = [...(e.currentTarget.ownerSVGElement?.querySelectorAll<SVGElement>('[role="button"][data-id]') ?? [])]
          const i = todos.indexOf(e.currentTarget as SVGElement)
          todos[(i + passo + todos.length) % todos.length]?.focus()
          return
        }
        if (e.key !== 'Enter' && e.key !== ' ') return
        e.preventDefault()
        onClique(id)
      },
    }
  }

  function classe(id: string) {
    const estado = estados[id] ?? 'neutro'
    return estado === 'neutro' ? '' : `estado-${estado}`
  }

  // Fora da tela cheia, o mapa que abre só numa parte do desenho (Europa) tem a forma dessa parte: com a do desenho inteiro, abria baixinho, com mar sobrando dos lados.
  const proporcao = faixaV?.lados && faixaV.span < vbH ? (faixaV.lados[1] - faixaV.lados[0]) / 0.94 / (faixaV.span / 0.9) : vbW / vbH

  const imagemDoRelevo = (clip: string) => relevo && !comGl && <image href={relevo.href} x={relevo.x} y={relevo.y} width={relevo.width} height={relevo.height} preserveAspectRatio="none" clipPath={`url(#${clip})`} className="relevo" />
  return (
    // Altura limitada pela tela: no computador, um continente alto não ocupa a página inteira.
    <div
      className={`geomap ${comGl ? 'com-gl' : ''} ${dificuldade === 'fronteiras' ? '' : dificuldade} ${telaCheia ? 'tela-cheia' : ''} ${relevo ? 'realista' : ''} ${enquadramento === 'mundo' ? 'mundo' : ''} ${enquadramento === 'mundo' && features.length === 0 ? 'so-cidades' : ''}`}
      style={telaCheia ? undefined : { maxWidth: `min(100%, ${(proporcao * 72).toFixed(1)}vh)` }}
    >
      <div className="geomap-quadro">
      <canvas key={telaNova} ref={canvasRef} className="mapa-gl" aria-hidden="true" />
      <svg ref={svgRef} className="geomap-svg" style={telaCheia ? undefined : { aspectRatio: proporcao }} viewBox={`0 0 ${vbW} ${vbH}`} role="img" aria-label={TEXTOS.mapaInterativo} tabIndex={0} onKeyDown={teclaSetas} onClickCapture={tocarPerto} onClick={marcarPonto}>
        {/* O mar é maior que o desenho, para cobrir a tela durante o gesto. Quem corta o que passa do quadro é a caixa .geomap-quadro. */}
        <rect x={-vbW * 20} y={-vbH * 20} width={vbW * 41} height={vbH * 41} className="mar-mapa" />
        {relevo && !comGl && (
          // Recorte pela terra: o mar continua liso. Dois, como na placa: a fita dos vãos escurecia Berlim e Bremen, que ficam dentro de outro estado.
          <>
          <clipPath id={recorte} className="com-medidas">
            {[...vaos, ...contextoPath.lista].map((c, i) => (
              <path key={`k-${i}`} d={c.d} />
            ))}
          </clipPath>
          <clipPath id={`${recorte}-quiz`} className="com-medidas">
            {regioes.filter((r) => !quadros.some((q) => q.ids.includes(r.id))).map((r) => (
              <path key={`r-${r.id}`} d={r.d} style={r.tf} />
            ))}
            {contornoPath.map((c) => (
              <path key={`c-${c.id}`} d={c.d} />
            ))}
          </clipPath>
          </>
        )}
        <g className="amostras">{AMOSTRAS.map((a) => <path key={a} className={a} />)}{regioes.map((r) => r.ilhota && <path key={r.id} data-chao={r.id} className="ilhota-chao" style={{ stroke: relevo?.chao[r.id] }} />)}</g>
        <g ref={formasRef} className="mapa-formas">
        {/* Abaixo do polo Sul não há mar: o que sobra na tela é fundo. */}
        {(enquadramento === 'mundo' || enquadramento === 'continente') && !quadros.length && <rect x={-vbW * 20} y={projecao([0, -90])![1]} width={vbW * 41} height={vbH * 20} className="fora-do-mapa" />}
          {/* Mapa-múndi e continentes: cópias lado a lado para o que cruza a linha de data aparecer inteiro. */}
          {/* Com o WebGL e sem mouse, o toque usa a malha: fica só a cópia do leitor de tela e do teclado. As outras três pesavam na memória e a cada quadro. */}
          {(periodo > 0 ? COPIAS : [0]).map((j, i) => (j === 0 || (comGl ? !semMouse() : todasAsCopias)) && (
            <g key={j} ref={(el) => { copiasRef.current[i] = el }} className="copia" transform={`translate(${j * periodo} 0)`}>
              {!comGl && ['ilhota-borda', 'ilhota-chao'].map((nome) => <g key={nome} className="com-medidas">{regioes.map((r) => r.ilhota && <path key={r.id} d={detalhe & (1 << i) ? r.d : r.dLeve} style={{ ...r.tf, stroke: nome === 'ilhota-chao' ? relevo?.chao[r.id] : undefined }} className={nome} />)}</g>)}
              {/* Por baixo das regiões, que ficam transparentes. */}
              {imagemDoRelevo(recorte)}
              {!comGl && vaos.map((c, n) => <path key={`f-${n}`} d={detalhe & (1 << i) ? c.d : c.dLeve} className="vao" />)}
              {!comGl && contextoPath.grupos.map((c, n) => <path key={`v-${n}`} d={detalhe & (1 << i) ? c.d : c.dLeve} className="contexto" />)}
              {imagemDoRelevo(`${recorte}-quiz`)}
              <g className="com-medidas">
              {quadros.map((q) => (
                <rect key={q.ids[0]} x={q.caixa[0]} y={q.caixa[1]} width={q.caixa[2]} height={q.caixa[3]} className="quadro" onClick={soDele(q) ? () => clicar(soDele(q)!) : undefined} />
              ))}
              {regioes.map((r, n) => (
                <path key={r.id} {...teclado(r.id, n, j === 0)} data-id={r.id} d={detalhe & (1 << i) ? r.d : r.dLeve} style={cores?.[r.id] ? { ...r.tf, fill: cores[r.id], stroke: r.ilhota ? cores[r.id] : undefined } : r.tf} className={`regiao ${r.ilhota ? 'ilhota' : ''} ${!comGl && quadros.some((q) => q.ids.includes(r.id)) ? 'sem-relevo' : ''} ${tons[r.id] ? `tom-${tons[r.id]}` : ''} ${classe(r.id)}`} onClick={() => clicar(r.id)} />
              ))}
              {!comGl && contornoPath.map((c) => (
                <path key={`c-${c.id}`} d={c.d} className="contorno" />
              ))}
              </g>
            </g>
          ))}
        </g>
        <g ref={gRef} className="mapa-vista">
          <g className="com-medidas soltas">
          {!comGl && riosD?.map((d, n) => <path key={`rio-${n}`} d={d} className="rio" />)}
          {/* O alvo que pisca é desenhado por último, por cima dos vizinhos. */}
          {pontosXY
            .map((p, n) => [p, n] as const)
            .sort(([a], [b]) => Number(estados[a.id] === 'piscar') - Number(estados[b.id] === 'piscar'))
            .map(([p, n]) => (
            <circle key={`p-${p.id}`} data-id={p.id} data-x={p.cx} {...teclado(p.id, regioes.length + n, true)} cx={p.cx} cy={p.cy} className={`regiao ponto ${periodo > 0 ? 'na-copia ' : ''}${classe(p.id)}`} onClick={(e) => tocarPonto(e.currentTarget)} />
          ))}
          {/* Nome só depois do acerto (cidades) e no alvo revelado. Nunca no hover, para não entregar a resposta. */}
          {pontosXY
            .filter((p) => dificuldade !== 'sem-pistas' && (estados[p.id] === 'correto' || estados[p.id] === 'parcial'))
            .map((p) => (
              <text key={`t-${p.id}`} data-id={p.id} data-tocado={p.id === tocado ? '' : undefined} x={p.cx} y={p.cy} data-x={p.cx} className={`rotulo-mapa rotulo-cidade${periodo > 0 ? ' na-copia' : ''}`}>
                {p.nome}
              </text>
            ))}
          {nomes?.map((n) => {
            const p = projecao([n.lon, n.lat])
            return p ? (
              <g key={n.nome} className="na-copia" data-x={p[0]}>
                <text x={p[0]} y={p[1]} className="rotulo-mapa rotulo-ilha" textAnchor="middle">
                  {n.nome}
                </text>
              </g>
            ) : null
          })}
          {errado && (
            <g className="na-copia" data-x={errado.x}>
              <text x={errado.x} y={errado.y} data-id={mostrarErro} className="rotulo-mapa rotulo-errado" textAnchor="middle">
                {errado.nome}
              </text>
            </g>
          )}
          {posicao && projecao(posicao) && <g className="na-copia" data-x={projecao(posicao)![0]}><circle cx={projecao(posicao)![0]} cy={projecao(posicao)![1]} r={6} className="minha-posicao" /></g>}
          {/* Seta apontando para o país minúsculo revelado, do mesmo tamanho em qualquer zoom. */}
          {rotulo && (
            <g className="na-copia" data-x={rotulo.x}>
              {rotulo.minusculo && (
                <g transform={`translate(${rotulo.x} ${rotulo.y})`}>
                  <path className={`seta ${mostrarNome && estados[mostrarNome] === 'correto' ? 'certa' : ''}`} d="M-3,-46H3V-22H10L0,-6L-10,-22H-3Z" />
                </g>
              )}
              <text x={rotulo.x} y={rotulo.y} className={`rotulo-mapa rotulo-revelado ${rotulo.minusculo ? 'com-seta' : ''}`} textAnchor="middle">
                {rotulo.nome}
              </text>
            </g>
          )}
          </g>
        </g>
      </svg>
      </div>
      <div ref={escalaRef} className="escala-mapa" aria-hidden="true" hidden />
      {ponto && <output className="coordenadas">{ponto}</output>}
      <div className="geomap-zoom">
        <button type="button" aria-label={TEXTOS.aproximar} onClick={() => aproximar(1.6)}>+</button>
        <button type="button" aria-label={TEXTOS.afastar} onClick={() => aproximar(1 / 1.6)}>−</button>
        <button type="button" aria-label={TEXTOS.resetarZoom} onClick={() => aproximar()}><IconeInicio nome="recentrar" /></button>
      </div>
    </div>
  )
}
