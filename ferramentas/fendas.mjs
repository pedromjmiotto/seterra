// Fendas de mar na fronteira dos mapas de estados: pontos sem desenho a até RAIO pontos de um estado e de um vizinho ao mesmo tempo.
// Duas contas: ao abrir e aproximado 4 vezes, já com o contorno detalhado (o traço da borda, que tapa fendas, não cresce com o zoom). Boca de rio e baía na fronteira também contam.
// LIMITE=300 node ferramentas/fendas.mjs '[["Domínio Europa",["Portugal","França"]],["Domínio África"]]'   (sem a lista, todos os países; FOTO=1 pinta os vãos de vermelho em capturas/robo/)
import { writeFileSync } from 'node:fs'
import { c, ev, fim, URL_SITE, z } from './robo.mjs'
for (const [regiao, lista] of JSON.parse(process.argv[2])) {
let paises = lista
if (!paises) {
  await c('Page.navigate', { url: URL_SITE })
  await z(500)
  const textos = await ev(`for(const p of ${JSON.stringify(['Modo treino', 'Mapas', 'Estados', regiao])}){for(let i=0;i<100&&!b(p);i++)await z(40);b(p).click();await z(700)}return [...document.querySelectorAll('button')].map(x=>x.innerText)`)
  paises = textos.filter((t) => /\s—\s\d+/.test(t)).map((t) => t.split(/\s—\s/)[0])
}
for (const pais of paises) try {
  await c('Page.navigate', { url: URL_SITE })
  await z(500)
  const [r, foto] = await ev(`for(const p of ${JSON.stringify(['Modo treino', 'Mapas', 'Estados', regiao, pais, 'Clicar'])}){for(let i=0;i<100&&!b(p);i++)await z(40);if(!b(p))throw Error('sem '+p);b(p).click();await z(150)}
for(let i=0;i<100&&!document.querySelector('path[data-id]');i++)await z(40);await z(900)
const g=document.querySelector('path[data-id]').parentNode.parentNode,E=[...g.querySelectorAll('path[data-id]')].filter(p=>!p.style.transform),V=[...g.querySelectorAll('path.contexto')]
let a=1/0,t=1/0,d=-1/0,f=-1/0;for(const p of E){const k=p.getBBox();a=Math.min(a,k.x);t=Math.min(t,k.y);d=Math.max(d,k.x+k.width);f=Math.max(f,k.y+k.height)}
const L=1000,k=L/Math.max(d-a,f-t),W=Math.ceil((d-a)*k)+20,H=Math.ceil((f-t)*k)+20,R=${process.env.RAIO ?? 6}
const m=(l,Z)=>{const q=new OffscreenCanvas(W,H).getContext('2d',{willReadFrequently:true});q.setTransform(k,0,0,k,10-a*k,10-t*k);for(const p of l){const e=getComputedStyle(p),o=new Path2D(p.getAttribute('d'));if(e.fill!=='none')q.fill(o);if(e.stroke!=='none'){q.lineWidth=parseFloat(e.strokeWidth)*3/Z/k;q.stroke(o)}}const x=q.getImageData(0,0,W,H).data,s=new Uint8Array(W*H);for(let i=0;i<s.length;i++)s[i]=x[i*4+3]>100;return s}
const gr=(s)=>{let o=s;for(let n=0;n<R;n++){const u=new Uint8Array(o);for(let i=W;i<o.length-W;i++)if(o[i-1]|o[i+1]|o[i-W]|o[i+W])u[i]=1;o=u}return o}
const F=new OffscreenCanvas(W,H),D=new ImageData(W,H),cor=(i,...v)=>D.data.set([...v,255],i*4);const N=[];for(const Z of [1,4]){if(Z>1){for(let i=0;i<6;i++){[...document.querySelectorAll('button')].find(x=>x.textContent.trim()==='+')?.click();await z(350)}await z(${process.env.ESPERA ?? 900})}const S=m(E,Z),C=m(V,Z),Sg=gr(S),Cg=gr(C);let n=0;for(let i=0;i<S.length;i++){const v=!S[i]&&!C[i]&&Sg[i]&&Cg[i];if(v)n++;cor(i,...(v?[255,0,0]:S[i]?[90,170,100]:C[i]?[20,80,45]:[220,235,255]))}N.push(String(n).padStart(6))}; F.getContext('2d').putImageData(D,0,0);const u=new Uint8Array(await (await F.convertToBlob()).arrayBuffer());let x='';for(const q of u)x+=String.fromCharCode(q);return [N.join(''),btoa(x)]`)
  console.log(r, pais)
  if (process.env.FOTO) writeFileSync(`capturas/robo/fenda-${pais}.png`, Buffer.from(foto, 'base64'))
} catch (e) { console.log('ERRO', pais, String(e).slice(0, 90)) }
}
await fim()
