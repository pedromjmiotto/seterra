// Fluidez fora do mapa: abre cada tela e rola a página para baixo e para cima; mede a placa de vídeo, o processador e os quadros.
// node ferramentas/telas.mjs '[["inicio",[]],["mais",["Modo treino","Mais quizzes"]]]'
import { c, ev, fim, ouvir, URL_SITE, z } from './robo.mjs'
await c('Emulation.setDeviceMetricsOverride', { width: 411, height: 870, deviceScaleFactor: 2.625, mobile: true })
await c('Emulation.setTouchEmulationEnabled', { enabled: true })
for (const [nome, cam] of JSON.parse(process.argv[2])) try {
  await c('Emulation.setCPUThrottlingRate', { rate: 1 })
  await c('Page.navigate', { url: URL_SITE })
  await z(900)
  const rola = await ev(`for(const p of ${JSON.stringify(cam)}){for(let i=0;i<80&&!b(p);i++)await z(40);if(!b(p))throw Error('sem '+p);b(p).click();await z(300)}await z(1500);return document.documentElement.scrollHeight-innerHeight`)
  await c('Emulation.setCPUThrottlingRate', { rate: Number(process.env.CPU ?? 4) })
  const E = []
  ouvir['Tracing.dataCollected'] = (q) => E.push(...q.value)
  await c('Tracing.start', { transferMode: 'ReportEvents', traceConfig: { includedCategories: ['devtools.timeline', 'disabled-by-default-devtools.timeline', 'devtools.timeline.frame', 'disabled-by-default-devtools.timeline.frame', 'gpu'] } })
  await ev(`window.Q=[];window.V=1;window.Y=new Set();let a=performance.now();const f=()=>{const n=performance.now();Q.push(n-a);a=n;Y.add(Math.round(scrollY));if(V)requestAnimationFrame(f)};requestAnimationFrame(f)`)
  // Rolagem gerada pelo navegador: com toques enviados um a um, metade dos quadros pulava sem trabalho nenhum, em qualquer computador.
  for (const d of [-1, -1, 1, 1]) await c('Input.synthesizeScrollGesture', { x: 380, y: d < 0 ? 780 : 140, yDistance: d * 620, speed: 1600, gestureSourceType: process.env.FONTE ?? 'mouse' })
  const q = await ev(`V=0;return Q.slice(2)`)
  // Prova de que a página rolou mesmo: posições diferentes vistas.
  const posicoes = await ev(`return Y.size`)
  const ok = new Promise((r) => (ouvir['Tracing.tracingComplete'] = r))
  await c('Tracing.end')
  await ok
  const g = E.filter((e) => e.name === 'GPUTask' && e.dur).map((e) => e.dur / 1000)
  // O que chega à tela: a rolagem é desenhada fora da página, e o contador da página (requestAnimationFrame) não a vê.
  const f = E.filter((e) => e.name === 'DrawFrame').map((e) => e.ts / 1000).sort((a, b) => a - b)
  const vaos = f.slice(1).map((v, i) => v - f[i]).filter((v) => v < 200)
  const p = E.filter((e) => /^(FunctionCall|UpdateLayoutTree|Layout|Paint|PrePaint|TimerFire|FireAnimationFrame)$/.test(e.name) && e.dur > 6000)
  console.log(nome.padEnd(14), `rola ${rola}px em ${posicoes} posições | placa: soma ${Math.round(g.reduce((a, b) => a + b, 0))} maior ${Math.round(Math.max(0, ...g))} | na tela ${f.length}, acima de 20 ms ${vaos.filter((v) => v > 20).length} | na página ${q.length}, maior ${Math.round(Math.max(...q))}, acima de 20 ms ${q.filter((v) => v > 20).length} |`, p.sort((a, b) => b.dur - a.dur).slice(0, 4).map((e) => `${e.name} ${Math.round(e.dur / 1000)}`).join(', '))
} catch (e) { console.log(nome, String(e).slice(0, 120)) }
await fim()
