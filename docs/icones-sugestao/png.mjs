// Converte o ícone 5 (SVG) em PNG nos tamanhos do site, do Android e do Windows.
import { Resvg } from '@resvg/resvg-js'
import { readFileSync, writeFileSync } from 'node:fs'

const svg = readFileSync('docs/icones-sugestao/5-pino-continentes-p.svg')
const gerar = (caminho, tamanho) => {
  const png = new Resvg(svg, { fitTo: { mode: 'width', value: tamanho } }).render().asPng()
  writeFileSync(caminho, png)
  console.log(caminho, tamanho)
}
gerar('public/icon-192.png', 192)
gerar('public/icon-512.png', 512)
const densidades = { mdpi: 48, hdpi: 72, xhdpi: 96, xxhdpi: 144, xxxhdpi: 192 }
for (const [d, t] of Object.entries(densidades)) gerar(`android/app/src/main/res/mipmap-${d}/ic_launcher.png`, t)
