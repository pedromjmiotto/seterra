// Bandeiras de estados por país: Wikidata (P300 código ISO 3166-2, P41 bandeira) e Wikimedia Commons (imagem e licença).
// Só domínio público ou CC0. O nome vem do próprio mapa de estados do jogo. Ver DATA_SOURCES.md.
// Passo 1: node scripts/dados/build-bandeiras-paises.mjs baixar   → data/fontes/bandeiras-paises/<id>.png e lista.json
// Passo 2: node ferramentas/empacotar-bandeiras.mjs               → src/data/bandeirasPaises/<PAÍS>.json
import { existsSync, mkdirSync, readdirSync, readFileSync, writeFileSync } from 'node:fs'
const ler = (p) => JSON.parse(readFileSync(p, 'utf8'))
const PASTA = 'data/fontes/bandeiras-paises'
const JA_TEM = ['BR', 'US', 'CA', 'IT']
// Crimeia e Sevastopol, em disputa, ficam fora; da Austrália, as ilhas e a baía sem governo próprio.
const FORA = new Set(['RUS-283', 'RUS-5482', 'ATC+00?', 'AUS-1932', 'AUS-2659', 'AUS+00?'])
// A Espanha do jogo usa comunidades autônomas, sem código no arquivo do mapa: o código ISO de cada uma.
const ESPANHA = { 'Andalucía': 'AN', 'Aragón': 'AR', 'Asturias': 'AS', 'Canary Is.': 'CN', 'Cantabria': 'CB', 'Castilla y León': 'CL', 'Castilla-La Mancha': 'CM', 'Cataluña': 'CT', 'Ceuta': 'CE', 'Melilla': 'ML', 'Extremadura': 'EX', 'Galicia': 'GA', 'Islas Baleares': 'IB', 'La Rioja': 'RI', 'Madrid': 'MD', 'Murcia': 'MC', 'Navarra': 'NC', 'Foral de Navarra': 'NC', 'País Vasco': 'PV', 'Valenciana': 'VC' }
const UA = { 'User-Agent': 'GeoDataCheck/1.0' }
const espera = (ms) => new Promise((r) => setTimeout(r, ms))

const porQ = new Map(), porIso = new Map()
for (const b of ler('data/fontes/wikidata-consultas/bandeiras_iso.json').results.bindings) {
  if (b.fim || !b.flag) continue
  const f = decodeURIComponent(b.flag.value.split('/').pop()).replaceAll('_', ' ')
  const q = b.r.value.split('/').pop(), i = b.iso.value
  if (!porQ.has(q)) porQ.set(q, f)
  porIso.set(i, new Set([...(porIso.get(i) ?? []), f]))
}
const conferidos = ler('data/fontes/wikidata-estados-conferidos.json')
const ne = new Map(ler('data/fontes/ne_10m_admin_1_states_provinces.geojson').features.map((f) => [f.properties.adm1_code, f.properties]))
const vezes = {}
for (const p of ne.values()) vezes[p.iso_3166_2] = (vezes[p.iso_3166_2] ?? 0) + 1
const paises = {}
for (const arq of readdirSync('src/data/estadosAmerica')) {
  const a = arq.slice(0, 2)
  if (JA_TEM.includes(a)) continue
  for (const e of ler(`src/data/estadosAmerica/${arq}`).estados) {
    if (FORA.has(e.id)) continue
    const k = conferidos[e.id] ?? {}, n = ne.get(e.id) ?? {}
    const iso = a === 'ES' ? `ES-${ESPANHA[e.nome]}` : (k.iso ?? n.iso_3166_2)
    const doQ = porQ.get(k.q ?? n.wikidataid), doIso = vezes[iso] === 1 || a === 'ES' ? [...(porIso.get(iso) ?? [])] : []
    // O código ISO e o item do Wikidata têm de apontar a mesma bandeira; só um deles vale quando o outro não tem nenhuma.
    const f = doQ && (!doIso.length || doIso.includes(doQ)) ? doQ : !doQ && doIso.length === 1 ? doIso[0] : undefined
    ;(paises[a] ??= { total: 0, com: [] }).total++
    if (f) paises[a].com.push({ id: e.id, nome: e.nome, arquivo: f })
  }
}
const nomes = [...new Set(Object.values(paises).filter((p) => p.com.length >= 5).flatMap((p) => p.com.map((x) => x.arquivo)))]
const info = new Map()
for (let i = 0; i < nomes.length; i += 50) {
  const pedir = () => fetch('https://commons.wikimedia.org/w/api.php', { method: 'POST', headers: UA, body: new URLSearchParams({ action: 'query', format: 'json', formatversion: '2', prop: 'imageinfo', iiprop: 'url|extmetadata', iiurlwidth: '330', iiextmetadatafilter: 'LicenseShortName', titles: nomes.slice(i, i + 50).map((x) => 'File:' + x).join('|') }) })
  let r = await pedir()
  // 429: pedidos demais; espera o que o site pedir.
  for (let t = 0; r.status === 429 && t < 6; t++) { await espera(1000 * (Number(r.headers.get('retry-after')) || 20)); r = await pedir() }
  if (!r.ok) throw new Error('Commons ' + r.status)
  await espera(1500)
  const { query } = await r.json()
  const volta = new Map((query.normalized ?? []).map((x) => [x.to, x.from]))
  for (const p of query.pages) { const ii = p.imageinfo?.[0]; if (ii) info.set((volta.get(p.title) ?? p.title).slice(5), { licenca: ii.extmetadata?.LicenseShortName?.value, url: ii.thumburl }) }
}
const lista = {}
for (const [a, p] of Object.entries(paises)) {
  const livres = p.com.filter((x) => ['Public domain', 'CC0'].includes(info.get(x.arquivo)?.licenca)).map((x) => ({ ...x, ...info.get(x.arquivo) }))
  // País com menos de 80% das bandeiras livres ficaria um quiz pela metade.
  const entra = livres.length >= 5 && livres.length / p.total >= 0.8
  if (p.com.length >= 5) console.log(a, `livres ${livres.length} de ${p.total}`, entra ? '' : 'fora')
  if (entra) lista[a] = livres
}
console.log(Object.keys(lista).length, 'países', Object.values(lista).flat().length, 'bandeiras')
mkdirSync(PASTA, { recursive: true })
writeFileSync(`${PASTA}/lista.json`, JSON.stringify(lista, null, 1) + '\n')
if (process.argv[2] !== 'baixar') process.exit()
const fila = Object.values(lista).flat().filter((x) => !existsSync(`${PASTA}/${x.id}.png`))
const falhas = []
await Promise.all([0, 1, 2, 3].map(async () => {
  for (let x; (x = fila.pop());) for (let t = 1; ; t++) {
    const r = await fetch(x.url, { headers: UA }).catch(() => undefined)
    if (r?.ok) { writeFileSync(`${PASTA}/${x.id}.png`, Buffer.from(await r.arrayBuffer())); await espera(60); break }
    if (t > 4) { falhas.push(x.id); break }
    await espera(4000 * t)
  }
}))
console.log('falhas', falhas)
