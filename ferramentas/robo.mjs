// Base dos robôs: serve a pasta do site, abre um Edge invisível que imita celular e fecha tudo no fim. Como usar: docs/testes/robos.md
import { spawn } from 'node:child_process'
import { mkdtempSync, rmSync } from 'node:fs'
import { readFile } from 'node:fs/promises'
import { createServer } from 'node:http'
import { tmpdir } from 'node:os'
import { extname, join } from 'node:path'

const EDGE = process.env.EDGE ?? 'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe'
const SITE = process.env.SITE ?? 'dist'
const LIMITE = Number(process.env.LIMITE ?? 55) * 1000

const TIPOS = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.svg': 'image/svg+xml', '.json': 'application/json', '.woff2': 'font/woff2', '.webmanifest': 'application/manifest+json' }
const servidor = createServer(async (q, r) => {
  const p = decodeURIComponent(q.url.split('?')[0])
  try {
    const b = await readFile(join(SITE, p === '/' ? 'index.html' : p))
    r.writeHead(200, { 'content-type': TIPOS[extname(p) || '.html'] ?? 'application/octet-stream' })
    r.end(b)
  } catch {
    r.writeHead(404)
    r.end()
  }
})
await new Promise((r) => servidor.listen(0, 'localhost', r))
export const URL_SITE = `http://localhost:${servidor.address().port}/`

const perfil = mkdtempSync(join(tmpdir(), 'peterra-robo-'))
export const z = (n) => new Promise((r) => setTimeout(r, n))
const edge = spawn(EDGE, ['--headless=new', '--remote-debugging-port=0', '--user-data-dir=' + perfil, '--no-first-run', '--hide-scrollbars', ...(process.env.SEMGPU ? ['--disable-gpu', '--num-raster-threads=1'] : []), ...(process.env.FLAGS?.split(' ') ?? []), 'about:blank'], { stdio: 'ignore' })
let porta, alvo
for (let i = 0; i < 60 && !alvo; i++) {
  await z(200)
  try {
    porta ??= (await readFile(join(perfil, 'DevToolsActivePort'), 'utf8')).split('\n')[0]
    alvo = (await (await fetch(`http://127.0.0.1:${porta}/json`)).json()).find((t) => t.type === 'page')
  } catch {}
}
if (!alvo) throw Error('o Edge não abriu: ' + EDGE)
const ws = new WebSocket(alvo.webSocketDebuggerUrl)
await new Promise((r) => (ws.onopen = r))
let id = 0
const espera = new Map()
// Avisos do navegador: ouvir['Tracing.dataCollected'] = (params) => {}
export const ouvir = {}
ws.onmessage = (m) => { const d = JSON.parse(m.data); if (d.id) { espera.get(d.id)?.(d); espera.delete(d.id) } else ouvir[d.method]?.(d.params) }
// Comando do navegador (protocolo do Chrome) e código dentro da página.
export const c = (method, params = {}) => new Promise((r) => { espera.set(++id, r); ws.send(JSON.stringify({ id, method, params })) })
export const ev = async (e) => {
  const r = await c('Runtime.evaluate', { expression: `(async()=>{${e}})()`, awaitPromise: true, returnByValue: true })
  if (r.result.exceptionDetails) throw Error(r.result.exceptionDetails.exception?.description)
  return r.result.result.value
}
export async function fim(codigo = 0) {
  setTimeout(() => edge.kill(), 3000).unref()
  const saiu = new Promise((r) => edge.once('exit', r))
  void c('Browser.close')
  await Promise.race([saiu, z(4000)])
  try { rmSync(perfil, { recursive: true, force: true, maxRetries: 5, retryDelay: 200 }) } catch {}
  process.exit(codigo)
}
setTimeout(() => { console.log(`parou: passou de ${LIMITE / 1000} s (LIMITE=segundos aumenta)`); void fim(1) }, LIMITE)
process.on('uncaughtException', (e) => { console.log('ERRO', e.message); void fim(1) })

await c('Page.enable'); // Sem Runtime.enable: com ele, o navegador lê o app inteiro de novo e a abertura parece 0,4 s mais lenta.
await c('Network.enable')
await c('Network.setBypassServiceWorker', { bypass: true }); await c('Network.setCacheDisabled', { cacheDisabled: true })
await c('Emulation.setDeviceMetricsOverride', { width: 360, height: 740, deviceScaleFactor: 2, mobile: true })
await c('Emulation.setTouchEmulationEnabled', { enabled: true, maxTouchPoints: 5 })
// Pessoa de teste, com cidades liberadas e "Modo complexo" ligado (sem ele, Estados e Mais quizzes somem). CFG troca os ajustes.
const CFG = process.env.CFG ?? '{"modoComplexo":true}'
await c('Page.addScriptToEvaluateOnNewDocument', { source: `if(!sessionStorage.partida)localStorage.removeItem('peterra:partida');localStorage.setItem('seterra:usuarios','{"lista":["Teste"],"atual":0}');for(const p of ['US','IN','CA','GR','VU','ID','PT','ES','MH','CN','NL'])for(const u of ['','u0:'])localStorage.setItem('seterra:dominio:'+u+'estados:'+p+':0','{"acertos":99,"depois":0,"total":99,"melhorTempoMs":null}');localStorage.setItem('seterra:config',${JSON.stringify(CFG)});window.z=n=>new Promise(r=>setTimeout(r,n));window.b=t=>{const l=[...document.querySelectorAll('button')];return l.find(x=>x.textContent.trim()===t)||l.find(x=>x.textContent.trim().startsWith(t))||l.find(x=>x.textContent.includes(t))}` })
await c('Page.navigate', { url: URL_SITE })
await z(1500)
