// Quadros longos ao abrir o mapa (4x mais lento) e o que rodou em cada bloco; nomes legíveis com o build sem minificar: SITE=capturas/robo/semmin3
// node ferramentas/abertura.mjs '[["mundo",["Modo treino","Mapas","Mundo","Clicar","Jogar"]]]'
import { c, ev, fim, URL_SITE, z } from './robo.mjs'
await c('Emulation.setDeviceMetricsOverride',{width:411,height:870,deviceScaleFactor:2.6,mobile:true})
for (const [n,cam] of JSON.parse(process.argv[2])) {
  await c('Emulation.setCPUThrottlingRate',{rate:1}); await c('Page.navigate',{url:URL_SITE}); await z(700)
  await ev(`for(const p of ${JSON.stringify(cam.slice(0,-1))}){for(let i=0;i<100&&!b(p);i++)await z(40);b(p).click();await z(250)}await z(1500)`)
  await c('Emulation.setCPUThrottlingRate',{rate:4}); await z(500)
 
  await c('Profiler.enable');await c('Profiler.setSamplingInterval',{interval:500});await c('Profiler.start');
  const q = await ev(`const Q=[];let a=performance.now();const t0=a;let V=1;const f=()=>{const n=performance.now();Q.push([Math.round(n-t0),Math.round(n-a)]);a=n;V&&requestAnimationFrame(f)};requestAnimationFrame(f);
   const L=[];const o=new PerformanceObserver(l=>{for(const e of l.getEntries())L.push(Math.round(e.startTime-t0)+'+'+Math.round(e.duration)+' '+(e.scripts??[]).map(s=>(s.invoker||'').slice(0,40)+' '+s.sourceFunctionName+':'+s.sourceCharPosition+' '+Math.round(s.duration)+' (leiaute '+Math.round(s.forcedStyleAndLayoutDuration)+')').join('; ')+' estilo '+Math.round(e.startTime+e.duration-e.styleAndLayoutStart))});o.observe({type:'long-animation-frame'});
   b(${JSON.stringify(cam.at(-1))}).click();await z(2500);V=0;return JSON.stringify({q:Q.filter(v=>v[1]>20).map(v=>v.join(':')),L})`)
  const P=(await c('Profiler.stop'));const p=(P.result??P).profile;const N=new Map(p.nodes.map(x=>[x.id,x]));const pai=new Map();for(const x of p.nodes)for(const f of x.children??[])pai.set(f,x.id)
  let t=p.startTime,fila=null;const F=[];p.samples.forEach((id,i)=>{t+=p.timeDeltas[i];const nome=N.get(id).callFrame.functionName;if(nome==='(idle)'||nome==='(program)'){if(fila&&nome==='(idle)'){F.push(fila);fila=null}if(nome==='(idle)')return}
   fila??={de:t,m:{},d:0};const dt=p.timeDeltas[i+1]??0;fila.d+=dt;const pil=[];for(let k=id;k&&pil.length<4;k=pai.get(k))pil.push(N.get(k).callFrame.functionName||'anon:'+N.get(k).callFrame.lineNumber);const s=pil.join('<');fila.m[s]=(fila.m[s]??0)+dt});
  for(const f of F.filter(f=>f.d>24000))console.log('  bloco aos',Math.round((f.de-p.startTime)/1000),'dura',Math.round(f.d/1000),Object.entries(f.m).sort((a,b)=>b[1]-a[1]).slice(0,7).map(([k,v])=>Math.round(v/1000)+' '+k).join(' | '))
  const r = JSON.parse(q); console.log('==',n,'instante:quadro',r.q.join(' ')); for (const l of r.L) console.log('   ',l.slice(0,420))
}
await fim()
