// Tela inicial recém-aberta: pausas (ms sem quadro novo) e o que ocupou a página em cada tarefa longa. CPU=8
import { c, ev, fim, ouvir, URL_SITE, z } from './robo.mjs'
await c('Emulation.setDeviceMetricsOverride', { width: 360, height: 740, deviceScaleFactor: 2, mobile: true })
await c('Emulation.setCPUThrottlingRate', { rate: +(process.env.CPU ?? 8) })
await c('Page.addScriptToEvaluateOnNewDocument', { source: `window.__q=[];const l=(t)=>{__q.push(t);requestAnimationFrame(l)};requestAnimationFrame(l)` })
const N = +(process.env.VEZES ?? 3)
for (let v = 0; v < N; v++) {
  const fatos = []
  ouvir['Tracing.dataCollected'] = (p) => fatos.push(...p.value)
  const acabou = new Promise((r) => (ouvir['Tracing.tracingComplete'] = r))
  await c('Tracing.start', { transferMode: 'ReportEvents', traceConfig: { includedCategories: ['devtools.timeline', 'toplevel', 'v8', 'cc', 'gpu', 'viz', 'blink.user_timing'] } })
  await c('Page.navigate', { url: URL_SITE }); await z(9000)
  const [q, pintou] = await ev(`return [__q, performance.getEntriesByName('first-contentful-paint')[0]?.startTime]`)
  await c('Tracing.end'); await acabou
  const pausas = q.flatMap((t, i) => (i && t > pintou && t - q[i - 1] > 34 ? [[Math.round(q[i - 1]), Math.round(t - q[i - 1])]] : []))
  console.log(`vez ${v + 1}: primeira imagem ${Math.round(pintou)} ms; pausas [quando, quanto] ${JSON.stringify(pausas)}; soma ${pausas.reduce((s, p) => s + p[1], 0)}`)
  if (v < N - 1) continue
  const nav = fatos.filter((f) => f.name === 'navigationStart' && f.args?.data?.documentLoaderURL?.startsWith('http')).at(-1)
  const [pid, tid, zero] = [nav.pid, nav.tid, nav.ts]
  const meus = fatos.filter((f) => f.pid === pid && f.tid === tid && f.ph === 'X')
  // Em cada pausa, o que mais trabalhou em qualquer linha do navegador (desenho, placa de vídeo...).
  const nomes = new Map(fatos.filter((f) => f.name === 'thread_name').map((f) => [f.pid + ':' + f.tid, f.args.name]))
  for (const [ini, dur] of pausas) {
    const soma = new Map()
    for (const f of fatos) if (f.ph === 'X' && f.dur > 3e3 && !/RunTask|mojo/.test(f.name)) {
      const a = Math.max(f.ts, zero + ini * 1e3), b = Math.min(f.ts + f.dur, zero + (ini + dur) * 1e3)
      if (b > a) { const k = `${nomes.get(f.pid + ':' + f.tid)}/${f.name}`; soma.set(k, (soma.get(k) ?? 0) + (b - a) / 1e3) }
    }
    console.log(`pausa em ${ini} (${dur}):`, [...soma].sort((a, b) => b[1] - a[1]).slice(0, 9).map(([k, v]) => `${k} ${Math.round(v)}`).join('; '))
  }
  for (const t of meus.filter((f) => f.name.includes('RunTask') && f.dur > 25e3)) {
    const dentro = meus.filter((f) => f !== t && f.ts >= t.ts && f.ts < t.ts + t.dur && f.dur > 4e3).map((f) => `${f.name} ${Math.round(f.dur / 1e3)} ${(f.args?.data?.url ?? f.args?.fileName ?? '').split('/').pop()} ${f.args?.data?.functionName ?? ''}`.trim())
    console.log(Math.round((t.ts - zero) / 1e3), 'ms: durou', Math.round(t.dur / 1e3), '|', [...new Set(dentro)].slice(0, 9).join('; '))
  }
}
await fim()
