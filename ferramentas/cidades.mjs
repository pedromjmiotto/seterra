import { writeFileSync } from 'node:fs'
import { c, ev, fim, URL_SITE, z } from './robo.mjs'
// Cidades com o meio escondido ao abrir, num estado de cada país (todas liberadas). Uso: LIMITE=170 node ferramentas/cidades.mjs 360 740 0 3 1 (parte 0 de 3, semente 1 escolhe o estado; rode as três juntas). Só alguns: ... 0 1 0 '[["Peru","Lima"]]' (sai foto).
const [w,h,parte,de,semente='0',so]=process.argv.slice(2)
await c('Emulation.setDeviceMetricsOverride',{width:+w,height:+h,deviceScaleFactor:1,mobile:true})
const COD=Object.values(JSON.parse((await import('node:fs')).readFileSync('src/data/world.json','utf8'))).flatMap(x=>x.subregioes.flatMap(s=>s.paises)).map(p=>[p.alpha2,p.nome]).sort()
await c('Page.addScriptToEvaluateOnNewDocument',{source:`for(const p of ${JSON.stringify(COD.map(x=>x[0]))})for(const u of ['','u0:'])localStorage.setItem('seterra:dominio:'+u+'estados:'+p+':0',localStorage.getItem('seterra:dominio:u0:estados:PT:0'))`})
const t0=Date.now(),lista=so?JSON.parse(so):COD.filter((_,i)=>i%+de===+parte).map(x=>[x[1]]);let feitos=0,cid=0;const saida=[],cant=[]
for(const [n,est] of lista){if(Date.now()-t0>+(process.env.LIMITE??55)*1000-9000){console.log('PAROU em',n);break}
await c('Page.navigate',{url:URL_SITE});await z(350)
const r=await ev(`const vis=()=>[...document.querySelectorAll('button')].filter(x=>x.offsetParent);const b=p=>vis().find(x=>x.textContent.trim().startsWith(p));const w=ms=>new Promise(r=>setTimeout(r,ms));
for(const p of ['Buscar','Cidade',${JSON.stringify(n)}]){for(let i=0;i<80&&!b(p);i++)await w(30);if(!b(p))return 'sem '+p;b(p).click();await w(130)}
await w(250);let e=vis().filter(x=>/\\d+\\s*%$/.test(x.textContent.trim()));let nome='todas';
if(e.length){const x=${est?`e.find(x=>x.textContent.trim().startsWith(${JSON.stringify(est)}))`:`e[(${+semente}*7+${n.length}*3)%e.length]`};nome=x.textContent.trim();x.click();await w(250)}
for(let i=0;i<3&&!b('Clicar');i++){const l=vis().filter(x=>/\\(\\d+\\)|cidades/i.test(x.textContent));if(!l.length)return 'parado: '+vis().map(x=>x.textContent.trim().slice(0,25)).join('|');l.at(-1).click();await w(250)}
b('Clicar').click();for(let i=0;i<60&&!document.querySelector('.jogo-tela circle.ponto');i++)await w(40);await w(450);
const st=document.createElement('style');st.textContent='.mini-mapa,.escala-mapa{pointer-events:auto!important}';document.head.append(st);
const cs=[...document.querySelectorAll('.jogo-tela circle.ponto[data-id]')];const o={};for(const p of cs){const q=p.getBoundingClientRect(),x=q.left+q.width/2,y=q.top+q.height/2;const e=document.elementFromPoint(x,y);const k=x<0||y<0||x>innerWidth||y>innerHeight?'fora':e&&!e.closest('.geomap-svg')&&!e.closest('canvas')&&!e.matches('.geomap')?String((e.closest('.geomap-zoom,.mini-mapa,.escala-mapa,.jogo-voltar')||e).getAttribute('class')).slice(0,30):'';if(k)o[p.dataset.id]??=k;else o[p.dataset.id]=0}
const v=Object.values(o);return JSON.stringify([nome,v.length,v.filter(Boolean),(document.querySelector('.geomap-zoom.a-esquerda')?'Z':'')+(document.querySelector('.mini-mapa.a-esquerda')?'M':'')+(document.querySelector('.mini-mapa.embaixo')?'E':'')])`)
if(so)writeFileSync('capturas/robo/k-c'+w+'-'+n.slice(0,3)+'.png',Buffer.from((await c('Page.captureScreenshot',{format:'png'})).result.data,'base64'))
if(r[0]!=='['){saida.push(n+' ## '+r);continue}
feitos++;const [nome,t,q,cc]=JSON.parse(r);cid+=t;if(!t)saida.push(n+' ## sem pontos');if(q.length)saida.push(`${n} > ${nome}: ${q.length} de ${t}: ${[...new Set(q)]} ${cc}`)}
console.log(`${w}x${h} cidades ${parte}/${de}: quizzes ${feitos}, cidades ${cid}\n`+saida.join('\n'));await fim()
