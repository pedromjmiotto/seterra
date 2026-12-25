// Abre cada mapa, tira foto e lista países escondidos ou fora da tela. Como usar: docs/testes/robos.md
import { c, ev, fim, URL_SITE, z } from './robo.mjs'
import { mkdirSync, writeFileSync } from 'node:fs'
const PASTA=process.env.DIR??'capturas/robo'
mkdirSync(PASTA,{recursive:true})
const ESC="const s=document.querySelector('.geomap-svg');const g=s.closest('.geomap'),j=document.querySelector('.jogo-tela');const topo=j?.querySelector('.clicar-barra, .digitar-barra')?.getBoundingClientRect().bottom??g.getBoundingClientRect().top;const alvo=j?.querySelector('.clicar-alvo')?.getBoundingClientRect(),z=g.querySelector('.geomap-zoom')?.getBoundingClientRect(),v=j?.querySelector('.jogo-voltar')?.getBoundingClientRect(),base=j?.querySelector('.digitar-painel')?.getBoundingClientRect().top??g.getBoundingClientRect().bottom;const m={};for(const p of s.querySelectorAll('path.regiao')){const r=p.getBoundingClientRect();if(!r.width)continue;const M=p.getScreenCTM();let best=null;for(const q of p.getAttribute('d').split('M').slice(1)){const w=q.replace(/Z/g,'').split('L').map(a=>a.split(',').map(Number)).filter(a=>a.length===2);let A=0,X=0,Y=0;for(let i=0;i<w.length;i++){const [e,f]=w[i],[h,d]=w[(i+1)%w.length],k=e*d-h*f;A+=k;X+=(e+h)*k;Y+=(f+d)*k}if(!A)continue;const c=[M.a*X/(3*A)+M.e,M.d*Y/(3*A)+M.f,Math.abs(A)];if(!best||c[2]>best[2])best=c}if(!best)continue;const [x,y]=best;const em=(b,f=0)=>b&&x>b.left-f&&x<b.right+f&&y>b.top-f&&y<b.bottom+f;const ruim=x<0||x>innerWidth?'lado':y<topo?'topo':y>base?'base':em(alvo)?'resposta':em(z)?'zoom':em(v)?'voltar':em(document.querySelector('.mini-mapa:not([style*=hidden])')?.getBoundingClientRect())?'mini':'';const id=p.dataset.id;if(m[id]!=='')m[id]=ruim}const r=Object.entries(m).filter(a=>a[1]);return Object.keys(m).length+' paises, escondidos: '+r.map(a=>a.join(':')).join(' ')"
for(const [nome,cam] of JSON.parse(process.argv[2]))for(const [w,h,cel] of JSON.parse(process.argv[3]??'[[360,740,1]]')){try{
await c('Emulation.setDeviceMetricsOverride',{width:w,height:h,deviceScaleFactor:1,mobile:!!cel});await c('Emulation.setTouchEmulationEnabled',{enabled:false});await c('Page.navigate',{url:URL_SITE});await z(700)
await ev("for(const p of "+JSON.stringify(cam)+"){for(let i=0;i<40&&!b(p);i++)await z(60);if(!b(p))throw Error('sem '+p);b(p).click();await z(220)};await z(900)")
const s=await c('Page.captureScreenshot',{format:'png'});writeFileSync(PASTA+'/'+nome+'-'+w+'.png',Buffer.from(s.result.data,'base64'))
console.log(nome,w+'x'+h,await ev(ESC))
}catch(e){console.log(nome,w,'ERRO',String(e).slice(0,120))}}
await fim()
