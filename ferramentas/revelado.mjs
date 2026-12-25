// Resposta revelada: aproxima o mapa, erra três vezes e mede quanto do lugar revelado aparece na tela. Como usar: docs/testes/robos.md
import { c, ev, fim, URL_SITE, z } from './robo.mjs'
import { writeFileSync } from 'node:fs'
await c('Page.enable');await c('Page.addScriptToEvaluateOnNewDocument',{source:`localStorage.setItem('seterra:config','{"modoComplexo":true}')`})
const [w,h]=(process.env.TELA??'360x740').split('x').map(Number)
await c('Emulation.setDeviceMetricsOverride',{width:w,height:h,deviceScaleFactor:1,mobile:w<900})
for(const [n,cam] of JSON.parse(process.argv[2])){try{
await c('Page.navigate',{url:URL_SITE});await z(500)
await ev(`for(const p of ${JSON.stringify(cam)}){for(let i=0;i<80&&!b(p);i++)await z(40);if(!b(p))throw Error('sem '+p);b(p).click();await z(200)}await z(900)`)
const ruins=[];let rev=0,soma=0;const t0=Date.now()
while(Date.now()-t0<+(process.env.SEG??20)*1000){
const r=await ev(`const D=document,bt=D.querySelectorAll('.geomap-zoom button');bt[2].click();await z(60);for(let i=0;i<${process.env.ZOOM??3};i++){bt[0].click();await z(60)}await z(250);if(D.querySelector('.rotulo-revelado')){for(const p of D.querySelectorAll('.estado-piscar[data-id]')){const q=p.getBoundingClientRect();p.dispatchEvent(new MouseEvent('click',{bubbles:true,clientX:q.x+q.width/2,clientY:q.y+q.height/2}));await z(200)}return ''}
const ids=[...new Set([...D.querySelectorAll('path.regiao')].map(p=>p.dataset.id))];
for(let i=0;i<9&&!D.querySelector('.rotulo-revelado');i++){const p=D.querySelector('path.regiao[data-id="'+ids[(i*5+${rev*3})%ids.length]+'"]');const q=p.getBoundingClientRect();p.dispatchEvent(new MouseEvent('click',{bubbles:true,clientX:q.x+q.width/2,clientY:q.y+q.height/2}));await z(90)}
const nome=D.querySelector('.rotulo-revelado');if(!nome)return '';await z(500);const id=nome.dataset.id??D.querySelector('.estado-piscar[data-id]')?.dataset.id;const m=D.querySelector('.geomap').getBoundingClientRect();const topo=D.querySelector('.clicar-barra')?.getBoundingClientRect().bottom??m.top;
let melhor=0;const ps=[...D.querySelectorAll('path.regiao[data-id="'+id+'"]')];for(const e of ps){const M=e.getScreenCTM(),L=e.getTotalLength();let den=0;for(let i=0;i<300;i++){const p=e.getPointAtLength(L*i/300).matrixTransform(M);if(p.x>=0&&p.x<=innerWidth&&p.y>=topo&&p.y<=m.bottom)den++}melhor=Math.max(melhor,den/3)}return id+' '+nome.textContent+' '+Math.round(melhor)`)
if(!r){await z(100);continue}
rev++;const v=+r.split(' ').at(-1);soma+=v;if(v<85)ruins.push(r);if(rev<4){{const s=await c('Page.captureScreenshot',{format:'png'});writeFileSync('capturas/robo/v-'+n+'-'+rev+'.png',Buffer.from((s.result??s).data,'base64'))}}
await ev(`const p=document.querySelector('path.regiao[data-id="${r.split(' ')[0]}"]');const q=p.getBoundingClientRect();p.dispatchEvent(new MouseEvent('click',{bubbles:true,clientX:q.x+q.width/2,clientY:q.y+q.height/2}));await z(250)`)}
console.log(n,'revelados',rev,'visivel em media',Math.round(soma/rev)+'%','cortados',ruins.length+':',ruins.join(' | '))}catch(e){console.log(n,'ERRO',String(e).slice(0,140))}}
await fim()
