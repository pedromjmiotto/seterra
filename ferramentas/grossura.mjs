// Mede a grossura da linha de fronteira em cada ponto dela, numa foto do mapa em 3x: a menor travessia da cor da linha em quatro direções.
// Mostra quanto da linha tem 1, 2, 3... pontos e onde ficam os trechos de 4 ou mais (ao menos 6 pontos juntos). A normal tem 1 a 3.
// Ilha minúscula e canto fechado também aparecem: confira os lugares na foto. Compare sempre com uma versão antiga.
// node ferramentas/grossura.mjs '[["europa",["Modo treino","Mapas","Europa","Europa ·","Clicar","Jogar"]]]'   (CFG com "realista" muda a cor procurada)
// node ferramentas/grossura.mjs Europa 1/2   (todos os mapas de estados do continente, só os que passam de 1% de linha grossa; com LIMITE=110)
import { writeFileSync } from 'node:fs'
import { Resvg } from '@resvg/resvg-js'
import { c, ev, fim, URL_SITE, z } from './robo.mjs'
const [L, A, D] = [411, 870, 3]
await c('Emulation.setDeviceMetricsOverride', { width: L, height: A, deviceScaleFactor: D, mobile: true })
const [pedido, parte = '1/1'] = process.argv.slice(2)
let mapas
if (pedido.startsWith('[')) mapas = JSON.parse(pedido)
else {
  const base = ['Modo treino', 'Mapas', 'Estados', 'Domínio ' + pedido]
  await c('Page.navigate', { url: URL_SITE })
  await z(600)
  const paises = await ev(`for(const p of ${JSON.stringify(base)}){for(let i=0;i<150&&!b(p);i++)await z(40);b(p).click();await z(200)}const l=()=>[...document.querySelectorAll('button')].map(x=>x.innerText).filter(t=>/\\s—\\s\\d+%/.test(t)).map(t=>t.split(/\\s—\\s/)[0].trim());let n=-1;for(let i=0;i<40&&n!==l().length;i++){n=l().length;await z(150)}return l()`)
  const [k, de] = parte.split('/').map(Number)
  mapas = paises.filter((_, i) => i % de === k - 1).map((p) => [p, [...base, p, 'Quiz d']])
}
for (const [n, cam, zoom = 0] of mapas) {
  try {
  await c('Page.navigate', { url: URL_SITE })
  await z(600)
  const linha = await ev(`for(const p of ${JSON.stringify(cam)}){const a=()=>[...document.querySelectorAll('button')].find(x=>x.innerText.includes('—')&&x.innerText.split(/\\s—\\s/)[0].trim()===p)??b(p);for(let i=0;i<150&&!a();i++)await z(40);a().click();await z(150)}await z(1500);for(let i=0;i<${zoom};i++){b('+')?.click();await z(500)}
  const so=document.createElement('style');so.textContent='body *{visibility:hidden!important}canvas,.geomap-svg,.geomap-svg *,.linha-terra,svg:has(>.linha-terra),svg:has(>.linha-terra) *{visibility:visible!important}';document.head.append(so);await z(100)
  const e=document.querySelector('.linha-terra')??document.querySelector('.realista .ilhota-borda')??document.querySelector('.geomap .ilhota-borda');const t=document.createElement('canvas').getContext('2d');t.fillStyle=getComputedStyle(e).stroke;t.fillRect(0,0,1,1);const m=(document.querySelector('.geomap')??document.querySelector('.linha-terra').closest('svg')).getBoundingClientRect();return [[...t.getImageData(0,0,1,1).data].slice(0,3),[m.left,m.top,m.right,m.bottom]]`)
  const [cor, [x0, y0, x1, y1]] = linha
  const r = await c('Page.captureScreenshot', { format: 'png' })
  const png = (r.result ?? r).data
  writeFileSync(`capturas/robo/g-${n}.png`, Buffer.from(png, 'base64'))
  const [W, H] = [L * D, A * D]
  const p = new Resvg(`<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" width="${W}" height="${H}"><image width="${W}" height="${H}" xlink:href="data:image/png;base64,${png}"/></svg>`).render().pixels
  const eLinha = (x, y) => [0, 1, 2].every((k) => Math.abs(p[(y * W + x) * 4 + k] - cor[k]) < 60) && (cor[0] > 200 || p[(y * W + x) * 4 + 2] > p[(y * W + x) * 4 + 1] - 15 || cor[2] < cor[1])
  const corre = (x, y, dx, dy) => { let q = 1; for (const s of [1, -1]) for (let i = 1; i < 9 && eLinha(x + s * i * dx, y + s * i * dy); i++) q++; return q }
  const conta = [0, 0, 0, 0, 0, 0, 0]
  const zonas = new Map()
  for (let y = Math.max(9, Math.ceil(y0 * D) + 9); y < Math.min(H, y1 * D) - 9; y++) for (let x = Math.max(9, Math.ceil(x0 * D) + 9); x < Math.min(W, x1 * D) - 9; x++) {
    if (!eLinha(x, y)) continue
    const g = Math.min(corre(x, y, 1, 0), corre(x, y, 0, 1), Math.round(corre(x, y, 1, 1) * 1.41), Math.round(corre(x, y, 1, -1) * 1.41), 6)
    conta[g]++
    if (g < 4) continue
    const zona = `${Math.round(x / D / 6) * 6},${Math.round(y / D / 6) * 6}`
    zonas.set(zona, (zonas.get(zona) ?? 0) + 1)
  }
  const total = conta.reduce((a, q) => a + q, 0)
  const lista = [...zonas].filter(([, q]) => q >= 6).sort((a, q) => q[1] - a[1])
  const grossa = (100 * (conta[4] + conta[5] + conta[6])) / total
  if (pedido.startsWith('[') || grossa > 1) console.log(n, 'linha', total, '| por grossura (%)', conta.slice(1).map((q, i) => `${i + 1}${i === 5 ? '+' : ''}:${((100 * q) / total).toFixed(1)}`).join(' '), '| trechos grossos', lista.length, lista.slice(0, 8).map(([l, q]) => `${l}(${q})`).join(' '))
  } catch (e) {
    console.log(n, 'ERRO', String(e).slice(0, 80))
  }
}
if (!pedido.startsWith('[')) console.log(pedido, parte, mapas.length, 'mapas medidos')
await fim()
