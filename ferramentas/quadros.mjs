// Fluidez de verdade: aproxima do inicial até bem perto e volta, com puxões rápidos no meio, e mede a placa de vídeo e os quadros. Meta: nenhuma tarefa acima de 16 ms, com folga.
// node ferramentas/quadros.mjs '[["norte",["Começar","Américas","…","Clicar","Jogar"]]]'
// Com o mapa parado (no limite do zoom), o navegador espaça os quadros sozinho em 33 ms: esses saem à parte e não são travada.
// Perdido: acima de 25 ms (dois tempos de tela são 33; de 20 a 22 é oscilação da medida).
// ESPERA=300 começa a mexer logo depois de abrir, como quem joga com pressa (padrão 3000 ms).
import { c, ev, fim, ouvir, URL_SITE, z } from './robo.mjs'
const T = (type, p) => c('Input.dispatchTouchEvent', { type, touchPoints: p.map(([x, y], id) => ({ x, y, id })) })
await c('Emulation.setDeviceMetricsOverride', { width: 411, height: 870, deviceScaleFactor: 2.625, mobile: true })
await c('Emulation.setCPUThrottlingRate', { rate: 1 })
// Um toque por quadro, sem esperar resposta, como um dedo de verdade: esperando, o mapa só andava em 1 de cada 4 quadros (rodada 460).
const seguido = async (n, onde) => { const t0 = performance.now(); for (let i = 1; i <= n; i++) { T('touchMove', onde(i / n)); const falta = t0 + i * 16.7 - performance.now(); if (falta > 1) await z(falta) } }
const pinca = async (a, b) => { const [X, Y] = [205, 330]; await T('touchStart', [[X - a, Y]]); await T('touchStart', [[X - a, Y], [X + a, Y]]); await seguido(36, (p) => { const q = a * (b / a) ** p; return [[X - q, Y], [X + q, Y]] }); await T('touchEnd', []); await z(40) }
const puxa = async (d) => { await T('touchStart', [[205 - 120 * d, 420 - 90 * d]]); await seguido(24, (p) => [[205 - 120 * d + 240 * d * p, 420 - 90 * d + 176 * d * p]]); await T('touchEnd', []); await z(40) }
for (const [nome, cam] of JSON.parse(process.argv[2])) try {
  await c('Page.navigate', { url: URL_SITE })
  await z(700)
  await ev(`for(const p of ${JSON.stringify(cam)}){for(let i=0;i<80&&!b(p);i++)await z(40);if(!b(p))throw Error('sem '+p);b(p).click();await z(220)}await z(${process.env.ESPERA ?? 3000})`)
  await c('Emulation.setCPUThrottlingRate', { rate: Number(process.env.CPU ?? 4) })
  const E = []
  ouvir['Tracing.dataCollected'] = (q) => E.push(...q.value)
  await c('Tracing.start', { transferMode: 'ReportEvents', traceConfig: { includedCategories: ['devtools.timeline', 'disabled-by-default-devtools.timeline', 'gpu'] } })
  await ev(`window.Q=[];window.M=[];window.V=1;let u='';let a=performance.now();const f=()=>{const n=performance.now();Q.push(n-a);const t=document.querySelector('.geomap-svg').style.transform+document.querySelector('.mapa-vista')?.getAttribute('transform');M.push(t!==u);u=t;a=n;if(V)requestAnimationFrame(f)};requestAnimationFrame(f)`)
  for (let v = 0; v < Number(process.env.VOLTAS ?? 1); v++) {
    for (let i = 0; i < 4; i++) { await pinca(20, 100); await puxa(1); await puxa(-1) }
    for (let i = 0; i < 4; i++) { await pinca(100, 20); await puxa(1) }
  }
  await z(400)
  const q = await ev(`V=0;return Q.slice(2)`)
  const andou = await ev('return M.slice(2)')
  const ok = new Promise((r) => (ouvir['Tracing.tracingComplete'] = r))
  await c('Tracing.end')
  await ok
  // PERDIDOS=1: o que acontecia em cada quadro perdido, em qualquer processo do navegador.
  if (process.env.PERDIDOS) {
    const raf = E.filter((e) => e.name === 'FireAnimationFrame').map((e) => e.ts).sort((a, b) => a - b)
    const pagina = E.find((e) => e.name === 'FireAnimationFrame')
    raf.forEach((b, i) => {
      const a = raf[i - 1]
      if (!i || b - a < 25000) return
      const dentro = E.filter((e) => e.dur > 1500 && (e.pid === pagina.pid || !process.env.SOPAGINA) && e.ts < b && e.ts + e.dur > a && !/RunTask|Scheduler/.test(e.name)).sort((x, y) => y.dur - x.dur).slice(0, 6)
      console.log('   ', `${Math.round((b - a) / 1000)} ms aos ${((a - raf[0]) / 1e6).toFixed(1)} s:`, dentro.map((e) => `${e.name}${e.args?.data?.type ? ' ' + e.args.data.type : ''}${e.args?.elementCount ? ' ' + e.args.elementCount : ''}${e.tid === pagina.tid ? '' : e.pid === pagina.pid ? ' (fora)' : ' (outro processo)'} ${Math.round(e.dur / 1000)}`).join(', ') || 'nada')
    })
  }
  const g = E.filter((e) => e.name === 'GPUTask' && e.dur).map((e) => e.dur / 1000)
  const longos = (l, n) => l.filter((d) => d > n).length
  console.log(nome.padEnd(12), `placa: soma ${Math.round(g.reduce((a, b) => a + b, 0))} maior ${Math.round(Math.max(...g))} acima de 8 ms ${longos(g, 8)} | quadros ${q.length}, com o mapa andando ${andou.filter(Boolean).length}, maior ${Math.round(Math.max(...q.filter((_, i) => andou[i])))} ms, perdidos ${longos(q.filter((_, i) => andou[i]), 25)} | parado ${longos(q.filter((_, i) => !andou[i]), 25)}`)
  // DETALHE=5: tudo o que passou de 5 ms, por nome.
  if (process.env.DETALHE) {
    const conta = {}
    for (const e of E.filter((e) => e.dur > Number(process.env.DETALHE) * 1000 && !/GPU|Swap|Scheduler/.test(e.name))) {
      const k = `${e.name} ${e.args?.data?.functionName ?? e.args?.data?.type ?? ''} ${e.args?.data?.url?.split('/').pop() ?? ''}:${e.args?.data?.lineNumber ?? ''}:${e.args?.data?.columnNumber ?? ''} ${e.args?.elementCount ? e.args.elementCount + ' elementos' : ''}`
      ;(conta[k] ??= []).push(Math.round(e.dur / 1000))
    }
    for (const [k, l] of Object.entries(conta).sort((a, b) => Math.max(...b[1]) - Math.max(...a[1])).slice(0, 14)) console.log('   ', k, l.sort((a, b) => b - a).slice(0, 8).join(' '))
  }
  await c('Emulation.setCPUThrottlingRate', { rate: 1 })
} catch (e) { console.log(nome, String(e).slice(0, 150)) }
await fim()
