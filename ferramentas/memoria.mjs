// De quem são os objetos na memória: é o número deles que faz a pausa de limpeza do navegador. Use um build sem minificar.
// SITE=capturas/robo/semmin node ferramentas/memoria.mjs '["Modo treino","Mapas","Mundo","Clicar","Jogar"]'   (NIVEIS=3: abre cada dono)
import { c, ev, fim, ouvir, URL_SITE, z } from './robo.mjs'
await c('Emulation.setDeviceMetricsOverride', { width: 411, height: 870, deviceScaleFactor: 2.625, mobile: true })
await c('Page.navigate', { url: URL_SITE }); await z(700)
await ev(`for(const p of ${process.argv[2]}){for(let i=0;i<80&&!b(p);i++)await z(40);b(p).click();await z(220)}await z(5000)`)
await c('HeapProfiler.enable'); await c('HeapProfiler.collectGarbage')
const partes = []; ouvir['HeapProfiler.addHeapSnapshotChunk'] = (q) => partes.push(q.chunk)
await c('HeapProfiler.takeHeapSnapshot', { reportProgress: false }); await z(300)
const { snapshot: { meta }, nodes: N, edges: E, strings: S } = JSON.parse(partes.join(''))
const [n, m] = [meta.node_fields.length, meta.edge_fields.length], campo = (k) => meta.node_fields.indexOf(k), total = N.length / n
const tipo = (i) => meta.node_types[0][N[i * n + campo('type')]], nome = (i) => String(S[N[i * n + campo('name')]])
const ini = new Int32Array(total + 1); for (let i = 0; i < total; i++) ini[i + 1] = ini[i] + N[i * n + campo('edge_count')]
const pai = new Int32Array(total).fill(-1), rotulo = new Array(total), fila = [0]; pai[0] = 0
for (let h = 0; h < fila.length; h++) for (let k = ini[fila[h]]; k < ini[fila[h] + 1]; k++) {
  const t = meta.edge_types[0][E[k * m]], d = E[k * m + 2] / n
  if (t === 'weak' || pai[d] >= 0) continue
  pai[d] = fila[h]; rotulo[d] = t === 'element' || t === 'hidden' ? '#' : String(S[E[k * m + 1]]).slice(0, 40); fila.push(d)
}
const dono = new Array(total), nivel = new Int32Array(total), q = {}, NIVEIS = Number(process.env.NIVEIS ?? 0)
for (const i of fila) { const p = pai[i]; let d = dono[p]
  if (!d && nome(p).startsWith('system / Context') && !nome(i).startsWith('system / Context') && tipo(i) !== 'closure') d = rotulo[i]
  else if (d && nivel[p] < NIVEIS) { nivel[i] = nivel[p] + 1; d += '.' + rotulo[i] } else if (d) nivel[i] = NIVEIS
  dono[i] = d; const g = (q[d ?? `(${tipo(i)}) ${process.env.OUTROS ? nome(p).slice(0, 30) + '.' + rotulo[i] : ''}`] ??= [0, 0]); g[0]++; g[1] += N[i * n + campo('self_size')] }
console.log('objetos', total)
console.log(Object.entries(q).sort((a, b) => b[1][0] - a[1][0]).slice(0, 40).map(([k, v]) => `${v[0]} (${(v[1] / 1e6).toFixed(2)} MB) ${k}`).join('\n'))
await fim()
