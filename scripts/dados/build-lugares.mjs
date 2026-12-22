// Lugares do quiz de mapa (lagos, cordilheiras, penínsulas, golfos e baías, ilhas por região).
// Fonte: Natural Earth (10m regions, 10m lakes, 50m marine), v5.1.2, domínio público. Gera src/data/lugares.json e src/data/fisica.json.
import { readFileSync, writeFileSync } from 'node:fs'
import { geoArea, geoContains } from 'd3-geo'

const ler = (f) => JSON.parse(readFileSync(`data/fontes/${f}.geojson`, 'utf8')).features
const regioes = ler('ne_10m_geography_regions_polys')
const lagos = ler('ne_10m_lakes')
const marinhas = ler('ne_50m_geography_marine_polys')
const reg = (f) => f.properties.FEATURECLA
// Duas casas decimais (~1 km): o mini mapa não precisa de mais, e o arquivo fica pequeno.
const arredonda = (g) => JSON.parse(JSON.stringify(g), (k, v) => (typeof v === 'number' ? +v.toFixed(2) : v))
// O arredondamento pode virar um pedaço minúsculo do avesso, e aí o mapa pinta o mundo inteiro: esse pedaço sai.
const semAvesso = (g) => (g.type === 'MultiPolygon' ? { ...g, coordinates: g.coordinates.filter((c) => geoArea({ type: 'Polygon', coordinates: c }) < 2 * Math.PI) } : g)
const lim = (s) => { const n = s.replace(/\s+/g, ' ').trim(); return /^d[aeo]s? /.test(n) ? n : n && n[0].toUpperCase() + n.slice(1) }
// O campo é NAME_PT nas regiões e name_pt nos lagos e mares. Sem nome no idioma, o app usa o inglês; por isso os outros só entram se diferem dele.
// O indonésio fica em nomeId: o código do idioma (id) é também o identificador do lugar.
const nomes = (p, base) => {
  const n = (l) => lim(p[`NAME_${l}`] || p[`name_${l.toLowerCase()}`] || base)
  const en = n('EN')
  const outros = ['FR', 'DE', 'IT', 'NL', 'PL', 'SV', 'HU', 'ID'].filter((l) => p[`NAME_${l}`] || p[`name_${l.toLowerCase()}`]).map((l) => [l === 'ID' ? 'nomeId' : l.toLowerCase(), n(l)])
  return { pt: n('PT'), en, es: n('ES'), ...Object.fromEntries(outros.filter(([, v]) => v !== en)) }
}
const item = (id, f, base) => ({ id, ...nomes(f.properties, base), geometry: semAvesso(arredonda(f.geometry)) })
const ilhas = (sub) => regioes.filter((f) => /Island/.test(reg(f)) && reg(f) !== 'Island group' && sub.test(f.properties.SUBREGION ?? ''))

// A fonte chama de "arquipélago malaio" as ilhas da Indonésia e as das Filipinas: ficam as que têm terra da Indonésia.
const indonesia = ler('ne_10m_admin_0_countries').find((f) => f.properties.ADM0_A3 === 'IDN')
const daIndonesia = (x) => x.geometry.coordinates.flat(x.geometry.type === 'MultiPolygon' ? 2 : 1).some((p) => geoContains(indonesia, p))

// Só os lagos mais conhecidos (scalerank até 4 na fonte), uma vez cada. Baías, canais e rios que a fonte põe junto dos lagos ficam de fora.
// Lake Pskov também: a fonte o chama de "Lago Peipus" em português, nome do lago vizinho.
const vistos = new Set()
const lagosDoQuiz = lagos.filter((f) => {
  const { name, name_en, scalerank } = f.properties
  const chave = name_en || name
  if (!name || scalerank > 4 || f.geometry.type === 'Point' || /\b(Bay|Channel|River|Pskov)\b/.test(name) || vistos.has(chave)) return false
  vistos.add(chave)
  return true
})

const saida = {
  lagos: lagosDoQuiz.map((f, i) => item(`lago-${i}`, f, f.properties.name)),
  cordilheiras: regioes.filter((f) => reg(f) === 'Range/mtn').map((f, i) => item(`cord-${i}`, f, f.properties.NAME)),
  penisulas: regioes.filter((f) => /Pen|Peninsula/.test(reg(f))).map((f, i) => item(`pen-${i}`, f, f.properties.NAME)),
  golfos: marinhas.filter((f) => /^(gulf|bay)$/.test(f.properties.featurecla)).map((f, i) => item(`gol-${i}`, f, f.properties.name)),
  ilhasCaribe: ilhas(/^West Indies$/).map((f, i) => item(`car-${i}`, f, f.properties.NAME)),
  ilhasPacifico: ilhas(/Polynesia|Micronesia/).map((f, i) => item(`pac-${i}`, f, f.properties.NAME)),
  ilhasIndonesia: ilhas(/Malay Archipelago/).map((f, i) => item(`ind-${i}`, f, f.properties.NAME)).filter(daIndonesia),
}
for (const [k, v] of Object.entries(saida)) {
  // Polígono sem área ou feature sem nome não entra.
  saida[k] = v.filter((x) => x.pt && geoArea({ type: 'Feature', properties: {}, geometry: x.geometry }) > 0)
}
writeFileSync('src/data/lugares.json', JSON.stringify(saida) + '\n')
console.log(Object.entries(saida).map(([k, v]) => `${k}:${v.length}`).join(' '))

// Montanhas, desertos, oceanos e mares mais conhecidos, um por nome, só com nome em português na fonte.
function grupo(features, filtro, n) {
  const vistos = new Set()
  return features.flatMap((f) => {
    const p = Object.fromEntries(Object.entries(f.properties).map(([k, v]) => [k.toLowerCase(), v]))
    if (!filtro(p) || !p.name_pt || !p.name_en || !p.name_es || vistos.has(p.name_pt)) return []
    vistos.add(p.name_pt)
    return [item(`${n}-${vistos.size}`, f, p.name_en)]
  })
}
// A fonte marca o Punjab (região agrícola) e a Caatinga (bioma) como deserto; não são.
const NAO_DESERTO = new Set(['Punjab', 'Caatinga'])
const fisica = {
  montanhas: grupo(regioes, (p) => p.featurecla === 'Range/mtn' && p.scalerank <= 3, 'm'),
  desertos: grupo(regioes, (p) => p.featurecla === 'Desert' && p.scalerank <= 4 && !NAO_DESERTO.has(p.name_en), 'd'),
  // Golfos e baías têm quiz próprio; estreitos e canais não são mar nem oceano.
  mares: grupo(marinhas, (p) => p.scalerank <= 3 && /^(ocean|sea)$/.test(p.featurecla), 'o'),
}
writeFileSync('src/data/fisica.json', JSON.stringify(fisica) + '\n')
console.log(Object.entries(fisica).map(([k, v]) => `${k}:${v.length}`).join(' '))
