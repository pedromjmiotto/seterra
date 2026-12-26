// Quem pede memória da abertura do app até o quiz parado: esse lixo faz a faxina do navegador, uns 8 s depois. Build sem minificar.
// SITE=capturas/robo/semmin node ferramentas/lixo.mjs '["Começar","Mundo","Clicar","Jogar"]'   (FUNDO=1: a pilha de cada um)
import { c, ev, fim, URL_SITE, z } from './robo.mjs'
await c('Emulation.setDeviceMetricsOverride', { width: 411, height: 870, deviceScaleFactor: 2.625, mobile: true })
await c('HeapProfiler.enable')
await c('HeapProfiler.startSampling', { samplingInterval: 8192, includeObjectsCollectedByMajorGC: true, includeObjectsCollectedByMinorGC: true })
await c('Page.navigate', { url: URL_SITE }); await z(700)
await ev(`for(const p of ${process.argv[2]}){for(let i=0;i<80&&!b(p);i++)await z(40);b(p).click();await z(220)}await z(4000)`)
const r = await c('HeapProfiler.stopSampling'), { head } = (r.result ?? r).profile
const eu = {}, com = {}; let total = 0
const anda = (n, pilha) => {
  const f = n.callFrame, k = `${f.functionName || '(sem nome)'}:${f.lineNumber}`, p = [...pilha, k]
  let s = n.selfSize; if (s) { const q = process.env.FUNDO ? p.slice(-5).reverse().join(' < ') : k; eu[q] = (eu[q] ?? 0) + s; total += s }
  for (const x of n.children) s += anda(x, p)
  if (!pilha.includes(k)) com[k] = (com[k] ?? 0) + s
  return s
}
anda(head, [])
const lista = (q, n) => Object.entries(q).sort((a, b) => b[1] - a[1]).slice(0, n).map(([k, v]) => `  ${(v / 1e6).toFixed(1)} MB ${k}`).join('\n')
console.log(`total ${(total / 1e6).toFixed(1)} MB\nna própria função\n${lista(eu, 26)}\ncom o que ela chama\n${lista(com, 40)}`)
await fim()
