// Passeio: aperta sozinho os botões do jogo, responde perguntas e lista os toques lentos (resposta ou travada acima de 150 ms), 6 vezes mais lento.
// Como usar: node ferramentas/passeio.mjs [semente] [caminho inicial em JSON]
import { c, ev, fim, URL_SITE, z } from './robo.mjs'
const semente = Number(process.argv[2] ?? 1), inicio = JSON.parse(process.argv[3] ?? '[]')
const LIMITE = Number(process.env.LIMITE ?? 55) * 1000 - 6000, t0 = Date.now()
let s = semente * 7919
const sorte = (n) => (s = (s * 48271) % 2147483647) % n
await c('Emulation.setDeviceMetricsOverride', { width: 360, height: 740, deviceScaleFactor: 3, mobile: true })
const vistos = new Set(), lentos = []
let toques = 0, jogadas = 0
const medir = (qual, pausa) => ev(`const e=${qual};e.scrollIntoView({block:'center'});await z(150);const t0=performance.now();e.click();await new Promise(r=>requestAnimationFrame(()=>{const m=new MessageChannel();m.port1.onmessage=r;m.port2.postMessage(0)}));const p=performance.now()-t0;let u=performance.now(),mx=0,on=1;(function f(){const a=performance.now();mx=Math.max(mx,a-u);u=a;if(on)requestAnimationFrame(f)})();await z(${pausa});on=0;return [Math.round(p),Math.round(mx)]`)
while (Date.now() - t0 < LIMITE) {
  await c('Emulation.setCPUThrottlingRate', { rate: 1 }); await c('Page.navigate', { url: URL_SITE }); await z(900)
  await ev(`for(const p of ${JSON.stringify(inicio)}){for(let i=0;i<40&&!b(p);i++)await z(50);b(p)?.click();await z(300)}`)
  await c('Emulation.setCPUThrottlingRate', { rate: 6 }); await z(400)
  const caminho = [...inicio]
  while (Date.now() - t0 < LIMITE && caminho.length < 9) {
    const l = await ev(`window.L=[...document.querySelectorAll('button,summary,[role=button]')].filter(x=>x.offsetParent&&!x.disabled&&!/Apagar|Zerar|Exportar|Importar|Compartilhar|Baixar|Sair/i.test(x.textContent+x.ariaLabel));const t=document.querySelector('h1,h2')?.textContent??'';return L.map(x=>t+' » '+(x.textContent.trim()||x.ariaLabel||'?').slice(0,40))`)
    const novos = l.map((n, i) => [n, i]).filter(([n]) => !vistos.has(n))
    if (!novos.length) break
    const [nome, i] = novos[sorte(novos.length)]
    vistos.add(nome); caminho.push(nome.split(' » ')[1])
    const [r, m] = await medir(`L[${i}]`, 900)
    toques++
    if (r > 150 || m > 150) lentos.push([Math.max(r, m), `${r}/${m} ${caminho.join(' > ')}`])
    // Jogo de perguntas: responde ao acaso 14 vezes, medindo cada toque.
    for (let k = 0; k < 14 && Date.now() - t0 < LIMITE; k++) {
      if (!(await ev(`const B=[...document.querySelectorAll('.perg button')].filter(x=>x.offsetParent&&!x.disabled&&!x.closest('.geomap'));window.P=B[Math.floor(Math.random()*B.length)];return !!window.P`))) break
      const [r, m] = await medir('P', 350)
      jogadas++
      if (r > 150 || m > 150) lentos.push([Math.max(r, m), `${r}/${m} jogando: ${await ev(`return P.textContent.slice(0,24)`)} em ${caminho.join(' > ')}`])
    }
  }
}
console.log(toques, 'toques,', jogadas, 'jogadas;', lentos.length, 'lentos\n' + lentos.sort((a, b) => b[0] - a[0]).map((x) => '  ' + x[1]).join('\n'))
await fim()
