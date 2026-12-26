// Abre o quiz de estados de todos os países de um continente e lista o que abre coberto, fora da tela ou pequeno. Como usar: docs/testes/robos.md
import { c, ev, fim, URL_SITE, z } from './robo.mjs'
const [regiao, modo = 'Clicar', tela = '[360,740,1]', parte = '1/1'] = process.argv.slice(2)
// Várias telas: '[[320,568,1],[768,1024,1]]'. O país abre uma vez e a tela muda de tamanho, como num celular virado.
const telas = [JSON.parse(tela)].flat(tela.startsWith('[[') ? 1 : 0)
const porTela = ([w, h, cel]) => c('Emulation.setDeviceMetricsOverride', { width: w, height: h, deviceScaleFactor: 1, mobile: !!cel })
// 'América/Estados Unidos' varre os quizzes de cidades de cada estado do país.
const [continente, pais] = regiao.split('/')
const BASE = JSON.stringify(['Modo treino', 'Mapas', pais ? 'Modo domínio' : 'Estados', 'Domínio ' + continente, ...(pais ? [pais] : [])])
const [n, de] = parte.split('/').map(Number)
await porTela(telas[0])
await c('Page.navigate', { url: URL_SITE })
await z(700)
await ev("window.vai=async p=>{for(let i=0;i<80&&!b(p);i++)await z(50);if(!b(p))throw Error('sem '+p);b(p).click();await z(120)}")
await ev(`for(const p of ${BASE})await vai(p);await z(900)`)
const paises = await ev("for(let i=0;i<80&&![...document.querySelectorAll('button')].some(x=>x.innerText.includes('—'));i++)await z(50);await z(200);return [...document.querySelectorAll('button')].map(x=>x.innerText).filter(t=>/\\s—\\s\\d+%/.test(t)).map(t=>t.split(/\\s—\\s/)[0].trim())")
if (!paises.length) throw Error('nenhum país em ' + regiao + ': ' + (await ev('return document.body.innerText.slice(0,200)')))
// Para cada região: fração sob botão, pergunta ou caixa, e fração fora da área livre do mapa.
const MEDIR = `const s=document.querySelector('.geomap-svg'),L=[['zoom','.geomap-zoom'],['mini','.mini-mapa'],['resp','.clicar-alvo'],['painel','.digitar-painel'],['voltar','.jogo-voltar'],['régua','.escala-mapa'],['barra','.clicar-barra, .digitar-barra']].map(([n,q])=>[n,document.querySelector(q)?.getBoundingClientRect()]).filter(([n,B])=>B?.width&&getComputedStyle(document.querySelector({mini:'.mini-mapa',régua:'.escala-mapa'}[n]??'body')).visibility!=='hidden');
const ruins=[];const P=[...s.querySelectorAll('circle.ponto')].map(e=>[e.dataset.id,e.getBoundingClientRect()]);for(const [id,r] of P){const x=r.left+r.width/2,y=r.top+r.height/2;if(x<0||x>innerWidth||y<0||y>innerHeight)ruins.push('cidade '+id+' fora');for(const [n,B] of L)if(x>B.left&&x<B.right&&y>B.top&&y<B.bottom)ruins.push('cidade '+id+' '+n)}if(P.length)return P.length+' cidades'+(ruins.length?' | '+ruins.join(', '):'');let X0=1e9,Y0=1e9,X1=-1e9,Y1=-1e9,total=0;const vistos=new Set();
for(const e of s.querySelectorAll('path.regiao[data-id]')){const r=e.getBoundingClientRect();if(!r.width||vistos.has(e.dataset.id))continue;vistos.add(e.dataset.id);total++;X0=Math.min(X0,r.left);X1=Math.max(X1,r.right);Y0=Math.min(Y0,r.top);Y1=Math.max(Y1,r.bottom);
const M=e.getScreenCTM().inverse(),p=Math.max(2,Math.max(r.width,r.height)/24);let t=0,fora=0;const k={};
for(let x=r.left+p/2;x<r.right;x+=p)for(let y=r.top+p/2;y<r.bottom;y+=p){if(!e.isPointInFill(new DOMPoint(x,y).matrixTransform(M)))continue;t++;if(x<0||x>innerWidth||y<0||y>innerHeight){fora++;continue}for(const [n,B] of L)if(x>B.left&&x<B.right&&y>B.top&&y<B.bottom){k[n]=(k[n]??0)+1;break}}
if(fora/t>.1)ruins.push(e.dataset.id+' fora '+Math.round(100*fora/t)+'%');for(const n in k)if(k[n]/t>.25)ruins.push(e.dataset.id+' '+n+' '+Math.round(100*k[n]/t)+'%')}
return total+' regiões, ocupa '+Math.round(X1-X0)+'x'+Math.round(Y1-Y0)+(ruins.length?' | '+ruins.join(', '):'')`
for (const [i, nome] of paises.entries()) {
  if (i % de !== n - 1) continue
  try {
    // O nome exato: "Guiné" também começa "Guiné Equatorial", e "Congo" está dentro de outro.
    await ev(`const a=()=>[...document.querySelectorAll('button')].find(x=>x.innerText.split(/\\s—\\s/)[0].trim()===${JSON.stringify(nome)});for(let i=0;i<80&&!a();i++)await z(50);a().click();await z(120);${pais ? "await z(150);[...document.querySelectorAll('button')].filter(x=>x.innerText.includes('—')).at(-1).click();await z(150);" : ''}await vai(${JSON.stringify(modo === 'Clicar' && !pais ? 'Quiz d' : modo)});for(let i=0;i<80&&!document.querySelector('.jogo-tela .geomap-svg path.regiao, .jogo-tela .geomap-svg circle.ponto');i++)await z(50);await z(450)`)
    for (const [j, t] of telas.entries()) {
      // O mapa se ajusta com animação: só mede depois que ele para.
      if (j) { await porTela(t); await z(300); await ev("const o=()=>{const r=[...document.querySelectorAll('path.regiao[data-id]')].map(e=>e.getBoundingClientRect());return r.map(q=>Math.round(q.left)+','+Math.round(q.top)).join()};let a=o(),n=0;for(let i=0;i<40&&n<3;i++){await z(80);const d=o();n=d===a?n+1:0;a=d}") }
      console.log(nome + (telas[1] ? ' ' + t[0] + 'x' + t[1] : '') + ':', await ev(MEDIR))
    }
    if (telas[1]) await porTela(telas[0])
  } catch (e) {
    console.log(nome + ': ERRO', String(e).slice(0, 100))
  }
  await c('Page.navigate', { url: URL_SITE })
  await z(350)
  await ev("window.vai=async p=>{for(let i=0;i<80&&!b(p);i++)await z(50);if(!b(p))throw Error('sem '+p);b(p).click();await z(60)}")
  await ev(`for(const p of ${BASE})await vai(p)`)
}
await fim()
