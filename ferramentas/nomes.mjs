// Nomes tampados: toca em cada lugar do quiz e lista os nomes revelados que ficam sob a régua, os botões, o mini-mapa ou fora da tela. Como usar: docs/testes/robos.md
import { c, ev, fim, URL_SITE, z } from './robo.mjs'
import { writeFileSync } from 'node:fs'
const CFG = process.env.CFG ?? '{"modoComplexo":true}', [L, A] = (process.env.TELA ?? '360x740').split('x').map(Number)
await c('Emulation.setDeviceMetricsOverride', { width: L, height: A, deviceScaleFactor: 2, mobile: true })
await c('Page.enable')
await c('Page.addScriptToEvaluateOnNewDocument', { source: `localStorage.setItem('seterra:config',${JSON.stringify(CFG)})` })
// SEMENTE fixa o sorteio, para comparar dois builds.
if (process.env.SEMENTE) await c('Page.addScriptToEvaluateOnNewDocument', { source: `{let s=${Number(process.env.SEMENTE)};Math.random=()=>(s=(s*16807)%2147483647)/2147483647}` })
for (const [nome, cam] of JSON.parse(process.argv[2])) {
  try {
    await c('Page.navigate', { url: URL_SITE })
    await z(500)
    const r = await ev(`const D=document;for(const p of ${JSON.stringify(cam)}){for(let i=0;i<60&&!b(p);i++)await z(40);if(!b(p))throw Error('sem '+p);b(p).click();await z(200)}
      for(let i=0;i<60&&!document.querySelector('path.regiao,circle.ponto');i++)await z(50);await z(700);for(let i=0;i<${Number(process.env.ZOOM ?? 0)};i++){D.querySelector('.geomap-zoom button').click();await z(350)}await z(300)
      const ruins=[],vistos=new Set(),ids=[...new Set([...D.querySelectorAll('path.regiao,circle.ponto')].map(p=>p.dataset.id))]
      for(const id of ids){
        const p=[...D.querySelectorAll('path.regiao,circle.ponto')].filter(p=>p.dataset.id===id).map(p=>[p,p.getBoundingClientRect()]).find(([,r])=>{const x=r.x+r.width/2,y=r.y+r.height/2;return x>0&&x<innerWidth&&y>0&&y<innerHeight})
        if(!p)continue
        const r=p[1];p[0].dispatchEvent(new MouseEvent('click',{bubbles:true,clientX:r.x+r.width/2,clientY:r.y+r.height/2}));await z(60);var folga=z(620)
        for(const t of D.querySelectorAll('.rotulo-errado,.rotulo-revelado,.rotulo-cidade')){const q=t.getBoundingClientRect(),n=t.textContent;if(!q.width||t.style.visibility==='hidden')continue;const antes=vistos.size;vistos.add(n);if(vistos.size===antes)continue
          const ver=()=>{const q=t.getBoundingClientRect(),sob=['.escala-mapa','.geomap-zoom','.mini-mapa','.jogo-voltar','.clicar-barra','.clicar-alvo'].filter(s=>{const e=D.querySelector(s)?.getBoundingClientRect();return e&&e.width&&q.left<e.right-1&&e.left<q.right-1&&q.top<e.bottom-1&&e.top<q.bottom-1});if(q.left<1||q.right>innerWidth-1)sob.push('borda');return sob};let sob=ver();if(sob.length){await z(500);sob=t.isConnected?ver():[]}const w=t.getBoundingClientRect();if(sob.length)ruins.push(n+' '+sob.join('+')+' ['+Math.round(w.left)+','+Math.round(w.top)+' '+Math.round(w.width)+'x'+Math.round(w.height)+(t.style.translate?' andou':' parado')+']')}
        await folga // as formas do svg se acertam meio segundo depois de o mapa andar
        if(D.querySelector('.fim-jogo,.resultado'))break
      }
      return vistos.size+' nomes; tampados: '+(ruins.join(' | ')||'nenhum')`)
    console.log(nome.padEnd(10), r)
    const s = await c('Page.captureScreenshot', { format: 'png' })
    writeFileSync(`capturas/robo/nomes-${nome}.png`, Buffer.from((s.result ?? s).data, 'base64'))
  } catch (e) {
    console.log(nome, String(e).slice(0, 160))
  }
}
await fim()
