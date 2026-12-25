// Mede cada toque com o celular 6 vezes mais lento: ms até responder / maior travada em seguida. Como usar: docs/testes/robos.md
import { c, ev, fim, URL_SITE, z } from './robo.mjs'
// cada toque: tempo até pintar e o maior quadro nos 1,2 s seguintes, 6x mais lento
await c('Emulation.setDeviceMetricsOverride',{width:360,height:740,deviceScaleFactor:3,mobile:true})
for(const cam of JSON.parse(process.argv[2])){try{
await c('Emulation.setCPUThrottlingRate',{rate:1});await c('Page.navigate',{url:URL_SITE});await z(1500);await c('Emulation.setCPUThrottlingRate',{rate:6});await z(700)
const out=[]
for(const p of cam){const r=await ev("const b=p=>[...document.querySelectorAll('button,summary,[role=button]')].find(x=>x.offsetParent&&(x.textContent.replace(/^[^\\p{L}]+/u,'').startsWith(p)||x.getAttribute('aria-label')?.startsWith(p)));const p="+JSON.stringify(p)+";for(let i=0;i<50&&!b(p);i++)await new Promise(r=>setTimeout(r,60));const e=b(p);if(!e)return 'sem '+p+' ['+[...document.querySelectorAll('button')].filter(x=>x.offsetParent).slice(0,9).map(x=>x.textContent.trim().slice(0,16)).join('|')+']';e.scrollIntoView({block:'center'});await new Promise(r=>setTimeout(r,250));let u=performance.now(),mx=0,on=1;const t0=u;e.click();const pr=await new Promise(r=>requestAnimationFrame(()=>{const m=new MessageChannel();m.port1.onmessage=()=>r(performance.now()-t0);m.port2.postMessage(0)}));u=performance.now();(function f(){const a=performance.now();mx=Math.max(mx,a-u);u=a;if(on)requestAnimationFrame(f)})();await new Promise(r=>setTimeout(r,1200));on=0;return Math.round(pr)+'/'+Math.round(mx)");out.push(p.slice(0,22)+' '+r);if(String(r).startsWith('sem'))break}
console.log(out.join(' > '))
}catch(e){console.log(cam.join('>'),'ERRO',String(e).slice(0,150))}}
await fim()
