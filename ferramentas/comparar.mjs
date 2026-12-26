// Compara duas pastas de fotos do album.mjs e lista as que mudaram, com o número de pixels diferentes: node ferramentas/comparar.mjs capturas/robo/antes capturas/robo/depois
import { readdirSync, readFileSync, existsSync } from 'node:fs'
import { Resvg } from '@resvg/resvg-js'
const [A, B] = process.argv.slice(2)
const px = (f) => new Resvg(`<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" width="205" height="365"><image width="205" height="365" xlink:href="data:image/jpeg;base64,${readFileSync(f).toString('base64')}"/></svg>`).render().pixels
const R = []; let falta = []
for (const c of readdirSync(B, { withFileTypes: true }).filter((d) => d.isDirectory())) for (const f of readdirSync(`${B}/${c.name}`)) {
  if (!existsSync(`${A}/${c.name}/${f}`)) { falta.push(f); continue }
  const [a, b] = [px(`${A}/${c.name}/${f}`), px(`${B}/${c.name}/${f}`)]; let n = 0
  for (let y = 35; y < 318; y++) for (let x = 0; x < 180; x++) { const i = (y * 205 + x) * 4; if (Math.abs(a[i] - b[i]) + Math.abs(a[i + 2] - b[i + 2]) > 90) n++ }
  R.push([n, f])
}
console.log(R.length, 'sem par', falta.join(','), '\n' + R.sort((a, b) => b[0] - a[0]).slice(0, 60).map(([n, f]) => n + ' ' + f.slice(3, -4)).join(' | '))
