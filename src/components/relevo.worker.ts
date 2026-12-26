import { colorir, type Fonte, type Pedido } from './relevoContas'

let fonte: Fonte | undefined
const tela = (width: number, height: number) => new OffscreenCanvas(width, height).getContext('2d', { willReadFrequently: true })!

onmessage = async (e: MessageEvent<ImageBitmap | (Pedido & { n: number })>) => {
  const p = e.data
  if (p instanceof ImageBitmap) {
    const { width, height } = p
    const ctx = tela(width, height)
    ctx.drawImage(p, 0, 0)
    p.close()
    fonte = ctx.getImageData(0, 0, width, height)
    return
  }
  try {
    const ctx = tela(p.colunas, p.linhas)
    const saida = ctx.createImageData(p.colunas, p.linhas)
    const cores = colorir(p, fonte!, saida.data)
    ctx.putImageData(saida, 0, 0)
    postMessage({ n: p.n, blob: await ctx.canvas.convertToBlob({ type: 'image/jpeg', quality: 0.85 }), cores })
  } catch {
    postMessage({ n: p.n })
  }
}
