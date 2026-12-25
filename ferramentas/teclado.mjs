// Abre o modo Digitar, sobe o teclado (tela encolhe) e confere os botões. Como usar: docs/testes/robos.md
import { c, ev, fim, URL_SITE, z } from './robo.mjs'
import { mkdirSync, writeFileSync } from 'node:fs'
const PASTA=process.env.DIR??'capturas/robo'
mkdirSync(PASTA,{recursive:true})
const ESC="const s=document.querySelector('.geomap-svg');const L=[['zoom','.geomap-zoom'],['mini','.mini-mapa'],['resp','.clicar-alvo'],['painel','.digitar-painel'],['barra','.clicar-barra, .digitar-barra']].map(([n,q])=>[n,document.querySelector(q)?.getBoundingClientRect()]).filter(q=>q[1]&&q[1].width);const o={};for(const e of s.querySelectorAll('path.regiao[data-id]')){const M=e.getScreenCTM().inverse();let tot=0;const c={};for(let x=0;x<innerWidth;x+=4)for(let y=0;y<innerHeight;y+=4){if(!e.isPointInFill(new DOMPoint(x,y).matrixTransform(M)))continue;tot++;for(const [n,B] of L)if(x>B.left&&x<B.right&&y>B.top&&y<B.bottom){c[n]=(c[n]??0)+1;break}}for(const n in c)if(c[n]/tot>.25)o[e.dataset.id]=(o[e.dataset.id]??'')+n+' '+Math.round(100*c[n]/tot)+'% '}return 'cobertos mais de 25%: '+JSON.stringify(o)"
for(const [nome,cam] of JSON.parse(process.argv[2]))for(const [w,h,cel] of JSON.parse(process.argv[3]??'[[360,740,1]]')){try{
await c('Emulation.setDeviceMetricsOverride',{width:w,height:h,deviceScaleFactor:1,mobile:!!cel});await c('Emulation.setDeviceMetricsOverride',{width:w,height:740,deviceScaleFactor:1,mobile:true});await c('Emulation.setTouchEmulationEnabled',{enabled:true,maxTouchPoints:5});await c('Page.navigate',{url:URL_SITE});await z(700)
await ev("for(const p of "+JSON.stringify(cam)+"){for(let i=0;i<40&&!b(p);i++)await z(60);if(!b(p))throw Error('sem '+p);b(p).click();await z(220)};await z(900)")
const BT="return document.querySelector('.geomap-zoom').getBoundingClientRect().width>0";const b0=await ev(BT);await c('Emulation.setDeviceMetricsOverride',{width:w,height:h,deviceScaleFactor:1,mobile:true});await z(700);const b1=await ev(BT);const s=await c('Page.captureScreenshot',{format:'png'});writeFileSync(PASTA+'/'+nome+'-'+w+"x"+h+'.png',Buffer.from(s.result.data,'base64'))
console.log(nome,w+'x'+h,await ev(ESC),await(async()=>{await c('Emulation.setDeviceMetricsOverride',{width:w,height:740,deviceScaleFactor:1,mobile:true});await z(500);return 'botoes: aberto '+b0+' teclado '+b1+' fechou '+await ev(BT)})())
}catch(e){console.log(nome,w,'ERRO',String(e).slice(0,120))}}
await fim()
