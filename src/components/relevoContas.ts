// As contas do mapa realista, sem tela: valem na linha principal e no trabalhador.
import type { GeoProjection } from 'd3-geo'

type Imagem = Pick<ImageData, 'data' | 'width' | 'height'>
// `perto`: quadrados de GRAUS x GRAUS com o terreno mais nítido, por número (veja quadradoDe).
export type Fonte = Imagem & { perto?: Map<number, Imagem> }
export const GRAUS = 10
// Contados a partir de 180° oeste e 90° norte, como os arquivos de assets/relevo (coluna-linha).
export const quadradoDe = (lon: number, lat: number) => Math.min(180 / GRAUS - 1, Math.max(0, Math.floor((90 - lat) / GRAUS))) * (360 / GRAUS) + Math.floor(((lon + 540) % 360) / GRAUS)

// Cor da fonte numa longitude/latitude, escrita em `para[n]`: mistura os 4 pixels em volta, senão um país pequeno (Grécia) aparece em quadradinhos.
export function corDaFonte(lon: number, lat: number, fonte: Fonte, para: Uint8ClampedArray, n: number) {
  const quadrado = fonte.perto?.get(quadradoDe(lon, lat))
  const { data, width, height } = quadrado ?? fonte
  const x = quadrado ? Math.min(width - 1, Math.max(0, ((((lon + 540) % 360) % GRAUS) / GRAUS) * width - 0.5)) : (((lon + 540) % 360) / 360) * width - 0.5
  const y = Math.min(height - 1, Math.max(0, (quadrado ? ((90 - lat) % GRAUS) / GRAUS : (90 - lat) / 180) * height - 0.5))
  const xi = Math.floor(x)
  const yi = Math.floor(y)
  const fx = x - xi
  const fy = y - yi
  // A imagem dá a volta no meridiano de 180°.
  const oeste = (xi + width) % width
  const leste = quadrado ? Math.min(width - 1, xi + 1) : (xi + 1) % width
  const cima = yi * width
  const baixo = Math.min(height - 1, yi + 1) * width
  for (let c = 0; c < 3; c++) {
    const alto = data[(cima + oeste) * 4 + c] * (1 - fx) + data[(cima + leste) * 4 + c] * fx
    const fundo = data[(baixo + oeste) * 4 + c] * (1 - fx) + data[(baixo + leste) * 4 + c] * fx
    para[n + c] = alto * (1 - fy) + fundo * fy
  }
  para[n + 3] = 255
}

// Escreve em `pontos` a longitude e a latitude de cada ponto de um bloco de LADO x LADO, na ordem das linhas (NaN fora do mapa).
// Converte só os cantos e completa o meio, menos onde a longitude dá a volta ou o mapa acaba, em que vai ponto por ponto.
export const LADO = 8
export type Lugar = [number, number]
const blocoLiso = (a: Lugar, b: Lugar, c: Lugar, d: Lugar) => [0, 1].every((k) => Math.max(a[k], b[k], c[k], d[k]) - Math.min(a[k], b[k], c[k], d[k]) < 20)
export function coordenadasDoBloco(inverter: (i: number, j: number) => Lugar | null | undefined, i0: number, j0: number, pontos: Float64Array) {
  const [a, b, c, d] = [inverter(i0, j0), inverter(i0 + LADO, j0), inverter(i0, j0 + LADO), inverter(i0 + LADO, j0 + LADO)]
  const liso = a && b && c && d && blocoLiso(a, b, c, d)
  for (let n = 0; n < LADO * LADO; n++) {
    const u = (n % LADO) / LADO
    const v = Math.floor(n / LADO) / LADO
    if (liso) {
      pontos[2 * n] = (a[0] * (1 - u) + b[0] * u) * (1 - v) + (c[0] * (1 - u) + d[0] * u) * v
      pontos[2 * n + 1] = (a[1] * (1 - u) + b[1] * u) * (1 - v) + (c[1] * (1 - u) + d[1] * u) * v
    } else {
      const p = inverter(i0 + (n % LADO), j0 + Math.floor(n / LADO))
      pontos[2 * n] = p?.[0] ?? NaN
      pontos[2 * n + 1] = p?.[1] ?? NaN
    }
  }
}

export type Quadro = { projecao: GeoProjection; caixa: number[] }
// Longitude e latitude de um ponto do desenho: dentro de um quadro à parte (Havaí), vale a projeção dele.
// Chamada dezenas de milhares de vezes depois de cada gesto: sem criar listas no caminho, que viravam lixo para o navegador limpar.
export function lugarEm(projecao: GeoProjection, quadros: Quadro[], ponto: [number, number]) {
  const x = ponto[0]
  const y = ponto[1]
  for (let q = 0; q < quadros.length; q++) {
    const c = quadros[q].caixa
    if (x >= c[0] && x <= c[0] + c[2] && y >= c[1] && y <= c[1] + c[3]) return quadros[q].projecao.invert!(ponto)
  }
  return projecao.invert!(ponto)
}

// O que o trabalhador precisa: longitude e latitude dos cantos dos blocos e, nos blocos que não são lisos, de cada ponto. `lugares`: pontos de que se quer só a cor.
export interface Pedido {
  colunas: number
  linhas: number
  cantos: Float64Array
  soltos: Map<number, Float64Array>
  lugares: Lugar[]
}

export async function prepararPedido(inverter: (i: number, j: number) => Lugar | null | undefined, colunas: number, linhas: number, lugares: Lugar[] = []): Promise<Pedido> {
  const [bc, bl] = [Math.ceil(colunas / LADO), Math.ceil(linhas / LADO)]
  const cantos = new Float64Array(2 * (bc + 1) * (bl + 1))
  const soltos = new Map<number, Float64Array>()
  const linha = 2 * (bc + 1)
  // O mesmo que blocoLiso, com os quatro cantos lidos direto da lista: `n` é o de baixo, à direita.
  const perto = (n: number) => {
    const [a, b, c, d] = [cantos[n - linha - 2], cantos[n - linha], cantos[n - 2], cantos[n]]
    return Math.max(a, b, c, d) - Math.min(a, b, c, d) < 20
  }
  // Em pedaços de ~5 ms, para o toque e o zoom não travarem.
  let inicio = performance.now()
  for (let y = 0; y <= bl; y++) {
    for (let x = 0; x <= bc; x++) {
      if (x % 16 === 0 && performance.now() - inicio > 5) {
        await new Promise((ok) => setTimeout(ok))
        inicio = performance.now()
      }
      const n = 2 * (y * (bc + 1) + x)
      const p = inverter(x * LADO, y * LADO)
      cantos[n] = p?.[0] ?? NaN
      cantos[n + 1] = p?.[1] ?? NaN
      if (!x || !y || (perto(n) && perto(n + 1))) continue
      const pontos = new Float64Array(2 * LADO * LADO)
      coordenadasDoBloco(inverter, (x - 1) * LADO, (y - 1) * LADO, pontos)
      soltos.set((y - 1) * bc + x - 1, pontos)
    }
  }
  return { colunas, linhas, cantos, soltos, lugares }
}

// Os quadrados nítidos que o mapa pede, do meio da tela para fora: nenhum se a imagem do mundo já basta, e no máximo MAXIMO, que ocupam uns 17 MB.
const MAXIMO = 12
export function quadradosDe({ colunas, linhas, cantos }: Pedido, existe: (q: number) => boolean): { quadrados: number[]; lado: number } {
  const [bc, bl] = [Math.ceil(colunas / LADO), Math.ceil(linhas / LADO)]
  const longe = new Map<number, number>()
  const meio = 2 * ((bl >> 1) * (bc + 1) + (bc >> 1))
  // A imagem do mundo tem 11 pontos por grau.
  const porGrau = LADO / Math.abs(cantos[meio + 1] - cantos[meio + 1 + 2 * (bc + 1)])
  // Pela metade quando sobra: encolhido de uma vez ao pintar, o terreno virava chuvisco.
  const lado = porGrau < 35 ? 300 : 600
  if (!(porGrau > 14)) return { quadrados: [], lado }
  for (let y = 0; y <= bl; y++)
    for (let x = 0; x <= bc; x++) {
      const n = 2 * (y * (bc + 1) + x)
      if (!Number.isFinite(cantos[n]) || !Number.isFinite(cantos[n + 1])) continue
      const q = quadradoDe(cantos[n], cantos[n + 1])
      longe.set(q, Math.min(longe.get(q) ?? Infinity, Math.hypot(x - bc / 2, y - bl / 2)))
    }
  return { quadrados: [...longe].filter(([q]) => existe(q)).sort((a, b) => a[1] - b[1]).slice(0, MAXIMO).map(([q]) => q), lado }
}

// Pinta a imagem inteira em `para` e devolve as cores de `lugares`, quatro números cada.
export function colorir({ colunas, linhas, cantos, soltos, lugares }: Pedido, fonte: Fonte, para: Uint8ClampedArray) {
  const bc = Math.ceil(colunas / LADO)
  const doBloco = new Float64Array(2 * LADO * LADO)
  const canto = (i: number, j: number): Lugar => {
    const n = 2 * ((j / LADO) * (bc + 1) + i / LADO)
    return [cantos[n], cantos[n + 1]]
  }
  for (let j0 = 0; j0 < linhas; j0 += LADO) {
    for (let i0 = 0; i0 < colunas; i0 += LADO) {
      const solto = soltos.get((j0 / LADO) * bc + i0 / LADO)
      if (!solto) coordenadasDoBloco(canto, i0, j0, doBloco)
      const pontos = solto ?? doBloco
      for (let n = 0; n < LADO * LADO; n++) {
        const i = i0 + (n % LADO)
        const j = j0 + Math.floor(n / LADO)
        if (i < colunas && j < linhas && Number.isFinite(pontos[2 * n]) && Number.isFinite(pontos[2 * n + 1])) corDaFonte(pontos[2 * n], pontos[2 * n + 1], fonte, para, (j * colunas + i) * 4)
      }
    }
  }
  const cores = new Uint8ClampedArray(4 * lugares.length)
  lugares.forEach(([lon, lat], n) => corDaFonte(lon, lat, fonte, cores, 4 * n))
  return cores
}
