// Sobras: passeia pelo app e lista, em cada tela, texto por cima de texto, texto cortado e coisa para fora da tela.
// Como usar: node ferramentas/sobras.mjs [largura] [altura] [semente] [caminho inicial em JSON]; CFG troca idioma e letra
import { writeFileSync } from 'node:fs'
import { c, ev, fim, URL_SITE, z } from './robo.mjs'
const [w = 360, h = 640, semente = 1] = process.argv.slice(2, 5).map(Number), inicio = JSON.parse(process.argv[5] ?? '[]')
const LIMITE = Number(process.env.LIMITE ?? 55) * 1000 - 6000, t0 = Date.now()
let s = semente * 7919
const sorte = (n) => (s = (s * 48271) % 2147483647) % n
await c('Emulation.setDeviceMetricsOverride', { width: w, height: h, deviceScaleFactor: 1, mobile: true })
const OLHAR = `const LARG=${w},o=[];if(document.documentElement.scrollWidth>LARG+1)o.push('página mais larga que a tela: '+(document.querySelector('h1,h2')?.textContent??'').slice(0,30)+' '+document.documentElement.scrollWidth);const cx=[];const it=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT);
const dialogo=[...document.querySelectorAll('[role=dialog],dialog[open]')].at(-1);
for(let n;(n=it.nextNode());){const t=n.data.trim();if(!t)continue;const e=n.parentElement;if(e.closest('svg,select,option,script,style,noscript,[aria-hidden=true]')||(dialogo&&!dialogo.contains(e)))continue;const cs=getComputedStyle(e);if(cs.visibility==='hidden'||cs.opacity==='0'||!e.offsetParent&&cs.position!=='fixed')continue;
const r=document.createRange();r.selectNodeContents(n);const q=r.getBoundingClientRect();if(q.width<2||q.height<2)continue;
let a=e,vis=true,sobre=false;for(;a;a=a.parentElement){const s=getComputedStyle(a);if(s.position==='fixed'||s.position==='sticky'||s.position==='absolute')sobre=true;if(s.clip!=='auto'||s.clipPath!=='none')vis=false;if(s.overflowX!=='visible'&&a!==document.body&&a!==document.documentElement){const k=a.getBoundingClientRect();if(s.overflowX==='hidden'||s.overflowX==='clip'){if(q.right>k.right+2||q.left<k.left-2)o.push('cortado: '+t.slice(0,40))}else if(q.bottom<k.top||q.top>k.bottom)vis=false}}
if(!vis)continue;if(q.right>LARG+1||q.left<-1)o.push('fora da tela: '+t.slice(0,40));cx.push([q,t,e,sobre])}
for(let i=0;i<cx.length;i++)for(let j=i+1;j<cx.length;j++){const[a,ta,ea,sa]=cx[i],[b,tb,eb,sb]=cx[j];if(ea.contains(eb)||eb.contains(ea)||sa!==sb)continue;const x=Math.min(a.right,b.right)-Math.max(a.left,b.left),y=Math.min(a.bottom,b.bottom)-Math.max(a.top,b.top);if(x>3&&y>Math.min(a.height,b.height)*.35)o.push('por cima: '+ta.slice(0,24)+' × '+tb.slice(0,24))}
for(const im of document.querySelectorAll('img')){if(dialogo&&!dialogo.contains(im))continue;const a=im.getBoundingClientRect();if(a.width<20)continue;for(const[b,t,e,sb]of cx){if(sb&&e.closest('.ficha-fechar'))continue;const x=Math.min(a.right,b.right)-Math.max(a.left,b.left),y=Math.min(a.bottom,b.bottom)-Math.max(a.top,b.top);if(x>3&&y>5&&!im.parentElement.closest('.geomap'))o.push('imagem sobre: '+t.slice(0,30))}}
for(const k of document.querySelectorAll('button,input,select')){if(dialogo&&!dialogo.contains(k)||!k.offsetParent)continue;const r=k.getBoundingClientRect();if(r.width&&(r.right>LARG+1||r.left<-1)&&!k.closest('svg'))o.push('botão fora: '+(k.textContent||k.ariaLabel||k.type).slice(0,30));if(k.tagName==='BUTTON'&&k.scrollWidth>k.clientWidth+2&&getComputedStyle(k).display!=='inline')o.push('não cabe no botão: '+k.textContent.slice(0,40))}
return [...new Set(o)]`
const vistos = new Set(), achados = new Map()
let telas = 0
while (Date.now() - t0 < LIMITE) {
  await c('Page.navigate', { url: URL_SITE }); await z(700)
  await ev(`for(const p of ${JSON.stringify(inicio)}){for(let i=0;i<40&&!b(p);i++)await z(50);b(p)?.click();await z(200)}`)
  const caminho = [...inicio]
  while (Date.now() - t0 < LIMITE && caminho.length < 9) {
    for (const p of await ev(OLHAR)) if (!achados.has(p)) { achados.set(p, caminho.map((x) => x.slice(0, 22)).join(' > ')); if (process.env.FOTO) writeFileSync(`capturas/robo/sobra-${achados.size}.png`, Buffer.from((await c('Page.captureScreenshot', { format: 'png' })).result.data, 'base64')) }
    telas++
    const l = await ev(`window.L=[...document.querySelectorAll('button,summary')].filter(x=>x.offsetParent&&!x.disabled&&!/Apagar|Zerar|Exportar|Importar|Compartilhar|Baixar|Sair/i.test(x.textContent+x.ariaLabel));const t=document.querySelector('h1,h2')?.textContent??'';return L.map(x=>t+' » '+(x.textContent.trim()||x.ariaLabel||'?').slice(0,40))`)
    const novos = l.map((n, i) => [n, i]).filter(([n]) => !vistos.has(n))
    if (!novos.length) break
    const [nome, i] = novos[sorte(novos.length)]
    vistos.add(nome); caminho.push(nome.split(' » ')[1])
    await ev(`L[${i}].click();await z(260)`)
  }
}
console.log(`${w}x${h} ${process.env.CFG ?? ''}: ${telas} telas, ${achados.size} achados\n` + [...achados].map(([p, o]) => `  ${p}   [${o}]`).join('\n'))
await fim()
