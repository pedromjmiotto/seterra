import { c, ev, fim, URL_SITE, z } from './robo.mjs'
// Uso: LIMITE=60 node ferramentas/primeiro-toque.mjs '[["Modo treino","Mapas","Estados","Ásia"]]'
// Pior quadro de cada toque do caminho; entre os toques nada roda, senão o app não se adianta nas folgas. MEDE e ESPERA em ms (ESPERA=0 MEDE=350: dedo rápido), 4x mais lento, primeira vez na sessão. args: JSON de caminhos
await c('Emulation.setDeviceMetricsOverride',{width:360,height:740,deviceScaleFactor:3,mobile:true});await c('Emulation.setTouchEmulationEnabled',{enabled:true})
for(const cam of JSON.parse(process.argv[2])){await c('Emulation.setCPUThrottlingRate',{rate:1});await c('Page.navigate',{url:URL_SITE});await z(1500)
await ev(`const F=window.F=[];let u=performance.now();window.LIGA=()=>{window.on=1;u=performance.now();(function q(){const a=performance.now();F.push(a-u);u=a;window.on&&requestAnimationFrame(q)})()};window.B=p=>{const l=[...document.querySelectorAll('button')].filter(x=>x.offsetParent);return l.find(x=>x.textContent.trim()===p)||l.find(x=>x.textContent.trim().startsWith(p))||l.find(x=>x.textContent.includes(p))};return 1`)
await c('Emulation.setCPUThrottlingRate',{rate:4});await z(300);const R=[];let ok=1
for(const p of cam){const r=await ev(`for(let i=0;i<40&&!B(${JSON.stringify(p)});i++)await new Promise(r=>setTimeout(r,50));const x=B(${JSON.stringify(p)});if(!x)return 'SEM: '+[...document.querySelectorAll('button')].filter(x=>x.offsetParent).map(x=>x.textContent.trim().slice(0,22)).slice(0,25).join('|');F.length=0;LIGA();x.click();await new Promise(r=>setTimeout(r,${process.env.MEDE??700}));window.on=0;await new Promise(r=>setTimeout(r,${process.env.ESPERA??800}));const s=[...F].sort((a,b)=>b-a);return s.slice(0,2).map(Math.round).join('/')`);R.push(p.slice(0,18)+' '+r);if(r.startsWith('SEM')){break}}
console.log(R.join(' > '))}
await fim()
