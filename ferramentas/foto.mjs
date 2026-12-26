// Foto de um trecho da tela, para olhar linhas de perto. Como usar: docs/testes/robos.md
import { writeFileSync } from 'node:fs'
import { c, ev, fim, URL_SITE, z } from './robo.mjs'
const [L, A, D, pre, x, y, w, h, cam] = process.argv.slice(2)
await c('Page.addScriptToEvaluateOnNewDocument', { source: `localStorage.setItem('seterra:config',${JSON.stringify(process.env.CFG ?? '{}')})` })
await c('Emulation.setDeviceMetricsOverride', { width: +L, height: +A, deviceScaleFactor: +D, mobile: +L < 700 })
await c('Page.navigate', { url: URL_SITE }); await z(700)
await ev(`for(const p of ${cam}){let e;for(let i=0;i<150;i++){e=[...document.querySelectorAll('button')].find(b=>b.innerText.trim().startsWith(p));if(e)break;await new Promise(r=>setTimeout(r,40))}if(!e)throw Error('sem '+p);e.click();await new Promise(r=>setTimeout(r,150))}`)
await z(3000); const s = await c('Page.captureScreenshot', { format: 'png', clip: { x: +x, y: +y, width: +w, height: +h, scale: +(process.env.ESC ?? 1) } }); writeFileSync(`capturas/robo/${pre}.png`, Buffer.from((s.result ?? s).data, 'base64'))
await fim()
