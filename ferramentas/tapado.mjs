import { writeFileSync } from 'node:fs'
import { c, ev, fim, URL_SITE, z } from './robo.mjs'
// Uso: LIMITE=120 PULA=15 node ferramentas/tapado.mjs 360 740 0 3 (parte 0 de 3; rode as três juntas). Um país: ... 0 1 Estado '["Peru"]' (sai foto em capturas/robo/). Z, M, H: zoom à esquerda, mini-mapa à esquerda, mini-mapa escondido.
// % de cada estado escondida por botões, quadro da resposta ou fora da tela, ao abrir. args: w h parte de tipo [países]
const [w,h,parte,de,tipo='Estado',so]=process.argv.slice(2)
await c('Emulation.setDeviceMetricsOverride',{width:+w,height:+h,deviceScaleFactor:1,mobile:true})
const abre=async p=>{await c('Page.navigate',{url:URL_SITE});await z(350);return ev(`const b=p=>[...document.querySelectorAll('button')].find(x=>x.offsetParent&&x.textContent.trim().startsWith(p));for(const p of ${JSON.stringify(p)}){for(let i=0;i<80&&!b(p);i++)await new Promise(r=>setTimeout(r,30));if(!b(p))return 'sem '+p;b(p).click();await new Promise(r=>setTimeout(r,120))}return 'ok'`)}
await abre(['Buscar',tipo]);await z(500)
const nomes=so?JSON.parse(so):JSON.parse(await ev(`return JSON.stringify([...document.querySelectorAll('main button, .tela button, button')].filter(x=>x.offsetParent).map(x=>x.textContent.trim()))`))
if(!so)writeFileSync('capturas/robo/nomes-'+tipo+'.json',JSON.stringify(nomes))
const lista=so?nomes:nomes.slice(+(process.env.PULA??0)).filter((_,i)=>i%+de===+parte)
const saida=[],CANTOS=[]
const t0=Date.now()
for(const n of lista){if(Date.now()-t0>+(process.env.LIMITE??55)*1000-9000){console.log('PAROU em',n,lista.indexOf(n),'de',lista.length);break}
const a=await abre(['Buscar',tipo,n]);if(a!=='ok'){console.log(n,a);continue}
const r=await ev(`for(let i=0;i<60&&!document.querySelector('.jogo-tela path.regiao[data-id]');i++)await new Promise(r=>setTimeout(r,40));await new Promise(r=>setTimeout(r,450));
const st=document.createElement('style');st.textContent='.mini-mapa,.escala-mapa,.clicar-alvo,.jogo-tela>*,.jogo-tela .pergunta{pointer-events:auto!important}';document.head.append(st);const ps=[...document.querySelectorAll('.jogo-tela path.regiao[data-id]')];if(!ps.length)return 'SEM MAPA '+(document.querySelector('h1,h2')?.textContent||'');const por={};
for(const p of ps){const b=p.getBoundingClientRect();const m=p.getScreenCTM().inverse();const N=9;const o=por[p.dataset.id]??={t:0,f:0,q:{},n:p.getAttribute('aria-label')||p.dataset.id,w:0};o.w=Math.max(o.w,b.width,b.height);
for(let i=0;i<N;i++)for(let j=0;j<N;j++){const x=b.left+(i+.5)*b.width/N,y=b.top+(j+.5)*b.height/N;const q=new DOMPoint(x,y).matrixTransform(m);if(!p.isPointInFill(q))continue;o.t++;let quem='';if(x<0||y<0||x>innerWidth||y>innerHeight)quem='fora';else{const e=document.elementFromPoint(x,y);if(e&&!e.closest('.geomap-svg')&&!e.closest('canvas')&&!e.matches('.geomap'))quem=String((e.ownerSVGElement?'svg:'+e.parentNode.getAttribute('class')+'>'+e.getAttribute('class'):0)||(e.closest('.geomap-zoom,.mini-mapa,.escala-mapa,.jogo-voltar,.clicar-alvo,.jogo-barra')||e).className).slice(0,30)}if(quem){o.f++;o.q[quem]=(o.q[quem]||0)+1}}}
return JSON.stringify(Object.values(por).filter(o=>o.t&&o.f/o.t>=.2).map(o=>o.n+' '+Math.round(100*o.f/o.t)+'% '+Math.round(o.w)+'px '+Object.keys(o.q).join('+')))`)
if(so)writeFileSync('capturas/robo/k-t'+w+'-'+n.slice(0,3)+'.png',Buffer.from((await c('Page.captureScreenshot',{format:'png'})).result.data,'base64'))
CANTOS.push(n.slice(0,12)+await ev(`return (document.querySelector('.geomap-zoom.a-esquerda')?' Z':'')+(document.querySelector('.mini-mapa.a-esquerda')?' M':'')+(document.querySelector('.mini-mapa')?.style.visibility==='hidden'?' H':'')`))
if(r!=='[]')saida.push(n+': '+r)}
console.log('cantos:',CANTOS.filter(x=>/ [ZMH]/.test(x)).join(', '));console.log(`${w}x${h} ${tipo} ${parte}/${de} feitos ${lista.length} com problema ${saida.length}\n`+saida.join('\n'));await fim()
