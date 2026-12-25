// Mede letra, resposta e teclado no modo Digitar, 6 vezes mais lento. Como usar: docs/testes/robos.md
import { c, ev, fim, URL_SITE, z } from './robo.mjs'
// mede: tempo do evento até o quadro seguinte pintar (6x mais lento)
const med=a=>{a=[...a].sort((x,y)=>x-y);return 'med '+Math.round(a[a.length>>1])+' max '+Math.round(a.at(-1))}
for(const [nome,cam,pal] of JSON.parse(process.argv[2])){try{
await c('Emulation.setCPUThrottlingRate',{rate:1});await c('Emulation.setDeviceMetricsOverride',{width:360,height:740,deviceScaleFactor:3,mobile:true});await c('Emulation.setTouchEmulationEnabled',{enabled:true,maxTouchPoints:5});await c('Page.navigate',{url:URL_SITE});await z(700)
await ev("for(const p of "+JSON.stringify(cam)+"){for(let i=0;i<60&&!b(p);i++)await new Promise(r=>setTimeout(r,60));if(!b(p))throw Error('sem '+p);b(p).click();await new Promise(r=>setTimeout(r,250))}")
await z(2500);await c('Emulation.setCPUThrottlingRate',{rate:6});await z(500)
const quadro="const Q=()=>new Promise(r=>requestAnimationFrame(()=>{const m=new MessageChannel();m.port1.onmessage=()=>r(performance.now());m.port2.postMessage(0)}));"
const tec=async h=>{await ev("window.T0=0;window.F=[];let u=performance.now();window.ON=1;(function f(n){const a=performance.now();F.push(a-u);u=a;if(ON)requestAnimationFrame(f)})()");await c('Emulation.setDeviceMetricsOverride',{width:360,height:h,deviceScaleFactor:3,mobile:true});await z(1800);return Math.round(await ev("ON=0;return Math.max(...F.slice(2))"))}
const ab=[await tec(440)],fe=[await tec(740)];ab.push(await tec(440));
const r=JSON.parse(await ev(quadro+"const i=document.querySelector('.digitar-form input'),set=Object.getOwnPropertyDescriptor(HTMLInputElement.prototype,'value').set;const L=[],E=[];i.focus();for(const p of "+JSON.stringify(pal)+"){for(let k=1;k<=p.length;k++){const a=performance.now();set.call(i,p.slice(0,k));i.dispatchEvent(new Event('input',{bubbles:true}));L.push(await Q()-a);await new Promise(r=>setTimeout(r,60))}const a=performance.now();i.form.requestSubmit();E.push(await Q()-a);await new Promise(r=>setTimeout(r,900))}return JSON.stringify([L,E,document.querySelector('.digitar-barra, .clicar-barra').innerText.replace(/\\s+/g,' ')])"))
fe.push(await tec(740))
console.log(nome,'| letra',med(r[0]),'| envio',med(r[1]),'| teclado abre',ab.join('/'),'fecha',fe.join('/'),'|',r[2])
}catch(e){console.log(nome,'ERRO',String(e).slice(0,150))}}
await fim()
