// Jogos: abre cada jogo de "Mais quizzes", responde algumas perguntas e mostra "resposta/travada" em ms, 6 vezes mais lento.
// Como usar: node ferramentas/jogos.mjs [parte, como 1/4] ['Rios|Lagos'] [respostas por jogo]
import { c, ev, fim, z } from './robo.mjs'
const [parte, de] = (process.argv[2] ?? '1/1').split('/').map(Number), so = process.argv[3]?.split('|').filter(Boolean), respostas = Number(process.argv[4] ?? 3)
const LIMITE = Number(process.env.LIMITE ?? 55) * 1000 - 9000, t0 = Date.now(), saida = []
await c('Emulation.setDeviceMetricsOverride', { width: 360, height: 740, deviceScaleFactor: 3, mobile: true })
const lista = await ev(`window.LISTA=async()=>{for(let i=0;i<40&&document.querySelector('h1')?.textContent!=='Mais quizzes';i++){(b('Mais quizzes')??b('Modo treino')??b('←'))?.click();await z(80)}document.querySelectorAll('details').forEach(d=>d.open=true);return [...document.querySelectorAll('main button,.lista-botoes button,.grade-inicio button')].filter(x=>x.offsetParent&&x.textContent.trim()!=='←')}
window.MEDE=async(e,w)=>{e.scrollIntoView({block:'center'});await z(100);const t0=performance.now();e.click();await new Promise(r=>requestAnimationFrame(()=>{const m=new MessageChannel();m.port1.onmessage=r;m.port2.postMessage(0)}));const p=performance.now()-t0;let u=performance.now(),mx=0,on=1;(function f(){const a=performance.now();mx=Math.max(mx,a-u);u=a;if(on)requestAnimationFrame(f)})();await z(w);on=0;return [Math.round(p),Math.round(mx)]}
return [...new Set((await LISTA()).map(x=>x.textContent.trim()))]`)
if (parte === 0) { console.log(lista.join('|')); await fim() }
const meus = lista.filter((n) => !so || so.includes(n)).filter((_, i) => i % de === parte - 1)
for (const nome of meus) {
  if (Date.now() - t0 > LIMITE) break
  await ev(`await LISTA()`)
  await c('Emulation.setCPUThrottlingRate', { rate: 6 }); await z(100)
  const abrir = await ev(`return MEDE((await LISTA()).find(x=>x.textContent.trim()===${JSON.stringify(nome)}),700)`)
  let pior = [0, 0], qual = ''
  for (let k = 0; k < respostas * 2; k++) {
    const r = await ev(`const B=[...document.querySelectorAll('.perg button')].filter(x=>x.offsetParent&&!x.disabled&&!x.closest('.geomap')&&x.textContent.trim()!=='←');if(!B.length)return null;const e=B[Math.floor(Math.random()*B.length)],t=e.textContent.slice(0,16);return [...await MEDE(e,300),t]`)
    if (!r) break
    if (Math.max(r[0], r[1]) > Math.max(...pior)) [pior, qual] = [r.slice(0, 2), r[2]]
  }
  await c('Emulation.setCPUThrottlingRate', { rate: 1 })
  saida.push([Math.max(...abrir, ...pior), `${nome}: abrir ${abrir.join('/')}, responder ${pior.join('/')} ${qual}`])
}
console.log(`parte ${parte}/${de}: ${saida.length} de ${meus.length} jogos\n` + saida.sort((a, b) => b[0] - a[0]).map((x) => '  ' + x[1]).join('\n'))
await fim()
