// Abre o exe da versão atual com perfil vazio, joga América do Sul com "Mapa realista" e tira foto. Uso: node ferramentas/abre-exe.mjs [foto.png]
import { spawn, execSync } from 'node:child_process'
import { mkdtempSync, readFileSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
const versao=JSON.parse(readFileSync('package.json','utf8')).version
const p=spawn(`release/PeTerra-${versao}-portable.exe`,['--user-data-dir='+mkdtempSync(tmpdir()+'/peterra-exe-'),'--remote-debugging-port=9336'],{stdio:'ignore'})
const w=ms=>new Promise(r=>setTimeout(r,ms))
try{let t;for(let i=0;i<30&&!t;i++){await w(1000);try{t=(await(await fetch('http://127.0.0.1:9336/json')).json()).find(x=>x.type==='page')}catch{}}
if(!t)throw new Error('não abriu');await w(3000)
const ws=new WebSocket(t.webSocketDebuggerUrl);await new Promise(r=>ws.onopen=r)
let n=0;const c=(method,params={})=>new Promise(r=>{const id=++n;const f=m=>{const d=JSON.parse(m.data);if(d.id===id){ws.removeEventListener('message',f);r(d.result)}};ws.addEventListener('message',f);ws.send(JSON.stringify({id,method,params}))})
const ev=async e=>{const r=await c('Runtime.evaluate',{expression:`(async()=>{const w=ms=>new Promise(r=>setTimeout(r,ms));${e}})()`,awaitPromise:true,returnByValue:true});return r.exceptionDetails?'ERRO '+r.exceptionDetails.exception?.description:r.result.value}
await ev(`localStorage.setItem('seterra:usuarios','{"lista":["Teste"],"atual":0}');localStorage.setItem('seterra:config','{"realista":true}');setTimeout(()=>location.reload(),50)`);await w(4000)
console.log(await ev(`const f=[];for(const p of ['Modo treino','Mapas','Américas','América do Sul','Clicar','Jogar']){let b;for(let i=0;i<40&&!b;i++){b=[...document.querySelectorAll('button')].find(x=>x.textContent.trim().startsWith(p));await w(80)}f.push(p+':'+!!b);b?.click();await w(400)}for(let i=0;i<100&&!document.querySelector('.geomap.realista');i++)await w(100);await w(500);return f.join(' ')+' relevo:'+!!document.querySelector('.geomap.realista')+' placa de vídeo:'+!!document.querySelector('.com-gl')+' | '+document.body.innerText.replace(/\\s+/g,' ').slice(0,120)`))
const s=await c('Page.captureScreenshot',{format:'png'});writeFileSync(process.argv[2]??'capturas/robo/exe.png',Buffer.from(s.data,'base64'))
void c('Browser.close')}catch(e){console.log('FALHA',e.message)}
await w(1500);try{execSync('taskkill /PID '+p.pid+' /T /F',{stdio:'ignore'})}catch{}
process.exit(0)
