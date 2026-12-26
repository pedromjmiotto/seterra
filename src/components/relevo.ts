// Mapa realista: reprojeta a imagem equiretangular do Natural Earth para a projeção do mapa.
import type { GeoProjection } from 'd3-geo'
import urlRelevo from '../assets/relevo.jpg?url'

export interface Relevo {
  href: string
  x: number
  y: number
  width: number
  height: number
}

// Cor da fonte numa longitude/latitude, escrita em `para[n]`: mistura os 4 pixels em volta, senão um país pequeno (Grécia) aparece em quadradinhos.
export function corDaFonte(lon: number, lat: number, { data, width, height }: Pick<ImageData, 'data' | 'width' | 'height'>, para: Uint8ClampedArray, n: number) {
  const x = (((lon + 540) % 360) / 360) * width - 0.5
  const y = Math.min(height - 1, Math.max(0, ((90 - lat) / 180) * height - 0.5))
  const xi = Math.floor(x)
  const yi = Math.floor(y)
  const fx = x - xi
  const fy = y - yi
  // A imagem dá a volta no meridiano de 180°.
  const oeste = (xi + width) % width
  const leste = (xi + 1) % width
  const cima = yi * width
  const baixo = Math.min(height - 1, yi + 1) * width
  for (let c = 0; c < 3; c++) {
    const alto = data[(cima + oeste) * 4 + c] * (1 - fx) + data[(cima + leste) * 4 + c] * fx
    const fundo = data[(baixo + oeste) * 4 + c] * (1 - fx) + data[(baixo + leste) * 4 + c] * fx
    para[n + c] = alto * (1 - fy) + fundo * fy
  }
  para[n + 3] = 255
}

type Fonte = Pick<ImageData, 'data' | 'width' | 'height'>

let fonte: Promise<Fonte> | undefined
// Decodifica fora da linha principal e lê em faixas, com pausas: de uma vez, o toque parava quase meio segundo.
async function lerFonte(): Promise<Fonte> {
  const img = new Image()
  img.src = urlRelevo
  await img.decode()
  const mapa = await createImageBitmap(img)
  const { width, height } = mapa
  const faixa = 64
  const c = document.createElement('canvas')
  c.width = width
  c.height = faixa
  const ctx = c.getContext('2d', { willReadFrequently: true })!
  const data = new Uint8ClampedArray(width * height * 4)
  for (let y = 0; y < height; y += faixa) {
    ctx.drawImage(mapa, 0, -y)
    data.set(ctx.getImageData(0, 0, width, Math.min(faixa, height - y)).data, y * width * 4)
    await new Promise((ok) => setTimeout(ok))
  }
  mapa.close()
  return { data, width, height }
}

// Exportada para adiantar a leitura enquanto a pessoa escolhe o modo.
export function carregarFonte(): Promise<Fonte> {
  fonte ??= lerFonte().catch((e) => {
    fonte = undefined
    throw e
  })
  return fonte
}

// Escreve em `pontos` a longitude e a latitude de cada ponto de um bloco de LADO x LADO, na ordem das linhas (NaN fora do mapa).
// Converte só os cantos e completa o meio, menos onde a longitude dá a volta ou o mapa acaba, em que vai ponto por ponto.
export const LADO = 8
export function coordenadasDoBloco(inverter: (i: number, j: number) => [number, number] | null | undefined, i0: number, j0: number, pontos: Float64Array) {
  const [a, b, c, d] = [inverter(i0, j0), inverter(i0 + LADO, j0), inverter(i0, j0 + LADO), inverter(i0 + LADO, j0 + LADO)]
  const liso = a && b && c && d && [0, 1].every((k) => Math.max(a[k], b[k], c[k], d[k]) - Math.min(a[k], b[k], c[k], d[k]) < 20)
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

type Quadro = { projecao: GeoProjection; caixa: number[] }
// Longitude e latitude de um ponto do desenho: dentro de um quadro à parte (Havaí), vale a projeção dele.
export function lugarEm(projecao: GeoProjection, quadros: Quadro[], [x, y]: [number, number]) {
  const quadro = quadros.find(({ caixa: [qx, qy, l, a] }) => x >= qx && x <= qx + l && y >= qy && y <= qy + a)
  return (quadro?.projecao ?? projecao).invert!([x, y])
}

// limites: retângulo do desenho, em unidades do SVG.
export async function gerarRelevo(projecao: GeoProjection, [[x0, y0], [x1, y1]]: [[number, number], [number, number]], quadros: Quadro[] = []): Promise<Relevo> {
  const src = await carregarFonte()
  const width = x1 - x0
  const height = y1 - y0
  // shortcut: resolução fixa, fica borrado no zoom alto; para nitidez, redesenhar o trecho visível.
  const s = Math.min(4, 1800 / Math.max(width, height))
  const tela = document.createElement('canvas')
  tela.width = Math.ceil(width * s)
  tela.height = Math.ceil(height * s)
  const ctx = tela.getContext('2d')!
  const colunas = tela.width
  const linhas = tela.height
  const saida = ctx.createImageData(colunas, linhas)
  const para = saida.data
  const pontos = new Float64Array(2 * LADO * LADO)
  // Em pedaços de ~8 ms, para o toque e o zoom não travarem enquanto a imagem é feita.
  let inicio = performance.now()
  const inverter = (i: number, j: number) => lugarEm(projecao, quadros, [x0 + (i + 0.5) / s, y0 + (j + 0.5) / s])
  for (let j0 = 0; j0 < linhas; j0 += LADO) {
    for (let i0 = 0; i0 < colunas; i0 += LADO) {
      if (performance.now() - inicio > 8) {
        await new Promise((ok) => setTimeout(ok))
        inicio = performance.now()
      }
      coordenadasDoBloco(inverter, i0, j0, pontos)
      for (let n = 0; n < LADO * LADO; n++) {
        const i = i0 + (n % LADO)
        const j = j0 + Math.floor(n / LADO)
        if (i < colunas && j < linhas && Number.isFinite(pontos[2 * n]) && Number.isFinite(pontos[2 * n + 1])) corDaFonte(pontos[2 * n], pontos[2 * n + 1], src, para, (j * colunas + i) * 4)
      }
    }
  }
  ctx.putImageData(saida, 0, 0)
  // toBlob e decode trabalham fora da linha principal: com toDataURL, o mapa parava meio segundo quando o relevo entrava. Quem usa libera o endereço.
  const blob = await new Promise<Blob | null>((ok) => tela.toBlob(ok, 'image/jpeg', 0.85))
  if (!blob) throw new Error('relevo')
  const href = URL.createObjectURL(blob)
  const img = new Image()
  img.src = href
  await img.decode()
  return { href, x: x0, y: y0, width: tela.width / s, height: tela.height / s }
}
