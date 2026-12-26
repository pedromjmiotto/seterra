// Mapa realista: reprojeta a imagem equiretangular do Natural Earth para a projeção do mapa.
import type { GeoProjection } from 'd3-geo'
import urlRelevo from '../assets/relevo.jpg?url'
import RelevoWorker from './relevo.worker?worker&inline'
import { lugarEm, prepararPedido, type Lugar, type Quadro } from './relevoContas'

export interface Relevo {
  href: string
  blob: Blob
  x: number
  y: number
  width: number
  height: number
}

type Resposta = { n: number; blob?: Blob; cores: Uint8ClampedArray }
let trabalhador: Promise<Worker> | undefined
const esperando = new Map<number, (r: Resposta | undefined) => void>()
let pedidos = 0

// As contas da imagem ficam fora da linha principal: nela, pintar e gravar o relevo parava o mapa por 80 ms num celular lento.
async function iniciar(): Promise<Worker> {
  // O arquivo vai fechado, e o trabalhador o abre: aqui, abrir parava a tela por 90 ms. No exe não dá para ler o arquivo assim, e ele vai aberto.
  const foto = await fetch(urlRelevo).then((r) => (r.ok ? r.blob() : Promise.reject(new Error('relevo')))).catch(async () => {
    const img = new Image()
    img.src = urlRelevo
    await img.decode()
    return createImageBitmap(img)
  })
  const w = new RelevoWorker()
  w.onmessage = (e: MessageEvent<Resposta>) => {
    esperando.get(e.data.n)?.(e.data)
    esperando.delete(e.data.n)
  }
  w.onerror = () => {
    trabalhador = undefined
    w.terminate()
    for (const f of esperando.values()) f(undefined)
    esperando.clear()
  }
  w.postMessage(foto, foto instanceof Blob ? [] : [foto])
  return w
}

// Exportada para adiantar a leitura enquanto a pessoa escolhe o modo.
export function carregarFonte(): Promise<Worker> {
  trabalhador ??= iniciar().catch((e) => {
    trabalhador = undefined
    throw e
  })
  return trabalhador
}

// limites: retângulo do desenho, em unidades do SVG. `cores`: a do terreno em cada um dos `lugares`.
export async function gerarRelevo(projecao: GeoProjection, [[x0, y0], [x1, y1]]: [[number, number], [number, number]], quadros: Quadro[], lugares: Lugar[], nitidez = 4): Promise<{ relevo: Relevo; cores: Uint8ClampedArray }> {
  const w = await carregarFonte()
  const [width, height] = [x1 - x0, y1 - y0]
  // shortcut: resolução fixa, fica borrado no zoom alto; para nitidez, redesenhar o trecho visível.
  const s = Math.min(nitidez, 1800 / Math.max(width, height))
  const pedido = await prepararPedido((i, j) => lugarEm(projecao, quadros, [x0 + (i + 0.5) / s, y0 + (j + 0.5) / s]), Math.ceil(width * s), Math.ceil(height * s), lugares)
  const r = await new Promise<Resposta | undefined>((ok) => {
    const n = ++pedidos
    esperando.set(n, ok)
    w.postMessage({ ...pedido, n }, [pedido.cantos.buffer])
  })
  if (!r?.blob) throw new Error('relevo')
  // Quem usa libera o endereço.
  const href = URL.createObjectURL(r.blob)
  const img = new Image()
  img.src = href
  await img.decode()
  return { relevo: { href, blob: r.blob, x: x0, y: y0, width: pedido.colunas / s, height: pedido.linhas / s }, cores: r.cores }
}
