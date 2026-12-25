// Trabalho da placa de vídeo em cada gesto (soma e maior tarefa, em ms): tarefa longa = FPS baixo no celular. Como usar: docs/testes/robos.md
import { c, ev, fim, ouvir, URL_SITE, z } from './robo.mjs'
const T=(type,p)=>c('Input.dispatchTouchEvent',{type,touchPoints:p.map(([x,y],id)=>({x,y,id}))})
await c('Emulation.setDeviceMetricsOverride',{width:411,height:870,deviceScaleFactor:2.625,mobile:true});await c('Emulation.setTouchEmulationEnabled',{enabled:true,maxTouchPoints:5})
const css=process.env.CSS??''
const SO=process.env.SO?.split(",");for(const [nome,cam] of JSON.parse(process.argv[2])){try{
 await c('Page.navigate',{url:URL_SITE});await z(700)
 await ev(`for(const p of ${JSON.stringify(cam)}){for(let i=0;i<60&&!b(p);i++)await z(40);b(p).click();await z(220)}const s=document.createElement('style');s.textContent=${JSON.stringify(css)};document.head.append(s);await z(2500)`)
 const med=async f=>{const E=[];ouvir['Tracing.dataCollected']=q=>E.push(...q.value);await c('Tracing.start',{transferMode:'ReportEvents',traceConfig:{includedCategories:['devtools.timeline','disabled-by-default-devtools.timeline','gpu']}});await f();await z(500)
  const ok=new Promise(r=>ouvir['Tracing.tracingComplete']=r);await c('Tracing.end');await ok
  const s=n=>{const l=E.filter(e=>e.name===n&&e.dur).map(e=>e.dur/1000);return n+' '+l.length+'x '+Math.round(l.reduce((a,b)=>a+b,0))+' max '+Math.round(Math.max(0,...l))};return s('GPUTask').slice(8)}
 const pin=(a,b)=>async()=>{const [X,Y]=[205,430];await T('touchStart',[[X-a,Y]]);await T('touchStart',[[X-a,Y],[X+a,Y]]);for(let i=1;i<=14;i++){const q=a+(b-a)*i/14;await T('touchMove',[[X-q,Y],[X+q,Y]]);await z(14)}await T('touchEnd',[])}
 const arr=async()=>{await T('touchStart',[[205,420]]);for(let i=1;i<=30;i++){await T('touchMove',[[205+150*Math.sin(i/30*6.28),420+130*Math.sin(i/30*12.56)]]);await z(14)}await T('touchEnd',[])}
 // O gesto de quem mexe rápido: puxões curtos e pinça abrindo e fechando sem parar.
 const rap=async()=>{for(let k=0;k<4;k++){const d=k%2?-1:1;await T('touchStart',[[205-120*d,420-90*d]]);for(let i=1;i<=6;i++){await T('touchMove',[[205-120*d+40*d*i,420-90*d+30*d*i]]);await z(8)}await T('touchEnd',[]);await z(60)}}
 const vai=async()=>{for(let k=0;k<3;k++){await pin(20,90)();await z(30);await pin(90,20)();await z(30)}}
 const o=[];for(const [n,f] of [['pinça',pin(20,85)],['pinça2',pin(20,80)],['arrasta',arr],['afasta',pin(85,20)],['rapido',rap],['vaivem',vai]])if(!SO||SO.includes(n))o.push(n+' '+await med(f))
 console.log(nome.padEnd(10),o.join(' | '))
}catch(e){console.log(nome,String(e).slice(0,150))}}
await fim()
