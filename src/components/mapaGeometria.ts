// Cálculo do enquadramento do mapa, sem React: a mesma regra serve ao componente e aos testes.
import { geoAlbers, geoBounds, geoCentroid, geoConicEqualArea, geoDistance, geoPath, geoProjection, type GeoPath, type GeoProjection, type GeoRawProjection } from 'd3-geo'
import type { Position } from 'geojson'
import type { Item } from '../data/geo'
import type { Enquadramento } from './GeoMap'

export const LARGURA = 960
export const ALTURA = 600
export const MARGEM = 20
// Folga em volta dos continentes: com 10, o Amapá e outros extremos ficavam colados na borda.
export const MARGEM_CONTINENTE = 40

export interface Quadro {
  // Quem fica nele: quase sempre uma região só.
  ids: string[]
  projecao: GeoProjection
  // Retângulo do quadro [x, y, largura, altura].
  caixa: [number, number, number, number]
}

export interface Enquadrado {
  projecao: GeoProjection
  // Regiões distantes desenhadas à parte (Havaí, Canárias, Açores, Madeira).
  quadros?: Quadro[]
  vbW: number
  vbH: number
  // Largura de uma volta do globo na tela; 0 quando não há repetição.
  periodo: number
  // Área em que o arraste pode ficar (coordenadas do viewBox).
  limites: [[number, number], [number, number]]
  // Caixa de cada parte de cada país, quando o enquadramento já precisou medir.
  partes?: Map<Item, Caixa[]>
  // Mede outra parte (país de fundo) na mesma conta, aproveitando o que já foi medido nas folgas.
  medir?: (coordinates: Position[][]) => Caixa
}

const FIPS_ALASCA = '02'
export const FIPS_HAVAI = '15'
// Canto do Pacífico onde fica o quadro do Havaí (longitude, latitude do mapa principal).
const LUGAR_DO_QUADRO: [number, number] = [-128, 26]
// Fiji, Divisão do Oeste: um recife desabitado, 450 km a sudoeste, encolheria o mapa. Tóquio: as ilhas Ogasawara, mil km ao sul. Nordland: Jan Mayen. Tongatapu: Ata, desabitada.
const SEM_ILHOTA_LONGE = new Set(['FJI-2620', 'JPN-1860', 'NOR-75', 'TON-4945'])

const FOLGA_DO_QUADRO = 14

// Só a maior parte: a cauda de ilhas Aleutas não encolhe o mapa inteiro.
export function maiorParte(f: Item): Item {
  return partePrincipal(f, 0)
}

// Latitudes da região, com folga, pela maior parte de cada país (a Guiana Francesa não puxa a Europa Ocidental para o equador).
export function faixaDaRegiao(paises: Item[]): [number, number] | undefined {
  if (paises.length === 0) return undefined
  const [[, sul], [, norte]] = unirCaixas(paises.map((f) => caixaEmGraus(maiorParte(f))))
  return [Math.max(-90, sul - 4), Math.min(90, norte + 4)]
}

// O que precisa caber na tela: arquipélago sem ilha dominante (Tafea, Railik) conta inteiro; nos outros, a ilhota distante não encolhe o mapa.
export function partePrincipal(f: Item, minimo = 0.6): Item {
  if (f.geometry.type !== 'MultiPolygon') return f
  let areas = AREAS.get(f.geometry)
  if (!areas) AREAS.set(f.geometry, (areas = f.geometry.coordinates.map(areaNaEsfera)))
  const maior = Math.max(...areas)
  return maior < minimo * areas.reduce((a, b) => a + b, 0) ? f : { ...f, geometry: { type: 'Polygon', coordinates: f.geometry.coordinates[areas.indexOf(maior)] } }
}
const AREAS = new WeakMap<object, number[]>()
// O geoArea do D3, sem criar objetos na memória a cada ponto.
export function areaNaEsfera(poligono: Position[][]): number {
  let soma = 0
  for (const anel of poligono) {
    let l0 = 0
    let cos0 = 0
    let sin0 = 0
    for (let i = 0; i < anel.length; i++) {
      const l = anel[i][0] * RAD
      const f = (anel[i][1] * RAD) / 2 + Math.PI / 4
      const cos = Math.cos(f)
      const sin = Math.sin(f)
      if (i) {
        const k = sin0 * sin
        soma += Math.atan2(k * Math.sin(l - l0), cos0 * cos + k * Math.cos(l - l0))
      }
      l0 = l
      cos0 = cos
      sin0 = sin
    }
  }
  return 2 * (soma < 0 ? 2 * Math.PI + soma : soma)
}

// No mundo repetido, vale a cópia mais perto.
function distancia(a: { cx: number; cy: number }, [x, y]: [number, number], periodo: number) {
  const dx = x - a.cx
  return Math.hypot(periodo > 0 ? dx - Math.round(dx / periodo) * periodo : dx, y - a.cy)
}

// Todas as ilhotas debaixo do dedo: tocar em Singapura contava só como a ilha da Indonésia que estava 1 pixel mais perto.
export const alvosSob = (alvos: Parameters<typeof alvoPerto>[0], dedo: [number, number], raio: number, periodo: number) =>
  alvos.filter((a) => distancia(a, dedo, periodo) <= raio).map((a) => a.id)

// A ilhota mais perto do toque, até a distância do raio.
export function alvoPerto(alvos: { id: string; cx: number; cy: number }[], dedo: [number, number], raio: number, periodo: number): string | undefined {
  let id: string | undefined
  let menor = raio
  for (const a of alvos) {
    const d = distancia(a, dedo, periodo)
    if (d <= menor) [id, menor] = [a.id, d]
  }
  return id
}

// Se a cidade tocada tem colada (a menos de `minimo`) outra ainda sem resposta, diz quanto aproximar para as duas ficarem a 2,5 vezes essa distância.
export function vizinhaColada(cidades: { id: string; cx: number; cy: number }[], livres: typeof cidades, id: string | undefined, minimo: number): { fator: number } | undefined {
  const a = cidades.find((c) => c.id === id)
  if (!a) return undefined
  const d = Math.min(...livres.filter((c) => c !== a).map((c) => Math.hypot(c.cx - a.cx, c.cy - a.cy)))
  return d < minimo ? { fator: Math.min(20, (2.5 * minimo) / Math.max(d, 1e-6)) } : undefined
}

// Perto de uma ilhota, o país debaixo do dedo também vale: tocar no Senegal, perto da Gâmbia, contava como Gâmbia.
// O primeiro é quem leva o erro: a ilhota, só se o toque foi bem perto dela.
export function quemFoiTocado(alvos: Parameters<typeof alvoPerto>[0], dedo: [number, number], raio: number, periodo: number, direto?: string): [string, string[]?] | undefined {
  const perto = alvoPerto(alvos, dedo, raio, periodo)
  if (perto === undefined) return undefined
  if (!direto || direto === perto) return [perto]
  return [alvoPerto(alvos, dedo, raio / 3, periodo) ?? direto, [perto, direto]]
}

export const poligonos = ({ geometry: g }: Pick<Item, 'geometry'>) => (g.type === 'MultiPolygon' ? g.coordinates : g.type === 'Polygon' ? [g.coordinates] : [])

export type Caixa = [[number, number], [number, number]]
export const unirCaixas = (l: Caixa[]): Caixa => [
  [Math.min(...l.map((c) => c[0][0])), Math.min(...l.map((c) => c[0][1]))],
  [Math.max(...l.map((c) => c[1][0])), Math.max(...l.map((c) => c[1][1]))],
]

// Desenha ou mede sem procurar o corte do mapa (o meridiano oposto ao centro), que é a conta mais cara do D3 e só muda quem o cruza.
// Quem cruza tem pontos nas duas pontas: mais de meia volta de largura. Esse segue pelo caminho completo.
export function semCorte<T>(caminho: GeoPath, g: Item['geometry'], fazer: () => T): T {
  const p = caminho.projection() as GeoProjection
  const [giro, inclina] = p.rotate()
  let [a, b] = [Infinity, -Infinity]
  for (const poligono of poligonos({ geometry: g }))
    for (let i = 0; i < poligono[0].length; i++) {
      const l = poligono[0][i][0] + giro
      const x = l - 360 * Math.round(l / 360)
      if (x < a) a = x
      if (x > b) b = x
    }
  if (inclina || !(b - a < 179)) return fazer()
  const corte = p.preclip()
  p.preclip((s) => s)
  try {
    return fazer()
  } finally {
    p.preclip(corte)
  }
}

// Projeção Patterson (Patterson, Šavrič e Jenny, 2014): mapa-múndi de cantos retos. O de antes, de cantos arredondados, deixava
// mar que não existe dos lados. Só a altura depende da latitude.
const alturaPatterson = (f: number) => {
  const f2 = f * f
  return f * (1.0148 + f2 * f2 * (0.23185 + f2 * (-0.14499 + f2 * 0.02406)))
}
const patterson: GeoRawProjection = (l, f) => [l, alturaPatterson(f)]
patterson.invert = (x, y) => {
  let f = y
  for (let i = 0; i < 25; i++) {
    const f2 = f * f
    const passo = (alturaPatterson(f) - y) / (1.0148 + f2 * f2 * (5 * 0.23185 + f2 * (-7 * 0.14499 + f2 * 9 * 0.02406)))
    f -= passo
    if (Math.abs(passo) < 1e-9) break
  }
  return [x, f]
}
export const projecaoDoMundo = () => geoProjection(patterson)

// Projeções sem inclinar, em que vale a conta direta: as do mundo e dos continentes (Patterson, valor 0) e as de um país (o valor é o achatamento da longitude).
const DIRETAS = new WeakMap<object, number>()
const RAD = Math.PI / 180
// Entre pontos a até 3 graus um do outro o D3 nunca acrescenta curva: basta projetar cada ponto.
const PASSO_CURTO = 3 * RAD

// Pontos de um polígono já no desenho, sem as buscas do D3. undefined: tem trecho longo, cruza o corte do mapa ou sai da área desenhada, e aí o D3 é preciso.
function projetarDireto(caminho: GeoPath, coordinates: Position[][]): Float64Array[] | undefined {
  const p = caminho.projection() as GeoProjection
  const achatado = DIRETAS.get(p)
  if (achatado === undefined) return undefined
  const [[x0, y0], [x1, y1]] = p.clipExtent() ?? [[-Infinity, -Infinity], [Infinity, Infinity]]
  const giro = p.rotate()[0] * RAD
  const k = p.scale()
  const [tx, ty] = p.translate()
  let [oeste, leste] = [Infinity, -Infinity]
  const aneis: Float64Array[] = []
  for (const anel of coordinates) {
    const xy = new Float64Array(anel.length * 2)
    let l0 = NaN
    let f0 = NaN
    // São centenas de milhares de pontos: uma lista por ponto virava 20 MB de lixo, e a limpeza travava o mapa segundos depois.
    for (let i = 0; i < anel.length; i++) {
      let l = anel[i][0] * RAD + giro
      if (Math.abs(l) > Math.PI) l -= Math.round(l / (2 * Math.PI)) * 2 * Math.PI
      const f = anel[i][1] * RAD
      if (Math.abs(l - l0) > PASSO_CURTO || Math.abs(f - f0) > PASSO_CURTO) return undefined
      if (l < oeste) oeste = l
      if (l > leste) leste = l
      // A conta da projeção sem criar um par por ponto (semCorte.test.ts confere que o desenho é o mesmo do D3).
      const x = tx + k * (achatado ? l * achatado : l)
      const y = ty - k * (achatado ? f : alturaPatterson(f))
      if (x < x0 || x > x1 || y < y0 || y > y1) return undefined
      xy[2 * i] = x
      xy[2 * i + 1] = y
      l0 = l
      f0 = f
    }
    aneis.push(xy)
  }
  return leste - oeste < 179 * RAD ? aneis : undefined
}

// Trecho longo ganha pontos no meio, reto em latitude e longitude, como na fonte. O D3 liga os dois pontos por um arco: a fronteira
// do paralelo 49 subia e abria uma fenda de mar entre os EUA e o Canadá. Meia volta ou mais é a borda do mapa: fica como está.
export function comPassosCurtos(poligono: Position[][]): Position[][] {
  const passo = (a: Position, b: Position) => Math.max(Math.abs(b[0] - a[0]), Math.abs(b[1] - a[1]))
  const longo = (a: Position, b: Position) => passo(a, b) > 2.9 && passo(a, b) < 180
  if (!poligono.some((anel) => anel.some((p, i) => i > 0 && longo(anel[i - 1], p)))) return poligono
  return poligono.map((anel) => anel.flatMap((p, i) => {
    const a = anel[i - 1]
    if (!a || !longo(a, p)) return [p]
    const n = Math.ceil(passo(a, p) / 2.9)
    return Array.from({ length: n }, (_, k) => (k === n - 1 ? p : [a[0] + ((p[0] - a[0]) * (k + 1)) / n, a[1] + ((p[1] - a[1]) * (k + 1)) / n]))
  }))
}

// O mesmo texto que o D3 daria (três casas; o ponto que fecha o anel vira Z).
const milesimo = (n: number) => Math.round(n * 1e3) / 1e3
export function contornoDe(caminho: GeoPath, g: Item['geometry']): string | null {
  // Somando texto a texto, cada contorno ficava na memória em milhares de pedaços; o join faz um só.
  const d: string[] = []
  for (const poligono of poligonos({ geometry: g }).map(comPassosCurtos)) {
    const aneis = projetarDireto(caminho, poligono)
    if (!aneis) {
      // Só este pedaço vai pelo D3: um trecho longo levava junto todas as ilhas do país.
      const parte = { type: 'Polygon' as const, coordinates: poligono }
      d.push(semCorte(caminho, parte, () => caminho(parte)) ?? '')
      continue
    }
    for (const xy of aneis) {
      for (let i = 0; i < xy.length - 2; i += 2) d.push(`${i ? 'L' : 'M'}${milesimo(xy[i])},${milesimo(xy[i + 1])}`)
      d.push('Z')
    }
  }
  return d.join('') || null
}

// Centro da área no desenho, como o do D3.
export function meioDaArea(caminho: GeoPath, g: Item['geometry']): [number, number] {
  let [sx, sy, sz] = [0, 0, 0]
  for (const poligono of poligonos({ geometry: g })) {
    const aneis = projetarDireto(caminho, poligono)
    if (!aneis) return semCorte(caminho, g, () => caminho.centroid(g))
    for (const xy of aneis)
      for (let i = 2; i < xy.length; i += 2) {
        const x0 = xy[i - 2]
        const y0 = xy[i - 1]
        const x = xy[i]
        const y = xy[i + 1]
        const z = y0 * x - x0 * y
        sx += z * (x0 + x)
        sy += z * (y0 + y)
        sz += z * 3
      }
  }
  return sz ? [sx / sz, sy / sz] : caminho.centroid(g)
}

export function caixaDaParte(caminho: GeoPath, coordinates: Position[][]): Caixa {
  const direto = projetarDireto(caminho, coordinates)
  if (direto) {
    let [x0, y0, x1, y1] = [Infinity, Infinity, -Infinity, -Infinity]
    for (const xy of direto)
      for (let i = 0; i < xy.length; i += 2) {
        if (xy[i] < x0) x0 = xy[i]
        if (xy[i] > x1) x1 = xy[i]
        if (xy[i + 1] < y0) y0 = xy[i + 1]
        if (xy[i + 1] > y1) y1 = xy[i + 1]
      }
    return [[x0, y0], [x1, y1]]
  }
  const parte = { type: 'Polygon' as const, coordinates }
  return semCorte(caminho, parte, () => caminho.bounds(parte))
}

// Caixa em graus, guardada por país. Quem cruza a linha de data (Rússia) começa no leste e termina no oeste: [19, -169].
// O geoBounds é lento e só faz falta para quem dá a volta no polo (Antártida).
// Pelas coordenadas, e não pela geometria: a parte principal de um país é um objeto novo a cada chamada.
const chaveDe = ({ geometry: g }: Item): object => ('coordinates' in g ? g.coordinates : g)
const caixasEmGraus = new WeakMap<object, Caixa>()
export function caixaEmGraus(f: Item): Caixa {
  let c = caixasEmGraus.get(chaveDe(f))
  if (!c) {
    let [oeste, sul, leste, norte] = [Infinity, Infinity, -Infinity, -Infinity]
    let menorLeste = Infinity
    let maiorOeste = -Infinity
    for (const poligono of poligonos(f))
      for (const p of poligono[0]) {
        // Longitude seguida depois da linha de data (190, nos estados da Rússia) volta para -170.
        const lon = p[0] > 180 ? p[0] - 360 : p[0]
        const lat = p[1]
        if (lon >= 0 && lon < menorLeste) menorLeste = lon
        if (lon < 0 && lon > maiorOeste) maiorOeste = lon
        if (lon < oeste) oeste = lon
        if (lat < sul) sul = lat
        if (lon > leste) leste = lon
        if (lat > norte) norte = lat
      }
    c = [[oeste, sul], [leste, norte]]
    if (!(c[1][0] - c[0][0] < 180)) c = menorLeste - maiorOeste > 10 && Number.isFinite(maiorOeste) ? [[menorLeste, c[0][1]], [maiorOeste, c[1][1]]] : geoBounds(f)
    caixasEmGraus.set(chaveDe(f), c)
  }
  return c
}

// Diz se um país ou lago pode aparecer num mapa de largura x altura: projetar o mundo todo para mostrar um pedaço travava o celular.
export function pertoDoQuadro(projecao: GeoProjection, largura: number, altura: number): (f: Item) => boolean {
  const graus = 180 / Math.PI
  const centro = projecao.invert!([largura / 2, altura / 2])!
  const [lon, lat] = centro
  // Círculo no globo que cobre o quadro, com folga; canto fora do mapa dá NaN, e aí tudo conta como perto.
  const cantos = [[0, 0], [largura, 0], [0, altura], [largura, altura], [largura / 2, 0], [largura / 2, altura]]
  const raio = Math.max(...cantos.map((q) => geoDistance(centro, projecao.invert!(q as [number, number])!))) * graus * 1.1
  if (!(raio < 90)) return () => true
  const meia = Math.abs(lat) + raio < 90 ? Math.asin(Math.sin(raio / graus) / Math.cos(lat / graus)) * graus : 180
  return (f) => {
    const [[oeste, sul], [leste, norte]] = caixaEmGraus(f)
    if (sul > lat + raio || norte < lat - raio) return false
    if (meia === 180 || leste - oeste >= 360) return true
    const doOeste = (((lon - oeste) % 360) + 360) % 360
    return doOeste <= ((leste - oeste + 360) % 360) + meia || doOeste >= 360 - meia
  }
}

// Oeste e leste do quiz no desenho: o que tem de caber na largura da tela ao abrir.
// De cada país contam as partes grandes (a Guiana Francesa e os Açores não puxam a tela). Um país que sozinho
// ocupa mais da metade da largura e esticaria muito a dos outros (a Rússia, na Europa) aparece só em parte.
// medidas: caixa de cada parte de um país no desenho, quando já calculada.
export function larguraDoQuiz(features: Item[], projecao: GeoProjection, medidas?: (f: Item) => Caixa[]): [number, number] {
  const caminho = geoPath(projecao)
  const lados = features.flatMap((f) => {
    const partes = poligonos(f).map((coordinates) => ({ type: 'Polygon' as const, coordinates }))
    const caixas = medidas?.(f) ?? partes.map((p) => caminho.bounds(p))
    // A área nunca passa da caixa: ilhota com caixa pequena sai sem medir a área, que é a conta cara. Parte única nem precisa dela.
    const daCaixa = caixas.map(([[x0, y0], [x1, y1]]) => (x1 - x0) * (y1 - y0))
    const areas = partes.map(() => 0)
    let maior = 0
    if (partes.length > 1)
      for (const i of [...partes.keys()].sort((a, b) => daCaixa[b] - daCaixa[a])) {
        if (daCaixa[i] < maior * 0.2) break
        areas[i] = semCorte(caminho, partes[i], () => caminho.area(partes[i]))
        maior = Math.max(maior, areas[i])
      }
    const xs = caixas.filter((_, i) => areas[i] >= maior * 0.2).flatMap((c) => c.map((p) => p[0])).filter(Number.isFinite)
    return xs.length ? [[Math.min(...xs), Math.max(...xs)] as [number, number]] : []
  })
  const unir = (l: [number, number][]): [number, number] => [Math.min(...l.map((a) => a[0])), Math.max(...l.map((a) => a[1]))]
  const todos = unir(lados)
  const total = todos[1] - todos[0]
  const resto = lados.filter((a) => {
    if (a[1] - a[0] <= total / 2) return true
    const outros = lados.filter((b) => b !== a)
    // Com dois países, os dois têm de caber (Austrália e Nova Zelândia).
    if (outros.length < 2) return true
    const [x0, x1] = unir(outros)
    return x1 - x0 > total * 0.5
  })
  return resto.length ? unir(resto) : todos
}

// Quanto o mapa sobe (px) para nenhum país ou ilha do quiz abrir com o meio embaixo dos botões de zoom (o Caribe, na América Central).
// topo: até onde o quiz pode subir. Caixas em px da tela.
export function subirDosBotoes(caixas: Caixa[], [[bx0, by0], [bx1]]: Caixa, altura: number, topo: number): number {
  // No modo digitar os botões ficam no alto: subir só levaria o quiz para baixo deles.
  if (by0 < altura / 2) return 0
  const fundos = caixas.flatMap(([[x0, y0], [x1, y1]]) => {
    const [x, y] = [(x0 + x1) / 2, (y0 + y1) / 2]
    return x > bx0 && x < bx1 && y > by0 && y < altura ? [y1] : []
  })
  if (!fundos.length) return 0
  return Math.max(0, Math.min(Math.max(...fundos) - by0 + 8, Math.min(...caixas.map((c) => c[0][1])) - topo))
}

// Altura do meio do quiz: a mediana dos países, cada um pela maior parte. Um país enorme (a Rússia) ou uma ilha longe não puxam o ponto.
export function meioDoQuiz(partesPorPais: Caixa[][]): number {
  const area = ([[x0, y0], [x1, y1]]: Caixa) => (x1 - x0) * (y1 - y0)
  const meios = partesPorPais.filter((l) => l.length).map((l) => l.reduce((a, b) => (area(b) > area(a) ? b : a))).map((c) => (c[0][1] + c[1][1]) / 2)
  return meios.sort((a, b) => a - b)[meios.length >> 1]
}

// EUA: Alasca no lugar verdadeiro (mesma projeção dos demais); Havaí, na mesma escala, dentro de um quadro mais perto.
// Cada parte medida uma vez só, na escala de fábrica da projeção: `enquadrarEua` só a multiplica.
function medidorDosEua() {
  if (medidasDoPais.chave !== 'eua') medidasDoPais = { chave: 'eua', caixas: new WeakMap() }
  const { caixas } = medidasDoPais
  const caminho = geoPath(geoAlbers())
  return (coordinates: Position[][]): Caixa => {
    let caixa = caixas.get(coordinates)
    if (!caixa) caixas.set(coordinates, (caixa = caixaDaParte(caminho, coordinates)))
    return caixa
  }
}
export const medidasDosEuaAdiantadas = (itens: Item[]): (() => unknown)[] => {
  const medir = medidorDosEua()
  return itens.flatMap(poligonos).map((c) => () => medir(c))
}
function enquadrarEua(itens: Item[], pontos: Lugar[] = []): Enquadrado {
  const base = geoAlbers()
  const medir = medidorDosEua()
  const caixas = itens.filter((f) => f.id !== FIPS_HAVAI).map((f) => unirCaixas(poligonos(f.id === FIPS_ALASCA ? maiorParte(f) : f).map(medir)))
  const itemHavai = itens.find((f) => f.id === FIPS_HAVAI)
  // Cidades nas ilhas que a caixa do Alasca deixa de fora (Unalaska). As do Havaí ficam no quadro dele.
  if (!itemHavai) for (const p of pontos) { const q = base([p.lon, p.lat]); if (q) caixas.push([q, q]) }
  let havai: GeoProjection | undefined
  let quadro: Quadro['caixa'] | undefined
  if (itemHavai) {
    havai = geoConicEqualArea().rotate([157, 0]).center([-3, 19.9]).parallels([8, 18]).scale(base.scale()).translate([0, 0])
    const [[x0, y0], [x1, y1]] = geoPath(havai).bounds(itemHavai)
    const [lx, ly] = base(LUGAR_DO_QUADRO)!
    havai.translate([lx - (x0 + x1) / 2, ly - (y0 + y1) / 2])
    const w = x1 - x0 + 2 * FOLGA_DO_QUADRO
    const h = y1 - y0 + 2 * FOLGA_DO_QUADRO
    quadro = [lx - w / 2, ly - h / 2, w, h]
    caixas.push([
      [quadro[0], quadro[1]],
      [quadro[0] + w, quadro[1] + h],
    ])
  }
  const esq = Math.min(...caixas.map((c) => c[0][0]))
  const topo = Math.min(...caixas.map((c) => c[0][1]))
  const dir = Math.max(...caixas.map((c) => c[1][0]))
  const fundo = Math.max(...caixas.map((c) => c[1][1]))
  const k = Math.min((LARGURA - 2 * MARGEM) / (dir - esq), (ALTURA - 2 * MARGEM) / (fundo - topo))
  // A tela é a caixa do que aparece: numa caixa deitada fixa, a Califórnia ocupava um terço da largura do celular.
  const vbW = k * (dir - esq) + 2 * MARGEM
  const vbH = k * (fundo - topo) + 2 * MARGEM
  const dx = MARGEM - k * esq
  const dy = MARGEM - k * topo
  for (const p of [base, ...(havai ? [havai] : [])]) {
    const [tx, ty] = p.translate()
    p.scale(p.scale() * k).translate([tx * k + dx, ty * k + dy])
  }
  if (quadro) quadro = [quadro[0] * k + dx, quadro[1] * k + dy, quadro[2] * k, quadro[3] * k]
  const quadros = havai && quadro ? [{ ids: [FIPS_HAVAI], projecao: havai, caixa: quadro }] : undefined
  return {
    projecao: base,
    quadros,
    vbW,
    vbH,
    periodo: 0,
    limites: [[0, 0], [vbW, vbH]],
    medir: (coordinates) => {
      const [[a, b], [c, d]] = medir(coordinates)
      return [[a * k + dx, b * k + dy], [c * k + dx, d * k + dy]]
    },
  }
}

// Ilhas longe do resto do país: sem o quadro, encolheriam o mapa inteiro no quiz das regiões.
// Cada quadro fica num ponto de mar (longitude, latitude do mapa principal), perto do litoral e na direção
// verdadeira da ilha: Canárias, Madeira, Ilhas Exteriores (Seicheles), Okinawa e Annobón a sudoeste, Svalbard ao norte, Açores, Galápagos e Yap a oeste. O teste confere que não cobre terra.
// Regiões com o mesmo ponto dividem um quadro só.
export const LUGAR_DAS_ILHAS: Record<string, [number, number]> = {
  'ES-R-Canary Is.': [-9.7, 35.35],
  'PRT-735': [-11.15, 39.6],
  'PRT-736': [-10.4, 37.75],
  'ECU-1270': [-81.95, 0.3],
  // Seicheles: Praslin, La Digue e as outras ilhas do norte num quadro só. 23 dos 26 distritos ficam em Mahé, que ocupava um quarto da largura.
  'SYC-5204': [55.66, -4.5],
  'SYC-5211': [55.66, -4.5],
  'SYC-5212': [55.66, -4.5],
  'SYC-5197': [55.4, -4.775],
  'GNQ-1467': [8.45, 1.2],
  'FSM-4943': [147.4, 8.2],
  // Fiji: Rotuma, 450 km ao norte. Sem o quadro, abria atrás do botão de voltar ou da régua.
  'FJI-2658': [177.65, -16.1],
  // Japão: Okinawa. Esticado até ela, o mapa abria com quase todas as províncias menores que a ponta do dedo.
  'JPN-3502': [135.4, 30.5],
  // Noruega: Svalbard, ao norte, mais perto do polo que do país.
  'NOR-901': [8, 69],
  // Tonga: Niuas, 300 km ao norte do resto. Abria atrás da régua e deixava as outras ilhas minúsculas.
  'TON-4947': [-174.66, -18.2],
  // Granada: Carriacou, ao norte.
  'GRD-5069': [-61.68, 12.305],
  // São Tomé e Príncipe: Príncipe, 140 km a nordeste.
  'STP-4862': [6.6, 0.56],
  // Taiwan: Kinmen, encostada na China.
  'TWN-3415': [119.35, 24.4],
  // Nova Zelândia: Kermadec, Chatham, Antípodas, Campbell e Auckland.
  'NZL-5471': [177.3, -36.1],
  'NZL-5470': [177.3, -43.3],
  'NZL-5477': [175.6, -46.3],
  'NZL-5478': [171.8, -48.4],
  'NZL-5479': [167.6, -49],
  // Maurício: Agalega ao norte e Rodrigues a leste. Sem os quadros, a ilha principal ficava do tamanho de um botão.
  'MUS-5180': [57.38, -20],
  'MUS-5194': [57.71, -19.9],
  // Palau: Sonsorol e Hatobohei, a sudoeste.
  'PLW-5259': [134.15, 7.75],
  'PLW-5247': [134.22, 7.5],
  // Antígua e Barbuda: Barbuda ao norte e Redonda a sudoeste.
  'ATG-5091': [-61.79, 17.25],
  'ATG-5092': [-61.885, 16.95],
}

// Açores, Madeira, Canárias e Galápagos reduzidas: no tamanho certo, os Açores são mais largos que Portugal, e os quadros espremiam o país. Tocar no mar do quadro vale pela ilha.
// Barbuda também: é quase do tamanho de Antígua.
// Hatobohei também: os dois recifes, longe um do outro, são mais largos que Palau.
// Kermadec, Antípodas, Campbell, Sonsorol, Redonda e Rotuma ampliadas: no tamanho certo seriam só um ponto.
// Praslin e La Digue, e as Ilhas Exteriores, num terço: no tamanho certo, empurravam Mahé para um canto.
// Okinawa, Svalbard e Niuas na metade: são quase tão compridas quanto o resto do país.
const ESCALA_DAS_ILHAS: Record<string, number> = { 'JPN-3502': 0.5, 'NOR-901': 0.5, 'TON-4947': 0.42, 'GRD-5069': 0.8, 'SYC-5204': 0.35, 'SYC-5197': 0.25, 'ES-R-Canary Is.': 0.6, 'ECU-1270': 0.55, 'PRT-735': 0.35, 'PRT-736': 0.5, 'PLW-5247': 0.5, 'PLW-5259': 3, 'ATG-5091': 0.5, 'ATG-5092': 3, 'NZL-5471': 3, 'NZL-5477': 3, 'NZL-5478': 2, 'FJI-2658': 2 }

// País no lugar; cada arquipélago num quadro sobre o mar, na mesma escala (menos os de ESCALA_DAS_ILHAS).
function enquadrarComQuadros(perto: Item[], longe: Item[], contorno: Item[]): Enquadrado {
  const itens = [...perto.map((f) => (SEM_ILHOTA_LONGE.has(f.id) ? partePrincipal(f) : f)), ...contorno]
  const { projecao, medir } = medidorDosQuadros(perto)
  // A conta do fitExtent do D3, com cada parte medida uma vez só.
  const [[a0, b0], [a1, b1]] = unirCaixas(itens.flatMap((f) => poligonos(f).map(medir)))
  const [largura, altura] = [LARGURA - 2 * MARGEM, ALTURA - 2 * MARGEM]
  const k = Math.min(largura / (a1 - a0), altura / (b1 - b0))
  const [kx, ky] = [MARGEM + (largura - k * (a0 + a1)) / 2, MARGEM + (altura - k * (b0 + b1)) / 2]
  projecao.scale(projecao.scale() * k).translate([kx, ky])
  const lugares = [...new Set(longe.map((f) => String(LUGAR_DAS_ILHAS[f.id])))]
  const quadros: Quadro[] = lugares.map((lugar) => {
    const grupo = longe.filter((f) => String(LUGAR_DAS_ILHAS[f.id]) === lugar)
    const f = { type: 'FeatureCollection' as const, features: grupo }
    const [lon, lat] = grupo.length === 1 ? centroDe(grupo[0]) : geoCentroid(f)
    const p = projecaoDoPais(lat).rotate([-lon, 0]).scale(projecao.scale() * (grupo.map((g) => ESCALA_DAS_ILHAS[g.id]).find(Boolean) ?? 1)).translate([0, 0])
    // Arquipélago mais largo que o próprio país (Ilhas Exteriores): o quadro mostra só a ilha maior.
    const caminho = geoPath(p)
    const inteiro = unirCaixas(grupo.flatMap(poligonos).map((c) => caixaDaParte(caminho, c)))
    const [[a, b], [c, d]] = inteiro[1][0] - inteiro[0][0] > LARGURA ? geoPath(p).bounds(maiorParte(grupo[0])) : inteiro
    const [lx, ly] = projecao(LUGAR_DAS_ILHAS[grupo[0].id])!
    p.translate([lx - (a + c) / 2, ly - (b + d) / 2])
    const w = c - a + 2 * FOLGA_DO_QUADRO
    const h = d - b + 2 * FOLGA_DO_QUADRO
    return { ids: grupo.map((g) => g.id), projecao: p, caixa: [lx - w / 2, ly - h / 2, w, h] }
  })
  const [[x0, y0], [x1, y1]] = [[a0 * k + kx, b0 * k + ky], [a1 * k + kx, b1 * k + ky]]
  const esq = Math.min(x0, ...quadros.map((q) => q.caixa[0]))
  const topo = Math.min(y0, ...quadros.map((q) => q.caixa[1]))
  const vbW = Math.max(x1, ...quadros.map((q) => q.caixa[0] + q.caixa[2])) - esq + 2 * MARGEM_CONTINENTE
  const vbH = Math.max(y1, ...quadros.map((q) => q.caixa[1] + q.caixa[3])) - topo + 2 * MARGEM_CONTINENTE
  const dx = MARGEM_CONTINENTE - esq
  const dy = MARGEM_CONTINENTE - topo
  for (const p of [projecao, ...quadros.map((q) => q.projecao)]) {
    const [tx, ty] = p.translate()
    p.translate([tx + dx, ty + dy])
  }
  for (const q of quadros) {
    const [x, y, w, h] = (q.caixa = [q.caixa[0] + dx, q.caixa[1] + dy, q.caixa[2], q.caixa[3]])
    q.projecao.clipExtent([[x, y], [x + w, y + h]])
  }
  return {
    projecao,
    quadros,
    vbW,
    vbH,
    periodo: 0,
    limites: [[0, 0], [vbW, vbH]],
    medir: (coordinates) => {
      const [[a, b], [c, d]] = medir(coordinates)
      return [[a * k + kx + dx, b * k + ky + dy], [c * k + kx + dx, d * k + ky + dy]]
    },
  }
}
const medidorDosQuadros = (perto: Item[]) => {
  const [lon, lat] = geoCentroid({ type: 'MultiPoint', coordinates: perto.map(centroDe) })
  return medidorEm(lat, lon)
}

// Folga em volta do país: aparece um pouco dos vizinhos, e a barra do topo não cobre o norte.
export const FOLGA_DO_PAIS = 60

type Lugar = { lon: number; lat: number }
// Cidade fora da caixa (Tarawa, no quiz de Kiribati): a tela passa a ser as partes mais perto de cada cidade do quiz. Sem isso, não dava para chegar até ela.
export function caixaComPontos(caixa: Caixa, partes: Caixa[], pontos: [number, number][]): Caixa {
  const distancia = ([[x0, y0], [x1, y1]]: Caixa, [x, y]: [number, number]) => Math.hypot(Math.max(x0 - x, 0, x - x1), Math.max(y0 - y, 0, y - y1))
  const lado = Math.max(caixa[1][0] - caixa[0][0], caixa[1][1] - caixa[0][1])
  if (pontos.every((p) => distancia(caixa, p) < lado * 0.03)) return caixa
  return unirCaixas(pontos.flatMap((p) => [[p, p] as Caixa, partes.reduce((a, b) => (distancia(b, p) < distancia(a, p) ? b : a), caixa)]))
}

// Mapa de um país só: largura e altura na proporção certa na latitude dele. Com a projeção do mundo, a Rússia e o Canadá
// saíam achatados (até o dobro da largura), e as regiões ficavam finas para o dedo.
function projecaoDoPais(lat: number): GeoProjection {
  const c = Math.cos((lat * Math.PI) / 180)
  const conta: GeoRawProjection = (x, y) => [x * c, y]
  conta.invert = (x, y) => [x / c, y]
  const projecao = geoProjection(conta)
  DIRETAS.set(projecao, c)
  return projecao
}

// Estados de um país: a tela é o próprio país, não o mundo de polo a polo (a Áustria abria na África).
function enquadrarPais(itens: Item[], centro?: [number, number], pontos: Lugar[] = []): Enquadrado {
  const { projecao, principais, meio, medir } = medidorDoPais(itens, centro)
  // Cada parte de cada estado é medida uma vez só, na escala padrão; o resto é conta (como no mapa de continente).
  const medidas = new Map(itens.map((f) => [f, poligonos(f).map((coordinates) => ({ coordinates, caixa: medir(coordinates) }))] as const))
  const [[x0, y0], [x1, y1]] = caixaComPontos(
    unirCaixas(itens.flatMap((f, i) => {
      const daTela = new Set(poligonos(principais[i]))
      return medidas.get(f)!.filter((p) => daTela.has(p.coordinates)).map((p) => p.caixa)
    })),
    itens.flatMap((f) => medidas.get(f)!.map((p) => p.caixa)),
    pontos.flatMap((p) => [projecao([p.lon, p.lat]) ?? []].filter((q): q is [number, number] => q.length === 2)),
  )
  const k = Math.min(LARGURA / (x1 - x0), ALTURA / (y1 - y0))
  const vbW = (x1 - x0) * k + 2 * FOLGA_DO_PAIS
  const vbH = (y1 - y0) * k + 2 * FOLGA_DO_PAIS
  const [tx, ty] = [FOLGA_DO_PAIS - x0 * k, FOLGA_DO_PAIS - y0 * k]
  projecao.scale(projecao.scale() * k).translate([tx, ty])
  // Nesta escala o resto do mundo ficaria enorme: desenha só o que está perto.
  const [e0, e1, e2, e3] = [-2 * LARGURA, -2 * ALTURA, vbW + 2 * LARGURA, vbH + 2 * ALTURA]
  projecao.clipExtent([[e0, e1], [e2, e3]])
  const noDesenho = ([[a, b], [c, d]]: Caixa): Caixa => [[a * k + tx, b * k + ty], [c * k + tx, d * k + ty]]
  const partes = new Map(itens.map((f) => [f, medidas.get(f)!.map((m): Caixa => {
    const [[a, b], [c, d]] = noDesenho(m.caixa)
    const caixa: Caixa = [[Math.max(e0, a), Math.max(e1, b)], [Math.min(e2, c), Math.min(e3, d)]]
    // Ilha toda fora do desenho (Kiribati): caixa vazia, como a do geoPath, para não alargar o arraste.
    return caixa[0][0] > caixa[1][0] || caixa[0][1] > caixa[1][1] ? [[Infinity, Infinity], [-Infinity, -Infinity]] : caixa
  })] as const))
  const caminho = geoPath(projecao)
  const chave = [k, tx, ty, vbW, vbH, meio[1], ...projecao.rotate()].join(' ')
  if (cortadasDoPais.chave !== chave) cortadasDoPais = { chave, caixas: new WeakMap() }
  const cortadas = cortadasDoPais.caixas
  return {
    projecao,
    vbW,
    vbH,
    periodo: 0,
    limites: [[0, 0], [vbW, vbH]],
    partes,
    // Vizinho: inteiro dentro do desenho, vale a medida das folgas. Cortado pela borda, só medindo o pedaço que sobra.
    medir: (coordinates) => {
      const pronta = cortadas.get(coordinates)
      if (pronta) return pronta
      const caixa = noDesenho(medir(coordinates))
      const [[a, b], [c, d]] = caixa
      if (a > e0 && b > e1 && c < e2 && d < e3) return caixa
      const cortada = caixaDaParte(caminho, coordinates)
      cortadas.set(coordinates, cortada)
      return cortada
    },
  }
}

// Como medidorDoCentro, para o mapa de um país: a projeção depende também da latitude dele.
let cortadasDoPais = { chave: '', caixas: new WeakMap<object, Caixa>() }
let medidasDoPais = { chave: '', caixas: new WeakMap<object, Caixa>() }
function medidorDoPais(itens: Item[], centro?: [number, number]) {
  const principais = itens.map((f) => (itens.length > 1 ? partePrincipal(f) : maiorParte(f)))
  const meio = geoCentroid({ type: 'MultiPoint', coordinates: principais.map(centroDe) })
  const [lon] = centro ?? meio
  return { ...medidorEm(meio[1], lon), principais, meio }
}
function medidorEm(lat: number, lon: number) {
  const chave = `${lat} ${lon}`
  if (medidasDoPais.chave !== chave) medidasDoPais = { chave, caixas: new WeakMap() }
  const { caixas } = medidasDoPais
  const projecao = projecaoDoPais(lat).rotate([-lon, 0]).translate([0, 0])
  // Outra igual para medir: a do mapa muda de escala e ganha corte.
  const caminho = geoPath(projecaoDoPais(lat).rotate([-lon, 0]).translate([0, 0]))
  const medir = (coordinates: Position[][]): Caixa => {
    let caixa = caixas.get(coordinates)
    if (!caixa) caixas.set(coordinates, (caixa = caixaDaParte(caminho, coordinates)))
    return caixa
  }
  return { projecao, medir }
}

// As contas do mapa de um país, uma a uma, para as folgas: a Rússia inteira de uma vez parava a tela por 0,2 s num celular lento.
export function medidasDoPaisAdiantadas(features: Item[], contorno: Item[], contexto: Item[], centro?: [number, number], pontos: Lugar[] = []): (() => unknown)[] {
  // Tira do fim: primeiro o centro e a caixa de cada região; depois, com o centro do mapa sabido, cada parte.
  const fila: (() => unknown)[] = []
  const itens = [...features, ...contorno]
  const partes = [...itens, ...contexto].flatMap(poligonos)
  const perto = features.filter((f) => !(f.id in LUGAR_DAS_ILHAS))
  if (perto.length && perto.length < features.length) {
    fila.push(() => {
      const { medir } = medidorDosQuadros(perto)
      fila.push(...partes.map((c) => () => medir(c)))
    })
    fila.push(...perto.map((f) => () => centroDe(f)))
  } else
    fila.push(() => {
      const { medir } = medidorDoPais(itens, centro)
      // Por último, com o enquadramento sabido: os vizinhos cortados pela borda do desenho.
      fila.push(() => {
        const { medir } = enquadrarPais(itens, centro, pontos)
        fila.push(...contexto.flatMap((f) => poligonos(f).map((c) => () => medir!(c))))
      })
      fila.push(...partes.map((c) => () => medir(c)))
    })
  fila.push(...contexto.map((f) => () => caixaEmGraus(f)), ...itens.map((f) => () => { centroDe(itens.length > 1 ? partePrincipal(f) : maiorParte(f)); caixaEmGraus(f) }))
  return fila
}

// Caixa de cada parte de país na escala padrão, guardada para o último centro usado: o mapa adiantado mede aos poucos e o cálculo só junta.
let medidasDoCentro = { lon: NaN, caixas: new WeakMap<object, Caixa>() }
function medidorDoCentro(lon: number) {
  if (medidasDoCentro.lon !== lon) medidasDoCentro = { lon, caixas: new WeakMap() }
  const { caixas } = medidasDoCentro
  const projecao = projecaoDoMundo().rotate([-lon, 0]).translate([0, 0])
  DIRETAS.set(projecao, 0)
  const caminho = geoPath(projecao)
  const medir = (coordinates: Position[][]): Caixa => {
    let caixa = caixas.get(coordinates)
    if (!caixa) caixas.set(coordinates, (caixa = caixaDaParte(caminho, coordinates)))
    return caixa
  }
  return { projecao, medir }
}
// O geoCentroid do D3 (média dos lados na esfera, com o peso da área), sem criar números na memória a cada ponto: eram 20 MB ao abrir o jogo.
function centroNaEsfera(g: Item['geometry']): [number, number] | undefined {
  let [sx, sy, sz] = [0, 0, 0]
  for (const poligono of poligonos({ geometry: g }))
    for (const anel of poligono) {
      let [x0, y0, z0] = [0, 0, 0]
      // O último ponto repete o primeiro: fecha o anel.
      for (let i = 0; i < anel.length; i++) {
        const f = anel[i][1] * RAD
        const l = anel[i][0] * RAD
        const cos = Math.cos(f)
        const x = cos * Math.cos(l)
        const y = cos * Math.sin(l)
        const z = Math.sin(f)
        if (i) {
          const cx = y0 * z - z0 * y
          const cy = z0 * x - x0 * z
          const cz = x0 * y - y0 * x
          const m = Math.sqrt(cx * cx + cy * cy + cz * cz)
          const v = m && -Math.asin(m) / m
          sx += v * cx
          sy += v * cy
          sz += v * cz
        }
        x0 = x
        y0 = y
        z0 = z
      }
    }
  const m = Math.hypot(sx, sy, sz)
  return m > 1e-6 ? [Math.atan2(sy, sx) / RAD, Math.asin(sz / m) / RAD] : undefined
}
// O centro de um país não muda: calculado a cada mapa, era um terço do preparo da lista de continentes.
const CENTROS = new WeakMap<object, [number, number]>()
export function centroDe(f: Item): [number, number] {
  let c = CENTROS.get(chaveDe(f))
  if (!c) CENTROS.set(chaveDe(f), (c = centroNaEsfera(f.geometry) ?? geoCentroid(f)))
  return c
}
// Sem centro definido (quiz de continente), o mapa abre no meio dos países: cada país pesa igual.
const lonDoCentro = (features: Item[], centro?: [number, number]) => (centro ?? geoCentroid({ type: 'MultiPoint', coordinates: features.map(centroDe) }))[0]

// As medidas do mapa do mundo ou de um continente, uma a uma, para fazer nas folgas do celular.
export function medidasAdiantadas(features: Item[], contorno: Item[], centro?: [number, number]): (() => unknown)[] {
  const { medir } = medidorDoCentro(lonDoCentro(features, centro))
  return [...features, ...contorno].flatMap((f) => poligonos(f).map((c) => () => medir(c)))
}

export function enquadrarMapa(features: Item[], enquadramento: Enquadramento, contorno: Item[] = [], centro?: [number, number], pontos: Lugar[] = []): Enquadrado {
  if (enquadramento === 'eua') return enquadrarEua([...features, ...contorno], pontos)
  const longe = features.filter((f) => f.id in LUGAR_DAS_ILHAS)
  if (longe.length && longe.length < features.length) return enquadrarComQuadros(features.filter((f) => !(f.id in LUGAR_DAS_ILHAS)), longe, contorno)
  if (enquadramento === 'pais') return enquadrarPais([...features, ...contorno], centro, pontos)
  const { projecao, medir } = medidorDoCentro(lonDoCentro(features, centro))
  // Cada parte de cada país é medida uma vez só, na escala padrão; o resto é conta. Projetar tudo três vezes era quase metade da espera ao abrir o mundo.
  const medidas = new Map([...features, ...contorno].map((f) => [f, poligonos(f).map(medir)] as const))
  // Polo Norte entra no enquadramento do mundo e dos continentes (só para medir a tela, não é desenhado).
  const polo = projecao([0, 90])!
  const [[x0, y0], [x1, y1]] = unirCaixas([...[...medidas.values()].flat(), [polo, polo]])
  const k = Math.min((LARGURA - 2 * MARGEM) / (x1 - x0), (ALTURA - 2 * MARGEM) / (y1 - y0))
  // A tela mostra só a área do desenho (sem mar extra acima e abaixo).
  const vbW = (x1 - x0) * k + 2 * MARGEM_CONTINENTE
  const vbH = (y1 - y0) * k + 2 * MARGEM_CONTINENTE
  const tx = MARGEM_CONTINENTE - x0 * k
  const ty = MARGEM_CONTINENTE - y0 * k
  projecao.scale(projecao.scale() * k).translate([tx, ty])
  const noDesenho = ([[a, b], [c, d]]: Caixa): Caixa => [[a * k + tx, b * k + ty], [c * k + tx, d * k + ty]]
  const partes = new Map([...medidas].map(([f, l]) => [f, l.map(noDesenho)] as const))
  const semGiro = projecaoDoMundo().scale(projecao.scale())
  const periodo = Math.abs(semGiro([180, 0])![0] - semGiro([-180, 0])![0])
  return {
    projecao,
    vbW,
    vbH,
    periodo,
    limites: [[0, 0], [vbW, vbH]],
    partes,
    medir: (c) => noDesenho(medir(c)),
  }
}

// O mundo cobre a tela do polo Norte ao Sul: além deles não há mar. Este zoom é o inicial e o mínimo.
// `vb` é o tamanho do desenho; `svg`, o dele na tela; `visivel`, o topo e a base da tela contados do alto do svg.
export function cobrirPolos(vb: [number, number], svg: [number, number], visivel: [number, number], polos: [number, number]) {
  const escala = Math.min(svg[0] / vb[0], svg[1] / vb[1])
  const y = (px: number) => vb[1] / 2 + (px - svg[1] / 2) / escala
  const lado = svg[0] / escala / 2
  const janela: Caixa = [[vb[0] / 2 - lado, y(visivel[0])], [vb[0] / 2 + lado, y(visivel[1])]]
  const k = (janela[1][1] - janela[0][1]) / (polos[1] - polos[0])
  return { janela, k, x: (vb[0] / 2) * (1 - k), y: janela[0][1] - polos[0] * k }
}

// Posição vertical que não mostra nada além dos polos. Se o mapa não enche a tela, o polo Norte fica no topo.
export const prenderNosPolos = (y: number, k: number, [topo, base]: [number, number], polos: [number, number]) =>
  Math.min(topo - polos[0] * k, Math.max(y, base - polos[1] * k))

// Até onde o mapa anda para os lados: o que aparece ao abrir, mais o país do quiz que ficou fora (com um respiro).
export function alcanceLateral([a, b]: [number, number], [oeste, leste]: [number, number]): [number, number] {
  const folga = (b - a) * 0.04
  return [oeste < a ? oeste - folga : a, leste > b ? leste + folga : b]
}

// O meio da tela fica sempre sobre a caixa do quiz: arrastando, o país nunca some. Vale para um eixo; `meio` é o da tela, no desenho.
export const prenderNoQuiz = (t: number, k: number, meio: number, [min, max]: [number, number]) => Math.min(meio - min * k, Math.max(meio - max * k, t))

// Posição horizontal dentro de uma volta: o desenho repetido fica igual a cada volta.
export function ajustarVolta(x: number, periodo: number, k: number): number {
  const volta = periodo * k
  return volta > 0 ? ((((x % volta) + volta) % volta) - volta) : x
}

// Lupa: país menor que TAMANHO_PEQUENO (unidades do desenho) cresce até TAMANHO_AMPLIADO, no máximo LUPA_MAXIMA vezes.
export const TAMANHO_PEQUENO = 10
export const TAMANHO_AMPLIADO = 22
export const LUPA_MAXIMA = 14
export const TAMANHO_ILHOTA = 8
// Países que se encostam têm pontos iguais na fronteira (a fonte guarda a linha uma vez só).
// Cada ponto vira um número (grade de 0,00001 grau, 1 metro), guardado por país: comparar textos pesava na abertura do mundo.
// Em ordem e numa lista de números só: num Set, cada ponto era um objeto na memória.
const PONTOS = new WeakMap<object, Float64Array>()
const numeroDo = ([lon, lat]: Position) => Math.round((lon + 180) * 1e5) * 2e7 + Math.round((lat + 90) * 1e5)
export function pontosDe(a: Item): Float64Array {
  let pontos = PONTOS.get(a.geometry)
  if (!pontos) {
    pontos = Float64Array.from(poligonos(a).flat(2), numeroDo).sort()
    PONTOS.set(a.geometry, pontos)
  }
  return pontos
}
function contem(pontos: Float64Array, n: number): boolean {
  let [a, b] = [0, pontos.length]
  while (a < b) {
    const m = (a + b) >> 1
    if (pontos[m] < n) a = m + 1
    else b = m
  }
  return pontos[a] === n
}

// De longe, o traço da borda já tapa o vão: a fita some do contorno leve, porque pesava ao afastar a Rússia.

// O que dá para ver no quiz de um país, arrastando até o fim: quatro vezes o tamanho dele para cada lado (o desenho vai até duas telas).
// O resto do mundo era projetado e cortado a cada mapa, sem nunca aparecer.
export function aoAlcance(dono: Item, itens: Item[]): Item[] {
  const [[oeste, sul], [leste, norte]] = caixaEmGraus(dono)
  // Passa da linha de data (Rússia, Fiji): fica tudo.
  if (oeste > leste) return itens
  const cos = Math.cos(Math.min(80, Math.max(-sul, norte)) * RAD)
  const folga = 4 * Math.max((leste - oeste) * cos, norte - sul)
  return itens.filter((f) => {
    const [[o, s], [l, n]] = caixaEmGraus(f)
    if (n < sul - folga || s > norte + folga) return false
    return [-360, 0, 360].some((volta) => o + volta < leste + folga / cos && (o > l ? l + 360 : l) + volta > oeste - folga / cos)
  })
}

// As caixas se cruzam? Quem não passa aqui não tem ponto em comum, e procurar ponto por ponto em todos os vizinhos parava o Canadá por 0,3 s.
export function podemSeTocar(a: Item, b: Item): boolean {
  const [[ao, as], [al, an]] = caixaEmGraus(a)
  const [[bo, bs], [bl, bn]] = caixaEmGraus(b)
  const f = 0.001
  // o > l: cruza a linha de data.
  return as <= bn + f && bs <= an + f && (ao > al || bo > bl || (ao <= bl + f && bo <= al + f))
}

// Fita ao longo das fronteiras de terra do país, com 'largura' em graus: fica por baixo dos estados e dos vizinhos e tapa o vão entre os dois,
// que têm detalhe diferente. Segue só os trechos que a fonte dá aos dois países, e acaba no litoral.
export function fitaDaFronteira(donos: Item[], vizinhos: Item[], largura: number): Item[] {
  const trechos: Position[][][] = []
  for (const dono of donos) for (const anel of poligonos(dono).flat()) {
    const doAnel: Item = { ...dono, geometry: { type: 'Polygon', coordinates: [anel] } }
    const perto = vizinhos.filter((v) => v !== dono && podemSeTocar(doAnel, v)).map(pontosDe)
    if (!perto.length) continue
    const comum = anel.map((p) => { const n = numeroDo(p); return perto.some((v) => contem(v, n)) })
    for (let i = 0; i < anel.length; i++) {
      if (!comum[i]) continue
      const inicio = i
      while (comum[i + 1]) i++
      // Pontos a menos de meia fita um do outro não mudam o desenho e pesavam na Rússia.
      const linha = [anel[inicio]]
      for (let k = inicio + 1; k <= i; k++) {
        const [a, b] = [linha[linha.length - 1], anel[k]]
        const perto = Math.hypot((b[0] - a[0]) * Math.cos((b[1] * Math.PI) / 180), b[1] - a[1]) < largura / 2
        if (!perto) linha.push(b)
        else if (k === i && linha.length > 1) linha[linha.length - 1] = b
      }
      if (linha.length < 2) continue
      const [um, outro]: Position[][] = [[], []]
      linha.forEach(([x, y], k) => {
        const [a, b] = [linha[Math.max(0, k - 1)], linha[Math.min(linha.length - 1, k + 1)]]
        const cos = Math.cos((y * Math.PI) / 180)
        const [dx, dy] = [(b[0] - a[0]) * cos, b[1] - a[1]]
        const lado = largura / 2 / (Math.hypot(dx, dy) || 1)
        um.push([x - (dy * lado) / cos, y + dx * lado])
        outro.push([x + (dy * lado) / cos, y - dx * lado])
      })
      // Em trechos: um desenho do tamanho da Rússia era repintado inteiro a cada movimento.
      for (let k = 0; k < linha.length - 1; k += 12) trechos.push([[...um.slice(k, k + 13), ...outro.slice(k, k + 13).reverse(), um[k]]])
    }
  }
  return trechos.map((coordinates, k) => ({ type: 'Feature', id: `${donos[0].id}-fita-${k}`, properties: { name: '' }, geometry: { type: 'Polygon', coordinates }, vao: true }))
}

export function fazFronteira(a: Item, b: Item): boolean {
  const pontos = pontosDe(a)
  return poligonos(b).some((p) => p.some((anel) => anel.some((x) => contem(pontos, numeroDo(x)))))
}

// País de ilhas minúsculas (Kiribati, Maldivas): a ilha típica não chega a TAMANHO_ILHOTA e a maior passa pouco disso. Ganha traço grosso, senão some no mar.
export function ilhasMinusculas(partes: Caixa[], escala: number): boolean {
  const lados = partes.map(([[x0, y0], [x1, y1]]) => Math.max(x1 - x0, y1 - y0)).sort((a, b) => a - b)
  return lados.length > 0 && lados[lados.length >> 1] < TAMANHO_ILHOTA * escala && lados[lados.length - 1] < 2 * TAMANHO_ILHOTA * escala
}

// Zoom que põe a caixa (no desenho) inteira e no meio da faixa livre da tela (alto e baixo, em pixels), sem passar do zoom mínimo.
export function caberNaFaixa([[x0, y0], [x1, y1]]: Caixa, [vbW, vbH]: [number, number], [w, h]: [number, number], [topo, base]: [number, number], minimo: number) {
  const escala = Math.min(w / vbW, h / vbH)
  const k = Math.max(minimo, (Math.min(w / (x1 - x0), (base - topo) / (y1 - y0)) * 0.94) / escala)
  const meio = vbH / 2 + ((topo + base) / 2 - h / 2) / escala
  return { x: vbW / 2 - ((x0 + x1) / 2) * k, y: meio - ((y0 + y1) / 2) * k, k }
}
