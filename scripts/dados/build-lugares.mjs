// Lugares do quiz de mapa (lagos, cordilheiras, penínsulas, golfos e baías, ilhas por região).
// Fonte: Natural Earth (10m regions, 10m lakes, 50m marine), v5.1.2, domínio público. Gera src/data/lugares.json.
import { readFileSync, writeFileSync } from 'node:fs'
import { geoArea } from 'd3-geo'

const ler = (f) => JSON.parse(readFileSync(`data/fontes/${f}.geojson`, 'utf8')).features
const regioes = ler('ne_10m_geography_regions_polys')
const lagos = ler('ne_10m_lakes')
const marinhas = ler('ne_50m_geography_marine_polys')
const reg = (f) => f.properties.FEATURECLA
// Duas casas decimais (~1 km): o mini mapa não precisa de mais, e o arquivo fica pequeno.
const arredonda = (g) => JSON.parse(JSON.stringify(g), (k, v) => (typeof v === 'number' ? +v.toFixed(2) : v))
const lim = (s) => (typeof s === 'string' ? s.replace(/\s+/g, ' ').trim() : s)
const nomes = (p, base) => ({ pt: lim(p[`NAME_PT`] ?? base), en: lim(p.NAME_EN ?? base), es: lim(p.NAME_ES ?? base) })
const item = (id, f, base) => ({ id, ...nomes(f.properties, base), geometry: arredonda(f.geometry) })
const ilhas = (sub) => regioes.filter((f) => /Island/.test(reg(f)) && reg(f) !== 'Island group' && sub.test(f.properties.SUBREGION ?? ''))

const saida = {
  lagos: lagos.filter((f) => f.properties.name && f.geometry.type !== 'Point').map((f, i) => item(`lago-${i}`, f, f.properties.name)),
  cordilheiras: regioes.filter((f) => reg(f) === 'Range/mtn').map((f, i) => item(`cord-${i}`, f, f.properties.NAME)),
  penisulas: regioes.filter((f) => /Pen|Peninsula/.test(reg(f))).map((f, i) => item(`pen-${i}`, f, f.properties.NAME)),
  golfos: marinhas.filter((f) => /^(gulf|bay)$/.test(f.properties.featurecla)).map((f, i) => ({ id: `gol-${i}`, pt: f.properties.name, en: f.properties.name, es: f.properties.name, geometry: arredonda(f.geometry) })),
  ilhasCaribe: ilhas(/^West Indies$/).map((f, i) => item(`car-${i}`, f, f.properties.NAME)),
  ilhasPacifico: ilhas(/Polynesia|Micronesia/).map((f, i) => item(`pac-${i}`, f, f.properties.NAME)),
  ilhasIndonesia: ilhas(/Malay Archipelago/).map((f, i) => item(`ind-${i}`, f, f.properties.NAME)),
}
for (const [k, v] of Object.entries(saida)) {
  // Polígono sem área ou feature sem nome não entra.
  saida[k] = v.filter((x) => x.pt && geoArea({ type: 'Feature', properties: {}, geometry: x.geometry }) > 0)
}
writeFileSync('src/data/lugares.json', JSON.stringify(saida) + '\n')
console.log(Object.entries(saida).map(([k, v]) => `${k}:${v.length}`).join(' '))
