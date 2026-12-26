// Quadros longos ao terminar um quiz de mapa (o resultado e o mapa verde), 4x mais lento.
// node ferramentas/fimdejogo.mjs '[["ocidental",["Modo treino","Mapas","Estados","Domínio Europa","Alemanha","Quiz d"]]]'
import { c, ev, fim, URL_SITE, z } from './robo.mjs'
await c('Emulation.setDeviceMetricsOverride', { width: 411, height: 870, deviceScaleFactor: 2.6, mobile: true })
await c('Emulation.setEmulatedMedia', { features: [{ name: 'hover', value: 'none' }, { name: 'pointer', value: 'coarse' }] })
for (const [n, cam] of JSON.parse(process.argv[2])) {
  await c('Emulation.setCPUThrottlingRate', { rate: 1 })
  await c('Page.navigate', { url: URL_SITE })
  await z(600)
  await ev(`for(const p of ${JSON.stringify(cam)}){for(let i=0;i<100&&!b(p);i++)await z(40);b(p).click();await z(150)}await z(1500)`)
  // Os nomes vêm das propriedades do mapa que o React guarda no elemento. Responde tudo certo, menos a última.
  const total = await ev(`const svg=document.querySelector('.geomap-svg');let f=svg[Object.keys(svg).find(k=>k.startsWith('__reactFiber'))];while(!f.memoizedProps?.features)f=f.return;const id=new Map(f.memoizedProps.features.map(x=>[x.properties.name,x.id]));window.responder=()=>{const e=document.querySelector('.copia path.regiao[data-id="'+id.get(document.querySelector('.clicar-alvo').innerText.trim())+'"]');e?.dispatchEvent(new MouseEvent('click',{bubbles:true}));return !!e};const feito=()=>document.querySelector('.clicar-barra').innerText.match(/(\\d+)\\/(\\d+)/).slice(1).map(Number);const t=feito()[1];for(let k=0;k<t*3&&feito()[0]<t-1;k++){responder();await z(110)}return feito().join('/')`)
  await z(1500)
  await c('Emulation.setCPUThrottlingRate', { rate: 4 })
  await z(400)
  await c('Profiler.enable'); await c('Profiler.setSamplingInterval', { interval: 500 }); await c('Profiler.start')
  const q = await ev(`const Q=[];const t0=performance.now();let a=t0,V=1;const f=()=>{const n=performance.now();Q.push([Math.round(n-t0),Math.round(n-a)]);a=n;V&&requestAnimationFrame(f)};requestAnimationFrame(f);responder();await z(2500);V=0;return Q.filter(v=>v[1]>20).map(v=>v.join(':')).join(' ')+' | fim '+!!document.querySelector('.clicar-resumo')`)
  const r = await c('Profiler.stop'), p = (r.result ?? r).profile, N = new Map(p.nodes.map((x) => [x.id, x])), pai = new Map()
  for (const x of p.nodes) for (const f of x.children ?? []) pai.set(f, x.id)
  const m = {}
  p.samples.forEach((id, i) => { const pil = []; for (let k = id; k && pil.length < 4; k = pai.get(k)) pil.push(N.get(k).callFrame.functionName || 'anon:' + N.get(k).callFrame.lineNumber); const s = pil.join('<'); if (!/^\((idle|root)/.test(s)) m[s] = (m[s] ?? 0) + (p.timeDeltas[i + 1] ?? 0) })
  console.log('==', n, total, 'instante:quadro', q)
  for (const [k, v] of Object.entries(m).sort((x, y) => y[1] - x[1]).slice(0, 9)) console.log('   ', Math.round(v / 1000), k)
}
await fim()
