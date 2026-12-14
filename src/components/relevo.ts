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

// Posição do pixel da fonte para uma longitude/latitude.
export function pixelDaFonte(lon: number, lat: number, largura: number, altura: number): number {
  const x = Math.floor((((lon + 540) % 360) / 360) * largura)
  const y = Math.min(altura - 1, Math.max(0, Math.floor(((90 - lat) / 180) * altura)))
  return y * largura + x
}

let fonte: Promise<ImageData> | undefined
function carregarFonte(): Promise<ImageData> {
  fonte ??= new Promise((ok, erro) => {
    const img = new Image()
    img.onload = () => {
      const c = document.createElement('canvas')
      c.width = img.width
      c.height = img.height
      const ctx = c.getContext('2d', { willReadFrequently: true })!
      ctx.drawImage(img, 0, 0)
      ok(ctx.getImageData(0, 0, c.width, c.height))
    }
    img.onerror = () => {
      fonte = undefined
      erro(new Error('relevo'))
    }
    img.src = urlRelevo
  })
  return fonte
}

// limites: retângulo do desenho, em unidades do SVG.
export async function gerarRelevo(projecao: GeoProjection, [[x0, y0], [x1, y1]]: [[number, number], [number, number]]): Promise<Relevo> {
  const src = await carregarFonte()
  const width = x1 - x0
  const height = y1 - y0
  // shortcut: resolução fixa, fica borrado no zoom alto; para nitidez, redesenhar o trecho visível.
  const s = Math.min(4, 1800 / Math.max(width, height))
  const tela = document.createElement('canvas')
  tela.width = Math.ceil(width * s)
  tela.height = Math.ceil(height * s)
  const ctx = tela.getContext('2d')!
  const saida = ctx.createImageData(tela.width, tela.height)
  const de = new Uint32Array(src.data.buffer)
  const para = new Uint32Array(saida.data.buffer)
  // Em pedaços de ~8 ms, para o toque e o zoom não travarem enquanto a imagem é feita.
  let inicio = performance.now()
  for (let j = 0; j < tela.height; j++) {
    if (performance.now() - inicio > 8) {
      await new Promise((ok) => setTimeout(ok))
      inicio = performance.now()
    }
    for (let i = 0; i < tela.width; i++) {
      const p = projecao.invert!([x0 + (i + 0.5) / s, y0 + (j + 0.5) / s])
      if (p && Number.isFinite(p[0]) && Number.isFinite(p[1])) para[j * tela.width + i] = de[pixelDaFonte(p[0], p[1], src.width, src.height)]
    }
  }
  ctx.putImageData(saida, 0, 0)
  return { href: tela.toDataURL('image/jpeg', 0.85), x: x0, y: y0, width: tela.width / s, height: tela.height / s }
}
