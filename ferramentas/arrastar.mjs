// Fotografa o quiz de estados depois de arrastar o mapa até o fim: node ferramentas/arrastar.mjs nome Europa Grécia -1 0 (sentido do dedo em x e y)
import { writeFileSync } from 'node:fs'
import { c, ev, fim, URL_SITE, z } from './robo.mjs'
const [nome, cont, pais, dx, dy] = process.argv.slice(2)
await c('Page.addScriptToEvaluateOnNewDocument', { source: `localStorage.setItem('seterra:config',${JSON.stringify(process.env.CFG ?? '{"modoComplexo":true}')})` })
await c('Emulation.setDeviceMetricsOverride', { width: 411, height: 731, deviceScaleFactor: 1, mobile: true })
await c('Page.navigate', { url: URL_SITE }); await z(700)
await ev(`for(const p of ${JSON.stringify(['Modo treino', 'Mapas', 'Estados', 'Domínio ' + cont, pais, 'Quiz'])}){for(let i=0;i<80&&!b(p);i++)await z(40);b(p).click();await z(200)};await z(1200)`)
const toque = (type, x, y) => c('Input.dispatchTouchEvent', { type, touchPoints: type === 'touchEnd' ? [] : [{ x, y }] })
for (let n = 0; n < 4; n++) {
  const [x, y] = [205 - dx * 130, 330 - dy * 150]
  await toque('touchStart', x, y)
  for (let i = 1; i <= 8; i++) { await toque('touchMove', x + (dx * 260 * i) / 8, y + (dy * 300 * i) / 8); await z(16) }
  await toque('touchEnd'); await z(250)
}
await z(900)
const s = await c('Page.captureScreenshot', { format: 'png' })
writeFileSync(`capturas/robo/${nome}.png`, Buffer.from((s.result ?? s).data, 'base64'))
await fim()
