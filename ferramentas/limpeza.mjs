// Quanto dura a limpeza de memória com o quiz aberto, forçada 15 vezes (a mediana). Um robô por vez.
// CPU=8 node ferramentas/limpeza.mjs '[["mundo",["Modo treino","Mapas","Mundo","Clicar","Jogar"]]]'
process.env.FLAGS = '--js-flags=--expose-gc'
const { c, ev, fim, URL_SITE, z } = await import('./robo.mjs')
await c('Emulation.setDeviceMetricsOverride', { width: 411, height: 870, deviceScaleFactor: 2.625, mobile: true })
if (process.env.SEM) { await c('Network.enable'); await c('Network.setBlockedURLs', { urls: process.env.SEM.split(',') }) }
for (const [nome, cam] of JSON.parse(process.argv[2])) {
  await c('Emulation.setCPUThrottlingRate', { rate: 1 }); await c('Page.navigate', { url: URL_SITE }); await z(700)
  await ev(`for(const p of ${JSON.stringify(cam)}){for(let i=0;i<80&&!b(p);i++)await z(40);b(p).click();await z(220)}await z(5000)`)
  await c('Emulation.setCPUThrottlingRate', { rate: Number(process.env.CPU ?? 8) })
  const t = await ev(`const t=[];for(let i=0;i<15;i++){await z(150);const a=performance.now();gc();t.push(Math.round(performance.now()-a))}return t`)
  console.log(nome.padEnd(12), 'mediana', [...t].sort((a, b) => a - b)[7], 'ms |', t.join(' '), '| fontes', await ev(`return [...document.styleSheets].reduce((n,s)=>{try{return n+[...s.cssRules].filter(r=>r.type===5).length}catch{return n}},0)`))
}
await fim()
