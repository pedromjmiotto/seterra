import { colorir, type Fonte, type Pedido } from './relevoContas'

let fonte: Promise<Fonte> | undefined
const tela = (width: number, height: number) => new OffscreenCanvas(width, height).getContext('2d', { willReadFrequently: true })!

async function ler(foto: ImageBitmap | Blob, lado?: number): Promise<Fonte> {
  const mapa = await createImageBitmap(foto, lado ? { resizeWidth: lado, resizeHeight: lado, resizeQuality: 'medium' } : undefined)
  const { width, height } = mapa
  const ctx = tela(width, height)
  ctx.drawImage(mapa, 0, 0)
  mapa.close()
  return ctx.getImageData(0, 0, width, height)
}

onmessage = async (e: MessageEvent<ImageBitmap | Blob | (Pedido & { n: number; lado: number; perto: [number, ImageBitmap | Blob | string][] })>) => {
  const p = e.data
  if (p instanceof ImageBitmap || p instanceof Blob) {
    fonte = ler(p)
    // Foto ruim: quem pedir o relevo recebe a falha.
    fonte.catch(() => {})
    return
  }
  try {
    const ctx = tela(p.colunas, p.linhas)
    const saida = ctx.createImageData(p.colunas, p.linhas)
    const { data, width, height } = await fonte!
    // Um que falhe não leva o relevo junto: ali vale a imagem do mundo.
    const lidos = await Promise.all(p.perto.map(async ([q, foto]) => [q, await (typeof foto === 'string' ? fetch(foto).then((r) => r.blob()) : Promise.resolve(foto)).then((f) => ler(f, p.lado)).catch(() => undefined)] as const))
    const perto = new Map(lidos.filter((l): l is [number, Fonte] => !!l[1]))
    const cores = colorir(p, { data, width, height, perto }, saida.data)
    ctx.putImageData(saida, 0, 0)
    postMessage({ n: p.n, blob: await ctx.canvas.convertToBlob({ type: 'image/jpeg', quality: 0.85 }), cores })
  } catch {
    postMessage({ n: p.n })
  }
}
