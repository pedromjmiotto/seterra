// Quadros ao responder: 8 toques por mapa, 4x mais lento; "P" é o toque na resposta que pisca.
// node ferramentas/responder.mjs '[["mundo",["Começar","Mundo","Clicar","Jogar"]]]'
import { c, ev, fim, URL_SITE, z } from './robo.mjs'
await c('Emulation.setDeviceMetricsOverride',{width:411,height:870,deviceScaleFactor:2.6,mobile:true})
await c('Page.addScriptToEvaluateOnNewDocument', { source: `{let s=7;Math.random=()=>(s=(s*16807)%2147483647)/2147483647}` })
for(const [n,cam] of JSON.parse(process.argv[2]))try{await c('Emulation.setCPUThrottlingRate',{rate:1});await c('Page.navigate',{url:URL_SITE});await z(600);await ev(`for(const p of ${JSON.stringify(cam)}){for(let i=0;i<100&&!b(p);i++)await z(40);b(p).click();await z(150)}await z(2500)`)
await c('Emulation.setCPUThrottlingRate',{rate:4});await z(300)
const o=[];let s=5;const r=()=>(s=(s*16807)%2147483647)/2147483647
for(let i=0;i<8;i++){const a=await ev(`const q=[...document.querySelectorAll('.estado-piscar')].map(e=>e.getBoundingClientRect()).find(q=>q.width&&q.x+q.width/2>5&&q.x+q.width/2<innerWidth-5);window.Q=[];window.V=1;let a=performance.now();const f=()=>{const n=performance.now();Q.push(n-a);a=n;if(V)requestAnimationFrame(f)};requestAnimationFrame(f);return q&&[q.x+q.width/2,q.y+q.height/2]`)
const [x,y]=a??[411*(.2+.6*r()),870*(.25+.4*r())];await c('Input.dispatchTouchEvent',{type:'touchStart',touchPoints:[{x,y}]});await c('Input.dispatchTouchEvent',{type:'touchEnd',touchPoints:[]});await z(600)
const q=await ev('V=0;return Q.slice(1)');o.push((a?'P':'')+Math.round(Math.max(...q))+'/'+q.filter(v=>v>20).length)}
console.log(n,'maior quadro/quantos acima de 20 ms, por toque:',o.join(' '))}catch(e){console.log(n,String(e).slice(0,100))}
await fim()
