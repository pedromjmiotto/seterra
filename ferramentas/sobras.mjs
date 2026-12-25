// Sobras: passeia pelo app e lista, em cada tela, texto por cima de texto, cortado, com pouco contraste, coisa para fora da tela e botão pequeno.
// Como usar: node ferramentas/sobras.mjs [largura] [altura] [semente] [caminho inicial em JSON]; CFG troca idioma e letra
import { writeFileSync } from 'node:fs'
import { c, ev, fim, URL_SITE, z } from './robo.mjs'
const [w = 360, h = 640, semente = 1] = process.argv.slice(2, 5).map(Number), inicio = JSON.parse(process.argv[5] ?? '[]')
const LIMITE = Number(process.env.LIMITE ?? 55) * 1000 - 6000, t0 = Date.now()
let s = semente * 7919
const sorte = (n) => (s = (s * 48271) % 2147483647) % n
await c('Emulation.setDeviceMetricsOverride', { width: w, height: h, deviceScaleFactor: 1, mobile: true })
// Pergunta do navegador ("Zerar progresso?") prenderia o robô: responde não.
await c('Page.addScriptToEvaluateOnNewDocument', { source: 'window.confirm=()=>false;window.alert=()=>{}' })
const OLHAR = `const LARG=${w},o=[];if(document.documentElement.scrollWidth>LARG+1)o.push('página mais larga que a tela: '+(document.querySelector('h1,h2')?.textContent??'').slice(0,30)+' '+document.documentElement.scrollWidth);const cx=[];const it=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT);
const dialogo=[...document.querySelectorAll('[role=dialog],dialog[open]')].at(-1);
for(let n;(n=it.nextNode());){const t=n.data.trim();if(!t)continue;const e=n.parentElement;if(e.closest('svg,select,option,script,style,noscript,[aria-hidden=true]')||(dialogo&&!dialogo.contains(e)))continue;const cs=getComputedStyle(e);if(cs.visibility==='hidden'||cs.opacity==='0'||!e.offsetParent&&cs.position!=='fixed')continue;
const r=document.createRange();r.selectNodeContents(n);const q=r.getBoundingClientRect();if(q.width<2||q.height<2)continue;
let a=e,vis=true,sobre=false;for(;a;a=a.parentElement){const s=getComputedStyle(a);if(s.position==='fixed'||s.position==='sticky'||s.position==='absolute')sobre=true;if(s.clip!=='auto'||s.clipPath!=='none')vis=false;if(s.overflowX!=='visible'&&a!==document.body&&a!==document.documentElement){const k=a.getBoundingClientRect();if(s.overflowX==='hidden'||s.overflowX==='clip'){if(q.right>k.right+2||q.left<k.left-2)o.push('cortado: '+t.slice(0,40))}else if(q.bottom<k.top||q.top>k.bottom)vis=false}}
if(!vis)continue;if(q.right>LARG+1||q.left<-1)o.push('fora da tela: '+t.slice(0,40));cx.push([q,t,e,sobre])}
for(let i=0;i<cx.length;i++)for(let j=i+1;j<cx.length;j++){const[a,ta,ea,sa]=cx[i],[b,tb,eb,sb]=cx[j];if(ea.contains(eb)||eb.contains(ea)||sa!==sb)continue;const x=Math.min(a.right,b.right)-Math.max(a.left,b.left),y=Math.min(a.bottom,b.bottom)-Math.max(a.top,b.top);if(x>3&&y>Math.min(a.height,b.height)*.35)o.push('por cima: '+ta.slice(0,24)+' × '+tb.slice(0,24))}
for(const im of document.querySelectorAll('img')){if(dialogo&&!dialogo.contains(im))continue;const a=im.getBoundingClientRect();if(a.width<20)continue;for(const[b,t,e,sb]of cx){if(sb&&e.closest('.ficha-fechar'))continue;const x=Math.min(a.right,b.right)-Math.max(a.left,b.left),y=Math.min(a.bottom,b.bottom)-Math.max(a.top,b.top);if(x>3&&y>5&&!im.parentElement.closest('.geomap'))o.push('imagem sobre: '+t.slice(0,30))}}
for(const k of document.querySelectorAll('button,input,select')){if(dialogo&&!dialogo.contains(k)||!k.offsetParent)continue;const r=k.getBoundingClientRect();if(r.width&&(r.right>LARG+1||r.left<-1)&&!k.closest('svg'))o.push('botão fora: '+(k.textContent||k.ariaLabel||k.type).slice(0,30));if(k.tagName==='BUTTON'&&k.scrollWidth>k.clientWidth+2&&getComputedStyle(k).display!=='inline')o.push('não cabe no botão: '+k.textContent.slice(0,40))}
const cor=t=>{const m=t.match(/[\\d.]+/g)?.map(Number)??[0,0,0,0];if(t.startsWith('color(srgb'))return[m[0]*255,m[1]*255,m[2]*255,m[3]??1];return[m[0],m[1],m[2],m[3]??1]},mist=(a,b)=>[0,1,2].map(i=>a[i]*a[3]+b[i]*(1-a[3])),lum=c=>{const[r,g,b]=c.map(v=>(v/=255)<=.03928?v/12.92:((v+.055)/1.055)**2.4);return .2126*r+.7152*g+.0722*b};
for(const[q,t,e]of cx){if(!/[\\p{L}\\d]/u.test(t)||e.closest(':disabled'))continue;const pilha=[];let op=1,pula=false;for(let a=e;a;a=a.parentElement){const s=getComputedStyle(a);op*=+s.opacity;if(s.backgroundImage!=='none'){pula=true;break}const f=cor(s.backgroundColor);if(f[3]>0){pilha.push(f);if(f[3]===1)break}}if(pula)continue;
let fundo=[255,255,255];for(const f of pilha.reverse())fundo=mist(f,fundo);const cs=getComputedStyle(e),k=cor(cs.color);k[3]*=op;const l1=lum(mist(k,fundo)),l2=lum(fundo),razao=(Math.max(l1,l2)+.05)/(Math.min(l1,l2)+.05),px=parseFloat(cs.fontSize),grande=px>=24||px>=18.6&&+cs.fontWeight>=700;if(razao<(grande?3:4.5)-.05)o.push('pouco contraste '+razao.toFixed(1)+' <'+e.tagName.toLowerCase()+'.'+e.className+'>: '+t.slice(0,24))}
for(const k of document.querySelectorAll('button,a[href],input,select,summary')){if(dialogo&&!dialogo.contains(k)||!k.offsetParent||k.closest('svg'))continue;const alvo=k.closest('label')??k,r=alvo.getBoundingClientRect();if(r.width>1&&r.height>1&&(r.height<40||r.width<40))o.push('botão pequeno '+Math.round(r.width)+'x'+Math.round(r.height)+': '+(k.textContent||k.ariaLabel||k.type).slice(0,24))}
return [...new Set(o)]`
const vistos = new Set(), achados = new Map()
let telas = 0, jogadas = 0
while (Date.now() - t0 < LIMITE) {
  await c('Page.navigate', { url: URL_SITE }); await z(700)
  await ev(`for(const p of ${JSON.stringify(inicio)}){for(let i=0;i<40&&!b(p);i++)await z(50);b(p)?.click();await z(200)}`)
  const caminho = [...inicio]
  while (Date.now() - t0 < LIMITE && caminho.length < 9) {
    for (const p of await ev(OLHAR)) if (!achados.has(p)) { achados.set(p, caminho.map((x) => x.slice(0, 22)).join(' > ')); if (process.env.FOTO) writeFileSync(`capturas/robo/sobra-${achados.size}.png`, Buffer.from((await c('Page.captureScreenshot', { format: 'png' })).result.data, 'base64')) }
    telas++
    // Jogo de perguntas: responde ao acaso até o resultado, olhando cada passo.
    for (let k = 0; k < 90 && Date.now() - t0 < LIMITE; k++) {
      const passo = await ev(`const B=[...document.querySelectorAll('.perg button')].filter(x=>x.offsetParent&&!x.disabled&&!x.closest('.geomap'));if(!B.length)return '';if(document.querySelector('.perg input')){const d=B.find(x=>/Desistir|Aufgeben/.test(x.textContent));(d??B.at(-1)).click()}else B[Math.floor(Math.random()*B.length)].click();await z(60);return document.querySelector('h1,h2')?.textContent??'?'`)
      if (!passo) break
      jogadas++
      for (const p of await ev(OLHAR)) if (!achados.has(p)) achados.set(p, passo + ' (jogando) ' + caminho.map((x) => x.slice(0, 22)).join(' > '))
    }
    const l = await ev(`window.L=[...document.querySelectorAll('button,summary')].filter(x=>x.offsetParent&&!x.disabled&&!/Apagar|Zerar|Exportar|Importar|Compartilhar|Baixar|Sair/i.test(x.textContent+x.ariaLabel));const t=document.querySelector('h1,h2')?.textContent??'';return L.map(x=>t+' » '+(x.textContent.trim()||x.ariaLabel||'?').slice(0,40))`)
    const novos = l.map((n, i) => [n, i]).filter(([n]) => !vistos.has(n))
    if (!novos.length) break
    const [nome, i] = novos[sorte(novos.length)]
    vistos.add(nome); caminho.push(nome.split(' » ')[1])
    await ev(`L[${i}].click();await z(260)`)
  }
}
console.log(`${w}x${h} ${process.env.CFG ?? ''}: ${telas} telas, ${jogadas} jogadas, ${achados.size} achados\n` + [...achados].map(([p, o]) => `  ${p}   [${o}]`).join('\n'))
await fim()
