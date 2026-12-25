// Fotografa cada mapa ao abrir e depois de arrastar para cima e para baixo. Como usar: docs/testes/robos.md
import { c, ev, fim, URL_SITE, z } from './robo.mjs'
import { mkdirSync, writeFileSync } from 'node:fs'
const PASTA=process.env.DIR??'capturas/robo'
mkdirSync(PASTA,{recursive:true})
const ESC="const s=document.querySelector('.geomap-svg');const B=document.querySelector('.geomap-zoom').getBoundingClientRect();const ds=[...s.querySelectorAll('path.regiao[data-id]')];let tot=0,sob=0;const quem={};for(const e of ds){const M=e.getScreenCTM();for(let x=0;x<innerWidth;x+=6)for(let y=0;y<innerHeight;y+=6){const q=new DOMPoint(x,y).matrixTransform(M.inverse());if(e.isPointInFill(q)){tot++;if(x>B.left-2&&x<B.right+2&&y>B.top-2&&y<B.bottom+2){sob++;quem[e.dataset.id??e.id??'?']=(quem[e.dataset.id??e.id??'?']??0)+1}}}}return 'regioes '+ds.length+' pontos '+tot+' sob os botoes '+sob+' '+JSON.stringify(quem)"
for(const [nome,cam] of JSON.parse(process.argv[2]))for(const [w,h,cel] of JSON.parse(process.argv[3]??'[[360,740,1]]')){try{
await c('Emulation.setDeviceMetricsOverride',{width:w,height:h,deviceScaleFactor:1,mobile:!!cel});await c('Emulation.setTouchEmulationEnabled',{enabled:false});await c('Page.navigate',{url:URL_SITE});await z(700)
await ev("for(const p of "+JSON.stringify(cam)+"){for(let i=0;i<40&&!b(p);i++)await z(60);if(!b(p))throw Error('sem '+p);b(p).click();await z(220)};await z(900)")
const s=await c('Page.captureScreenshot',{format:'png'});writeFileSync(PASTA+'/'+nome+'-'+w+"x"+h+'.png',Buffer.from(s.result.data,'base64'))
const Y=h*.4,dr=async(d)=>{for(let q=0;q<4;q++){await c('Input.dispatchMouseEvent',{type:'mousePressed',x:w*.4,y:Y-d/2,button:'left',clickCount:1});for(let i=1;i<=5;i++){await c('Input.dispatchMouseEvent',{type:'mouseMoved',x:w*.4,y:Y-d/2+d*i/5,button:'left',buttons:1});await z(15)}await c('Input.dispatchMouseEvent',{type:'mouseReleased',x:w*.4,y:Y+d/2,button:'left',clickCount:1});await z(150)}};const ft=async n=>{const s=await c('Page.captureScreenshot',{format:'png'});writeFileSync(PASTA+'/'+nome+h+n+'.png',Buffer.from(s.result.data,'base64'))};await ft('a');await dr(h*.3);await ft('b');await dr(-h*.3);await ft('c');console.log(nome,w+'x'+h,await ev(ESC))
}catch(e){console.log(nome,w,'ERRO',String(e).slice(0,120))}}
await fim()
