// node ferramentas/abrir.mjs '[["Ásia","Singapura"]]' (SITE=pasta mede outra versão)
// Tempo de abrir o quiz de estados (toque em "Quiz" até o mapa desenhado) e maior trava no caminho, com o processador 6x mais lento.
import { c, ev, fim, URL_SITE, z } from './robo.mjs'
await c('Emulation.setDeviceMetricsOverride', { width: 411, height: 870, deviceScaleFactor: 2.625, mobile: true })
for (const [cont, pais] of JSON.parse(process.argv[2])) {
  const L = []
  for (let v = 0; v < 3; v++) {
    await c('Emulation.setCPUThrottlingRate', { rate: 1 })
    await c('Page.navigate', { url: URL_SITE }); await z(700)
    await ev(`for(const p of ${JSON.stringify(['Modo treino', 'Mapas', 'Estados', 'Domínio ' + cont])}){for(let i=0;i<80&&!b(p);i++)await z(40);b(p).click();await z(250)};await z(800)`)
    await c('Emulation.setCPUThrottlingRate', { rate: 6 })
    L.push(await ev(`window.T=[];new PerformanceObserver(l=>T.push(...l.getEntries().map(e=>Math.round(e.duration)))).observe({entryTypes:['longtask']});
      const a=performance.now();b(${JSON.stringify(pais)}).click();while(!b('Quiz'))await z(5);const m=performance.now();b('Quiz').click();while(!document.querySelector('.jogo-tela .geomap-svg path.regiao'))await z(5);await new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r)));const f=performance.now();await z(2500);return [Math.round(m-a),Math.round(f-m),Math.max(0,...T)]`))
  }
  console.log(pais.padEnd(12), 'abrir país / abrir quiz / maior trava:', L.map((l) => l.join('/')).join('  '))
}
await fim()
