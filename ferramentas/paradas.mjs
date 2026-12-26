// A pior parada ao abrir cada tela, 4x mais lento e no toque. Percorre os botões sozinho, até a profundidade pedida, sem repetir tela.
// node ferramentas/paradas.mjs '["Modo treino"]' 2 [1/2]   (caminho de partida, profundidade, parte)
import { c, ev, fim, URL_SITE, z } from './robo.mjs'
const [base = '[]', fundo = '1', parte = '1/1'] = process.argv.slice(2)
const [n, de] = parte.split('/').map(Number)
await c('Emulation.setDeviceMetricsOverride', { width: 411, height: 870, deviceScaleFactor: 2.6, mobile: true })
await c('Emulation.setEmulatedMedia', { features: [{ name: 'hover', value: 'none' }, { name: 'pointer', value: 'coarse' }] })
const ritmo = (rate) => c('Emulation.setCPUThrottlingRate', { rate })
// Botões que levam a outra tela: sem voltar, zoom, apagar nem interruptores.
const BOTOES = `[...document.querySelectorAll('#root button')].filter(x=>x.offsetParent&&!x.disabled&&!x.classList.contains('bloqueado')&&!x.closest('.geomap,.geomap-zoom,dialog')).map(x=>x.innerText.trim().split('\\n')[0].split(/ — /)[0]).filter(t=>t.length>2&&!/apagar|zerar|sair|excluir|export|import|compart|copiar|instalar/i.test(t))`
const ir = async (cam) => {
  await ritmo(1)
  await c('Page.navigate', { url: URL_SITE })
  await z(450)
  await ev(`window.vai=async p=>{const a=()=>[...document.querySelectorAll('#root button')].find(x=>x.innerText.trim().startsWith(p))??b(p);for(let i=0;i<80&&!a();i++)await z(30);a().click();await z(150)};for(const p of ${JSON.stringify(cam)})await vai(p);await z(300)`)
}
const medir = async (cam) => {
  await ir(cam.slice(0, -1))
  await z(700)
  await ritmo(4)
  await z(250)
  return ev(`let pior=0,V=1,a=performance.now(),soma=0;const f=()=>{const n=performance.now();const d=n-a;a=n;if(d>pior)pior=d;if(d>25)soma+=d-16;V&&requestAnimationFrame(f)};requestAnimationFrame(f);await vai(${JSON.stringify(cam.at(-1))});await z(1100);V=0;return [Math.round(pior),Math.round(soma)]`)
}
const saida = []
let fila = [JSON.parse(base)]
for (let nivel = 0; nivel < Number(fundo); nivel++) {
  const proxima = []
  for (const cam of fila) {
    await ir(cam)
    const filhos = [...new Set(await ev(`return ${BOTOES}`))]
    for (const [i, f] of filhos.entries()) if (nivel || i % de === n - 1) proxima.push([...cam, f])
  }
  for (const cam of proxima) {
    try { const [pior, soma] = await medir(cam); saida.push([pior, soma, cam.join(' > ')]); if (pior > 45) console.log(pior, 'ms', cam.join(' > ')) } catch (e) { console.log('ERRO', cam.join(' > '), String(e).slice(0, 80)) }
  }
  fila = proxima
}
console.log('telas', saida.length, 'acima de 45 ms:', saida.filter((s) => s[0] > 45).length)
await fim()
