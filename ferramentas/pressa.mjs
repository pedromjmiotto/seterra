// Pressa: abre o app já com o celular lento e joga sem esperar nada. Mostra cada passo e as travadas. Com um botão só, mede apenas a abertura. Uso: node ferramentas/pressa.mjs '[["Modo treino","Mapas","Mundo inteiro","Clicar","Jogar"]]' [lentidão]
import { c, ev, fim, URL_SITE, z } from './robo.mjs'
const lento = Number(process.argv[3] ?? 6)
await c('Emulation.setDeviceMetricsOverride', { width: 360, height: 740, deviceScaleFactor: 3, mobile: true })
await c('Page.addScriptToEvaluateOnNewDocument', { source: `window.LT=[];new PerformanceObserver(l=>l.getEntries().forEach(e=>LT.push([Math.round(e.startTime),Math.round(e.duration)]))).observe({type:'longtask',buffered:true})` })
for (const caminho of JSON.parse(process.argv[2])) {
  await c('Emulation.setCPUThrottlingRate', { rate: 1 }); await c('Page.navigate', { url: 'about:blank' }); await z(200)
  await c('Emulation.setCPUThrottlingRate', { rate: lento }); await c('Page.navigate', { url: URL_SITE }); await z(50)
  console.log(caminho.at(-1) === 'Jogar' ? caminho[1] : caminho.at(-1), await ev(`const o=[];const q=async f=>{for(;!f()&&performance.now()<20000;)await new Promise(r=>requestAnimationFrame(r))};for(const p of ${JSON.stringify(caminho)}){const t=performance.now();await q(()=>window.b&&b(p));o.push(p.slice(0,14)+' esperou '+Math.round(performance.now()-t));b(p)?.click();await new Promise(r=>requestAnimationFrame(()=>setTimeout(r)))}
const t=performance.now();if(${caminho.length>1})await q(()=>document.querySelector('.geomap-svg g path'));o.push('mapa '+Math.round(performance.now()-t)+' (total '+Math.round(performance.now())+')');await z(1500);return o.join(' | ')+'\\n  travadas: '+LT.map(x=>x[1]+'@'+x[0]).join(' ')`))
}
await fim()
