// Junta todas as fotos do album.mjs em folhas de 18: node ferramentas/paginas.mjs → capturas/robo/album/folha-N.png (PASTA=nome guarda em outra pasta)
import { readdirSync, readFileSync, writeFileSync } from 'node:fs'
import { Resvg } from '@resvg/resvg-js'
const d = 'capturas/robo/' + (process.env.PASTA ?? 'album'), W = 220, H = 391, N = 9
const fotos = readdirSync(d, { withFileTypes: true }).filter((p) => p.isDirectory()).flatMap((p) => readdirSync(`${d}/${p.name}`).map((f) => `${p.name}/${f}`))
for (let k = 0; k * 2 * N < fotos.length; k++) {
  const g = fotos.slice(k * 2 * N, (k + 1) * 2 * N)
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" width="${N * (W + 4)}" height="${2 * (H + 4)}">${g.map((f, i) => `<image x="${(i % N) * (W + 4)}" y="${Math.floor(i / N) * (H + 4)}" width="${W}" height="${H}" xlink:href="data:image/jpeg;base64,${readFileSync(`${d}/${f}`).toString('base64')}"/>`).join('')}</svg>`
  writeFileSync(`${d}/folha-${k + 1}.png`, new Resvg(svg).render().asPng())
  console.log(k + 1, g.map((f) => f.replace(/^.*\/\d+ |\.jpg/g, '')).join(', '))
}
