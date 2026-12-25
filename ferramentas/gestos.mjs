// Arrasta e aproxima com dois dedos, 6 vezes mais lento: quadros (mediana/maior, e o maior depois de soltar) e pintura. Como usar: docs/testes/robos.md
import { c, ev, fim, ouvir, URL_SITE, z } from './robo.mjs'
import { writeFileSync } from 'node:fs'
const T=(type,p)=>c('Input.dispatchTouchEvent',{type,touchPoints:p.map(([x,y],id)=>({x,y,id}))})
await c('Emulation.setDeviceMetricsOverride',{width:360,height:740,deviceScaleFactor:3,mobile:true});await c('Emulation.setTouchEmulationEnabled',{enabled:true,maxTouchPoints:5})
const liga=()=>ev(`window.__q=[];window.__on=1;let u=performance.now();(function f(){const a=performance.now();__q.push([a,a-u]);u=a;if(__on)requestAnimationFrame(f)})()`)
const le=async()=>JSON.parse(await ev(`__on=0;const s=window.__sol||1e15;const d=__q.slice(1).filter(q=>q[0]<=s).map(q=>q[1]),p=__q.slice(1).filter(q=>q[0]>s).map(q=>q[1]);window.__sol=0;const m=a=>a.length?Math.round(Math.max(...a)):0,med=a=>a.length?Math.round([...a].sort((x,y)=>x-y)[a.length>>1]):0;return JSON.stringify(med(d)+'/'+m(d)+' dep '+m(p))`))
for(const [nome,cam] of JSON.parse(process.argv[2])){try{
 await c('Emulation.setCPUThrottlingRate',{rate:1});await c('Page.navigate',{url:URL_SITE});await z(900)
 await ev(`for(const p of ${JSON.stringify(cam)}){for(let i=0;i<60&&!b(p);i++)await z(50);if(!b(p))throw Error('sem '+p);b(p).click();await z(250)}document.addEventListener('touchend',()=>{if(!window.__sol)window.__sol=performance.now()},true);for(let i=0;i<100&&!document.querySelector('image.relevo');i++)await z(50);await z(900)`)
 if(process.env.CSS)await ev(`const s=document.createElement('style');s.textContent=${JSON.stringify(process.env.CSS)};document.head.append(s)`)
 const tem=await ev("return !!document.querySelector('image.relevo')")
 await c('Emulation.setCPUThrottlingRate',{rate:6});await z(300);const o=[]
 const g=async(n,f)=>{const E=[];ouvir['Tracing.dataCollected']=q=>E.push(...q.value);await c('Tracing.start',{transferMode:'ReportEvents',traceConfig:{includedCategories:['devtools.timeline','disabled-by-default-devtools.timeline','cc']}});await liga();await z(60);await f();await z(900);const q=await le();const ok=new Promise(r=>ouvir['Tracing.tracingComplete']=r);await c('Tracing.end');await ok;
 const R=E.filter(e=>e.name==='RasterTask'&&e.dur).map(e=>e.dur/1000);o.push('\n   '+n+' quadro '+q+' | pintura '+R.length+'x total '+Math.round(R.reduce((a,b)=>a+b,0))+' max '+Math.round(Math.max(0,...R))+' ms')}
 const pin=(a,b)=>async()=>{const y=300;await T('touchStart',[[180-a,y]]);await T('touchStart',[[180-a,y],[180+a,y]]);for(let i=1;i<=14;i++){const q=a+(b-a)*i/14;await T('touchMove',[[180-q,y],[180+q,y]]);await z(16)}await T('touchEnd',[])}
 const arr=(dx,dy)=>async()=>{await T('touchStart',[[180,300]]);for(let i=1;i<=14;i++){await T('touchMove',[[180+dx*i/14,300+dy*i/14]]);await z(16)}await T('touchEnd',[])}
 await g('pinça 3x',pin(30,90));await g('arrasta',arr(-130,60));await g('pinça 9x',pin(30,90));await g('arrasta',arr(130,-90));await g('afasta',pin(120,20));await g('seguidos',async()=>{for(let i=0;i<4;i++){await pin(40,75)();await z(60);await arr(i%2?90:-90,40)();await z(60)}})
 console.log(nome,'relevo',tem,o.join(' '));writeFileSync('capturas/robo/g-'+nome+(process.env.PRE??'')+'.png',Buffer.from((await c('Page.captureScreenshot',{format:'png'})).result.data,'base64'))
}catch(e){console.log(nome,String(e).slice(0,150))}}
await fim()
