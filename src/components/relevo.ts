// Mapa realista: reprojeta a imagem equiretangular do Natural Earth para a projeção do mapa.
import type { GeoProjection } from 'd3-geo'
import urlRelevo from '../assets/relevo.jpg?url'
import RelevoWorker from './relevo.worker?worker&inline'
import { GRAUS, lugarEm, prepararPedido, quadradosDe, type Lugar, type Quadro } from './relevoContas'

export interface Trecho {
  blob: Blob
  x: number
  y: number
  width: number
  height: number
  // Pontos da imagem por unidade do desenho.
  pontos: number
}
export type Relevo = Trecho & { href: string }

// Terreno nítido, em quadrados de 10 graus: na imagem do mundo, a Jamaica inteira tinha 25 pontos de largura, e o relevo dela era um borrão.
const PERTO = new Map(Object.entries(import.meta.glob<string>('../assets/relevo/*.webp', { eager: true, query: '?url&no-inline', import: 'default' })).map(([nome, url]) => {
  const [coluna, linha] = nome.match(/\d+/g)!.map(Number)
  return [linha * (360 / GRAUS) + coluna, url]
}))

type Resposta = { n: number; blob?: Blob; cores: Uint8ClampedArray }
let trabalhador: Promise<Worker> | undefined
const esperando = new Map<number, (r: Resposta | undefined) => void>()
let pedidos = 0

// O arquivo vai fechado, e o trabalhador o abre: aqui, abrir parava a tela por 90 ms. No exe não dá para ler o arquivo assim, e ele vai aberto.
const lerFoto = (url: string): Promise<Blob | ImageBitmap> =>
  fetch(url).then((r) => (r.ok ? r.blob() : Promise.reject(new Error('relevo')))).catch(async () => {
    const img = new Image()
    img.src = url
    await img.decode()
    return createImageBitmap(img)
  })

// As contas da imagem ficam fora da linha principal: nela, pintar e gravar o relevo parava o mapa por 80 ms num celular lento.
async function iniciar(): Promise<Worker> {
  const foto = await lerFoto(urlRelevo)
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
export async function pintarRelevo(projecao: GeoProjection, [[x0, y0], [x1, y1]]: [[number, number], [number, number]], quadros: Quadro[], lugares: Lugar[], nitidez = 4): Promise<{ trecho: Trecho; cores: Uint8ClampedArray }> {
  const w = await carregarFonte()
  const [width, height] = [x1 - x0, y1 - y0]
  const s = Math.min(nitidez, 1800 / Math.max(width, height))
  const pedido = await prepararPedido((i, j) => lugarEm(projecao, quadros, [x0 + (i + 0.5) / s, y0 + (j + 0.5) / s]), Math.ceil(width * s), Math.ceil(height * s), lugares)
  // O trabalhador busca os quadrados: buscar aqui engrossava uma parada de 40 para 58 ms. No exe só esta página lê os arquivos.
  const { quadrados, lado } = quadradosDe(pedido, (q) => PERTO.has(q))
  const perto = await Promise.all(quadrados.map(async (q) => {
    const url = new URL(PERTO.get(q)!, document.baseURI).href
    return [q, url.startsWith('file:') ? await lerFoto(url).catch(() => url) : url] as const
  }))
  const r = await new Promise<Resposta | undefined>((ok) => {
    const n = ++pedidos
    esperando.set(n, ok)
    w.postMessage({ ...pedido, n, perto, lado }, [pedido.cantos.buffer])
  })
  if (!r?.blob) throw new Error('relevo')
  return { trecho: { blob: r.blob, x: x0, y: y0, width: pedido.colunas / s, height: pedido.linhas / s, pontos: s }, cores: r.cores }
}

// O mesmo, com endereço para o svg. Quem usa libera o endereço.
export async function gerarRelevo(...pedido: Parameters<typeof pintarRelevo>): Promise<{ relevo: Relevo; cores: Uint8ClampedArray }> {
  const { trecho, cores } = await pintarRelevo(...pedido)
  const href = URL.createObjectURL(trecho.blob)
  const img = new Image()
  img.src = href
  await img.decode()
  return { relevo: { ...trecho, href }, cores }
}
