// O mapa novo responde e aparece igual ao de outro build? Mesmo sorteio, mesmos toques nos dois; imprime os estados e guarda a foto em capturas/robo/<PRE><nome>.png.
// SITE=capturas/robo/antes PRE=o node ferramentas/iguais.mjs '[["africa",["Modo treino","Mapas","África","África · continente inteiro","Clicar","Jogar"],2]]'  (o número: vezes do +)
import { writeFileSync } from 'node:fs'
import { c, ev, fim, URL_SITE, z } from './robo.mjs'
const [L, A] = (process.env.TELA ?? '360x740').split('x').map(Number)
const celular = !process.env.MOUSE
await c('Emulation.setDeviceMetricsOverride', { width: L, height: A, deviceScaleFactor: celular ? 2 : 1, mobile: celular })
if (celular) await c('Emulation.setTouchEmulationEnabled', { enabled: true })
await c('Page.addScriptToEvaluateOnNewDocument', { source: `{let s=7;Math.random=()=>(s=(s*16807)%2147483647)/2147483647}` })
if (process.env.ESCURO) await c('Emulation.setEmulatedMedia', { features: [{ name: 'prefers-color-scheme', value: 'dark' }] })
for (const [nome, cam, mais = 0] of JSON.parse(process.argv[2])) try {
  await c('Page.navigate', { url: URL_SITE })
  await z(600)
  await ev(`for(const p of ${JSON.stringify(cam)}){for(let i=0;i<100&&!b(p);i++)await z(40);if(!b(p))throw Error('sem '+p);b(p).click();await z(150)}await z(2200);for(let i=0;i<${mais};i++){[...document.querySelectorAll('button')].find(x=>x.textContent.trim()==='+').click();await z(350)}await z(900)`)
  let s = 11
  const r = () => (s = (s * 16807) % 2147483647) / 2147483647
  for (let i = 0; i < 14; i++) {
    let [x, y] = [L * (0.1 + 0.7 * r()), A * (0.2 + 0.5 * r())]
    // Resposta piscando trava os outros toques: toca nela.
    const alvo = await ev(`const q=[...document.querySelectorAll('.estado-piscar')].map(e=>e.getBoundingClientRect()).find(q=>q.width&&q.x+q.width/2>5&&q.x+q.width/2<innerWidth-5);return q&&[q.x+q.width/2,q.y+q.height/2]`)
    if (alvo) [x, y] = alvo
    if (celular) { await c('Input.dispatchTouchEvent', { type: 'touchStart', touchPoints: [{ x, y }] }); await c('Input.dispatchTouchEvent', { type: 'touchEnd', touchPoints: [] }) }
    else for (const type of ['mouseMoved', 'mousePressed', 'mouseReleased']) await c('Input.dispatchMouseEvent', { type, x, y, button: 'left', clickCount: 1 })
    await z(process.env.PRESSA ? 420 : 750)
  }
  await z(700)
  console.log(nome, await ev(`return [...new Set([...document.querySelectorAll('.regiao[data-id]')].map(e=>e.dataset.id+' '+(e.getAttribute('class').match(/estado-(?!neutro)\\S+/)?.[0]??'')).filter(t=>t.includes('estado')))].sort().join(', ')+' | '+(document.querySelector('.clicar-alvo')?.textContent??'')`))
  const f = await c('Page.captureScreenshot', { format: 'png' })
  // As cores que mais aparecem na foto: a resposta pode estar certa com o mapa sem pintar (rodada 444).
  console.log('  cores', await ev(`const i=new Image();i.src='data:image/png;base64,${(f.result ?? f).data}';await i.decode();const k=document.createElement('canvas');k.width=i.width;k.height=i.height;const x=k.getContext('2d');x.drawImage(i,0,0);const p=x.getImageData(0,0,k.width,k.height).data,n={};for(let a=0;a<p.length;a+=4){const q=[p[a],p[a+1],p[a+2]].map(v=>v>>4).join('.');n[q]=(n[q]??0)+4/p.length}return Object.entries(n).filter(e=>e[1]>.01).sort((a,b)=>b[1]-a[1]).map(([q,v])=>q+' '+Math.round(v*100)+'%').join(', ')`))
  writeFileSync(`capturas/robo/${process.env.PRE ?? ''}${nome}.png`, Buffer.from((f.result ?? f).data, 'base64'))
} catch (e) { console.log(nome, String(e).slice(0, 150)) }
await fim()
