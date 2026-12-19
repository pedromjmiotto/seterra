// Compara o nome em português de cada estado de países com nomes em chinês, russo e árabe.
// Fontes: Wikidata (pt, P300 = código ISO 3166-2) e GeoNames (alternateNamesV2, idioma pt).
// Uso: node scripts/dados/comparar-nomes-regiao.mjs <pasta com alternateNamesV2.txt e os JSON de consulta>
import { createReadStream, readFileSync, writeFileSync } from 'node:fs'
import { createInterface } from 'node:readline'
const [, , pasta] = process.argv
const PAISES = ['CHN', 'RUS', 'ARE', 'SAU', 'IRQ', 'IRN', 'EGY', 'DZA', 'MAR', 'LBY', 'SDN', 'YEM', 'OMN', 'QAT', 'JOR', 'SYR', 'LBN', 'KWT', 'BHR', 'TUN']
const ne = JSON.parse(readFileSync('data/fontes/ne_10m_admin_1_states_provinces.geojson', 'utf8')).features
const porId = new Map(ne.filter((f) => f.properties.adm1_code).map((f) => [f.properties.adm1_code, f.properties]))
const nomes = JSON.parse(readFileSync('src/data/estadosAmericaNomes.json', 'utf8'))
const alvo = Object.keys(nomes).filter((id) => PAISES.includes(id.split('-')[0]))
const gn = new Map(alvo.map((id) => [String(porId.get(id)?.gn_id ?? ''), id]).filter(([g]) => g))
// GeoNames: nomes em português (preferidos) para os ids desses estados
const geo = new Map()
const rl = createInterface({ input: createReadStream(`${pasta}/alternateNamesV2.txt`, 'utf8'), crlfDelay: Infinity })
for await (const linha of rl) {
  const c = linha.split('\t')
  if (c[2] !== 'pt' || !gn.has(c[1])) continue
  const id = gn.get(c[1])
  if (!geo.has(id) || c[4] === '1') geo.set(id, c[3])
}
// Wikidata
const wd = new Map()
for (const b of JSON.parse(readFileSync(`${pasta}/p300.json`, 'utf8')).results.bindings) wd.set(b.code.value, b.nome.value)
const saida = []
for (const id of alvo) {
  const iso = porId.get(id)?.iso_3166_2
  const nosso = nomes[id].pt
  const g = geo.get(id)
  const w = iso ? wd.get(iso) : undefined
  // Três votos: nosso, GeoNames e Wikidata. Troca só se as duas fontes concordam entre si e com nada do nosso.
  let novo = nosso
  if (g && w && g === w && g !== nosso) novo = g
  saida.push({ id, iso, nosso, geonames: g ?? null, wikidata: w ?? null, novo })
}
writeFileSync(`${pasta}/comparacao-regiao.json`, JSON.stringify(saida, null, 1))
console.log('estados', saida.length, 'com GeoNames', saida.filter((s) => s.geonames).length, 'com Wikidata', saida.filter((s) => s.wikidata).length, 'trocas', saida.filter((s) => s.novo !== s.nosso).length)
