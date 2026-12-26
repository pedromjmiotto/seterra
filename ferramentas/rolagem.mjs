// Rolagem com o dedo logo ao abrir a tela (8x mais lento): quadros acima de 20 ms e o que rodou neles.
// SITE=capturas/robo/semmin node ferramentas/rolagem.mjs '[["mais",["Modo treino","Mais quizzes"]]]'
import { c, ev, fim, ouvir, URL_SITE, z } from './robo.mjs'
const CPU = +(process.env.CPU ?? 8)
await c('Emulation.setDeviceMetricsOverride', { width: 411, height: 731, deviceScaleFactor: 2.6, mobile: true })
for (const [n, cam] of JSON.parse(process.argv[2])) try {
  await c('Emulation.setCPUThrottlingRate', { rate: 1 }); await c('Page.navigate', { url: URL_SITE }); await z(700)
  await ev(`for(const p of ${JSON.stringify(cam)}){for(let i=0;i<100&&!b(p);i++)await z(40);b(p).click();await z(150)}`)
  await z(+(process.env.ESPERA ?? 250)); await c('Emulation.setCPUThrottlingRate', { rate: CPU }); await z(250)
  const E = []; ouvir['Tracing.dataCollected'] = (q) => E.push(...q.value)
  await c('Tracing.start', { transferMode: 'ReportEvents', traceConfig: { includedCategories: ['devtools.timeline', 'blink.user_timing', 'disabled-by-default-devtools.timeline'] } })
  await ev(`window.Q=[];window.V=1;performance.mark('zero-'+performance.now());let a=performance.now(),s=scrollY;const f=()=>{const n=performance.now();Q.push([n-a,scrollY!==s,n]);a=n;s=scrollY;V&&requestAnimationFrame(f)};requestAnimationFrame(f)`)
  const T = (type, y) => c('Input.dispatchTouchEvent', { type, touchPoints: y === undefined ? [] : [{ x: 205, y }] })
  for (let v = 0; v < 6; v++) {
    const d = v < 4 ? -1 : 1, y0 = d < 0 ? 650 : 120
    await T('touchStart', y0); for (let i = 1; i <= 26; i++) { T('touchMove', y0 + d * 20 * i); await z(16) } await T('touchEnd'); await z(120)
  }
  const q = await ev('V=0;return Q.slice(1)'), anda = q.filter((x) => x[1]), alt = await ev('return document.documentElement.scrollHeight')
  const ok = new Promise((r) => (ouvir['Tracing.tracingComplete'] = r)); await c('Tracing.end'); await ok
  console.log(n.padEnd(12), `altura ${alt} | rolando ${anda.length} quadros, maior ${Math.round(Math.max(0, ...anda.map((x) => x[0])))} ms, acima de 20 ms: ${anda.filter((x) => x[0] > 20).length}`)
  // Cada quadro perdido e as tarefas que caíram nele (os carimbos do rAF e do rastreio vêm do mesmo relógio).
  const zero = E.find((e) => e.name?.startsWith('zero-'))
  const base = zero ? zero.ts / 1000 - +zero.name.slice(5) : 0
  const eventos = E.filter((e) => e.ph === 'X' && e.dur > 3000 && !/RunTask|V8|FireAnimationFrame/.test(e.name))
  for (const [d, , fim_] of anda.filter((x) => x[0] > 20)) {
    const [de, ate] = [(base + fim_ - d) * 1000, (base + fim_) * 1000]
    console.log('    ', Math.round(d), 'ms:', eventos.filter((e) => e.ts + e.dur > de && e.ts < ate).map((e) => `${e.name} ${Math.round(e.dur / 1000)}${e.args?.data?.functionName ? ' ' + e.args.data.functionName + ':' + e.args.data.lineNumber : ''}`).join(', ') || 'nada')
  }
} catch (e) { console.log(n, String(e).slice(0, 100)) }
await fim()
