// Gera src/data/cidadesAmerica.json: as 50 cidades mais populosas de cada país da América do Sul, Central e do Norte
// (sem o Caribe), a partir da Natural Earth (populated places 10m, domínio público). Ordem: população (pop_max).
import { readFileSync, writeFileSync } from 'node:fs'

const SRC = 'src/data/source'
const ne = JSON.parse(readFileSync(`${SRC}/ne_10m_populated_places_simple.geojson`, 'utf8')).features.map((f) => f.properties)
const mundo = JSON.parse(readFileSync('src/data/world.json', 'utf8'))
const [cab, ...linhas] = readFileSync(`${SRC}/m49-iso.csv`, 'utf8').trim().split('\n')
const campos = cab.split(',')
const caribe = new Set(
  linhas.map((l) => Object.fromEntries(campos.map((c, i) => [c, (l.match(/("[^"]*"|[^,]*)/g).filter((_, j) => j % 2 === 0)[i] ?? '').replace(/"/g, '')]))).filter((o) => o['intermediate-region'] === 'Caribbean').map((o) => o['alpha-2']),
)

const americanos = mundo.find((c) => c.continente === 'Américas').subregioes.flatMap((s) => s.paises).filter((p) => !caribe.has(p.alpha2))
const paises = {}
for (const p of americanos) {
  const cidades = ne
    .filter((c) => c.adm0_a3 === p.alpha3 && c.name && Number.isFinite(c.pop_max))
    .sort((a, b) => b.pop_max - a.pop_max)
    .slice(0, 50)
    .map((c) => ({ nome: c.name, lat: c.latitude, lon: c.longitude, pop: c.pop_max }))
  paises[p.alpha2] = { nome: p.nome, cidades }
}
writeFileSync(
  'src/data/cidadesAmerica.json',
  JSON.stringify({ fonte: 'Natural Earth 10m populated places (domínio público), gerado por scripts/build-cidades-america.mjs', paises }, null, 1) + '\n',
)
console.log('países:', Object.keys(paises).length, '| com menos de 50 cidades:', Object.values(paises).filter((p) => p.cidades.length < 50).map((p) => p.nome + ' ' + p.cidades.length).join(', '))
