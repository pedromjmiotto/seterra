// Fotografa o quiz de países de cada continente e região (node ferramentas/album.mjs regioes) ou o quiz de estados de todos os países de um continente: node ferramentas/album.mjs África [largura altura] [parte/total]. As cidades de cada estado de um país: node ferramentas/album.mjs Europa/Alemanha
import { mkdirSync, writeFileSync } from 'node:fs'
import { c, ev, fim, URL_SITE, z } from './robo.mjs'
const [cont, l = '411', a = '731', parte = '1/1'] = process.argv.slice(2)
// SO=AD,LU fotografa só estes países.
const SO = process.env.SO?.split(',').map((s) => new Intl.DisplayNames('pt-BR', { type: 'region' }).of(s))
const [p, total] = parte.split('/').map(Number)
const [continente, pais] = cont.split('/')
const pasta = `capturas/robo/${process.env.PASTA ?? 'album'}/${cont}`
mkdirSync(pasta, { recursive: true })
await c('Emulation.setDeviceMetricsOverride', { width: +l, height: +a, deviceScaleFactor: 1, mobile: +l < 768 })
const abrir = () => ev(`for(const p of ${JSON.stringify(['Modo treino', 'Mapas', pais ? 'Modo domínio' : 'Estados', 'Domínio ' + continente, ...(pais ? [pais] : [])])}){for(let i=0;i<80&&!b(p);i++)await z(40);b(p).click();await z(120)};const L=()=>[...document.querySelectorAll('button')].filter(x=>/\\s—\\s\\d+%/.test(x.innerText));for(let i=0;i<80&&!L().length;i++)await z(50);window.L=L;return L().map(x=>x.innerText.split(/\\s—\\s/)[0].trim())`)
const REGIOES = [['Mundo'], ...Object.entries({ Américas: ['Américas · ', 'América do Sul', 'América Central', 'América do Norte', 'América do Norte e Central', 'América do Sul e Caribe'], Europa: ['Europa · ', 'Europa Ocidental', 'Europa Oriental'], África: ['África · ', 'África (do centro ao norte)', 'África (do centro ao sul)'], Ásia: ['Ásia · ', 'Ásia Central', 'Ásia Oriental', 'Ásia do Sul', 'Sudeste Asiático', 'Ásia Ocidental'] }).flatMap(([a, l]) => l.map((r) => [a, r])), ['Oceania']]
await c('Page.navigate', { url: URL_SITE }); await z(700)
const nomes = cont === 'regioes' ? REGIOES.map((r) => r.at(-1).replace(' · ', '')) : await abrir()
for (const [i, nome] of nomes.entries()) {
  if (i % total !== p - 1 || (SO && !SO.some((n) => nome.startsWith(n)))) continue
  await c('Page.navigate', { url: URL_SITE }); await z(400)
  if (cont === 'regioes') await ev(`for(const p of ${JSON.stringify(['Modo treino', 'Mapas', ...REGIOES[i], 'Clicar', 'Jogar'])}){for(let i=0;i<80&&!b(p);i++)await z(40);b(p).click();await z(250)};await z(1500)`)
  else await abrir()
  if (cont !== 'regioes') await ev(`L()[${i}].click();${pais ? "await z(300);[...document.querySelectorAll('button')].filter(x=>x.innerText.includes('—')).at(-1).click();await z(250);" : ''}const q=()=>b('${pais ? 'Clicar' : 'Quiz'}');for(let i=0;i<60&&!q();i++)await z(40);q().click();for(let i=0;i<80&&!document.querySelector('.jogo-tela .geomap-svg :is(path.regiao, circle.ponto)');i++)await z(50);await z(900)`)
  const s = await c('Page.captureScreenshot', { format: 'jpeg', quality: 80 })
  writeFileSync(`${pasta}/${String(i).padStart(2, '0')} ${nome}.jpg`, Buffer.from((s.result ?? s).data, 'base64'))
}
console.log(cont, nomes.length)
await fim()
