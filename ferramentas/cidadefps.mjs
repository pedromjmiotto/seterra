import { c, ev, fim, URL_SITE, z } from './robo.mjs'
// Fluidez do quiz de cidades, 4x mais lento: abrir, pinça, arrastar, errar e responder. Só países liberados em robo.mjs. Uso: LIMITE=85 node ferramentas/cidadefps.mjs '[["Portugal","Lisboa"]]'
await c('Emulation.setDeviceMetricsOverride',{width:360,height:740,deviceScaleFactor:3,mobile:true});await c('Emulation.setTouchEmulationEnabled',{enabled:true,maxTouchPoints:2})
const toque=(type,pts)=>c('Input.dispatchTouchEvent',{type,touchPoints:pts.map(([x,y],id)=>({x,y,id}))})
for(const [pais,est] of JSON.parse(process.argv[2])){
await c('Emulation.setCPUThrottlingRate',{rate:1});await c('Page.navigate',{url:URL_SITE});await z(1000)
const k=await ev(`const vis=()=>[...document.querySelectorAll('button')].filter(x=>x.offsetParent);window.B=p=>vis().find(x=>x.textContent.trim().startsWith(p));const w=ms=>new Promise(r=>setTimeout(r,ms));
for(const p of ['Buscar','Cidade','${pais}','${est}']){for(let i=0;i<80&&!B(p);i++)await w(30);if(!B(p))return 'sem '+p;B(p).click();await w(400)}
for(let i=0;i<3&&!B('Clicar');i++){vis().filter(x=>/\\(\\d+\\)|cidades/i.test(x.textContent)).at(-1).click();await w(400)}
window.F=[];let u=performance.now();(function q(){const a=performance.now();F.push(a-u);u=a;requestAnimationFrame(q)})();return 'ok'`)
if(k!=='ok'){console.log(pais,k);continue}
await c('Emulation.setCPUThrottlingRate',{rate:4});await z(400)
const res=[];const mede=async(n,f)=>{await ev('F.length=0;return 1');await f();const r=await ev('const s=[...F].sort((a,b)=>b-a);return [s.slice(0,3).map(Math.round).join("/"),s.filter(x=>x>25).length,s.length]');res.push(`${n} ${r[0]} (${r[1]} de ${r[2]})`)}
const arrasta=async(x0,y0,x1,y1)=>{await toque('touchStart',[[x0,y0]]);for(let i=1;i<=25;i++){await toque('touchMove',[[x0+(x1-x0)*i/25,y0+(y1-y0)*i/25]]);await z(14)}await toque('touchEnd',[])}
const pinca=async(a,b)=>{await toque('touchStart',[[180-a,370],[180+a,370]]);for(let i=1;i<=25;i++){const d=a+(b-a)*i/25;await toque('touchMove',[[180-d,370],[180+d,370]]);await z(14)}await toque('touchEnd',[])}
await mede('abrir',async()=>{await ev(`B('Clicar').click();return 1`);await z(1800)})
await mede('pinça',()=>pinca(30,150));await z(300)
await mede('arrastar',async()=>{await arrasta(300,400,60,330);await arrasta(60,330,300,420);await arrasta(300,300,80,500)})
await mede('soltar',()=>z(700));await mede('afastar',()=>pinca(150,30));await z(400)
await mede('errar',async()=>{await ev(`const p=[...document.querySelectorAll('.jogo-tela circle.ponto')];p[1].dispatchEvent(new MouseEvent('click',{bubbles:true}));return 1`);await z(900)})
await mede('responder 6',async()=>{for(let i=2;i<8;i++){await ev(`const p=[...document.querySelectorAll('.jogo-tela circle.ponto')];p[${i}].dispatchEvent(new MouseEvent('click',{bubbles:true}));return 1`);await z(350)}})
console.log(`${pais} > ${est} | `+res.join(' | '))}
await fim()
