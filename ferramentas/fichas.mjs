// Abre a ficha de todos os países do Modo estudo e lista as que têm uma parte por cima da outra ou mais larga que a caixa.
// Como usar: node ferramentas/fichas.mjs [largura] [altura] [parte dos continentes: 1/2 ou 2/2]. AMPLIADA=1 toca na bandeira antes
import { c, ev, fim, URL_SITE, z } from './robo.mjs'
const [w = 360, h = 640] = process.argv.slice(2, 4).map(Number), [parte, de] = (process.argv[4] ?? '1/1').split('/').map(Number)
await c('Emulation.setDeviceMetricsOverride', { width: w, height: h, deviceScaleFactor: 1, mobile: true })
const abrir = async (cam) => { await c('Page.navigate', { url: URL_SITE }); await z(700); await ev(`for(const p of ${JSON.stringify(cam)}){for(let i=0;i<40&&!b(p);i++)await z(50);b(p)?.click();await z(150)}`) }
const lista = () => ev(`return [...document.querySelectorAll('button')].map(x=>x.textContent.trim()).filter(x=>/aprendendo · /.test(x)).map(x=>x.replace(/\\d+ aprendendo.*/,''))`)
let fichas = 0; const ruins = []
await abrir(['Modo estudo'])
for (const cont of (await lista()).filter((_, i) => i % de === parte - 1)) {
  await abrir(['Modo estudo', cont]); const subs = await lista()
  for (const sub of subs.length ? subs : [null]) {
    if (sub) await abrir(['Modo estudo', cont, sub])
    const [n, r] = await ev(`const o=[];const l=[...document.querySelectorAll('.estudo-cartao-pais')];for(const k of l){k.click();await z(30);const f=document.querySelector('.ficha-caixa');if(!f){o.push([k.textContent.slice(0,14),'não abriu']);continue}
    if(${!!process.env.AMPLIADA})f.querySelector('.ficha-bandeira').click(),await z(30);const p=[...f.children].filter(e=>!e.matches('.ficha-fechar')).map(e=>{let {top,bottom,left,right}=e.getBoundingClientRect();for(const q of e.querySelectorAll('*')){const r=q.getBoundingClientRect();bottom=Math.max(bottom,r.bottom);right=Math.max(right,r.right);left=Math.min(left,r.left)}return {top,bottom,left,right}}),c=f.getBoundingClientRect()
    const cobre=Math.max(0,...p.slice(1).map((x,i)=>p[i].bottom-x.top)),largo=Math.max(0,...p.map(x=>Math.max(x.right-c.right,c.left-x.left)))
    if(cobre>2||largo>1)o.push([f.ariaLabel,Math.round(cobre)+' px por cima, '+Math.round(largo)+' px para fora'])
    f.querySelector('.ficha-fechar').click();await z(15)}return [l.length,o]`)
    fichas += n; ruins.push(...r)
  }
}
console.log(`${w}x${h}: ${fichas} fichas, ${ruins.length} com problema\n` + ruins.map((r) => '  ' + r.join(': ')).join('\n'))
await fim()
