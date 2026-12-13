// Gera src/data/estadosAmerica.json: estados/províncias (Natural Earth 10m admin-1) dos países da América do Sul,
// Central e do Norte, sem o Caribe e sem os EUA (que já têm o modo próprio). Cada cidade (Natural Earth populated places)
// vai ao estado que a contém; ficam as 50 mais populosas de cada estado. Estados sem cidade são deixados de fora.
import { readFileSync, writeFileSync } from 'node:fs'
import { geoContains } from 'd3-geo'

const SRC = 'src/data/source'
const ler = (f) => JSON.parse(readFileSync(`${SRC}/${f}`, 'utf8'))
const estados = ler('ne_10m_admin_1_states_provinces.geojson').features
const cidades = ler('ne_10m_populated_places_simple.geojson').features.map((f) => f.properties)
const mundo = JSON.parse(readFileSync('src/data/world.json', 'utf8'))
const [cab, ...linhas] = readFileSync(`${SRC}/m49-iso.csv`, 'utf8').trim().split('\n')
const campos = cab.split(',')
const linhaCsv = (l) => {
  const v = l.match(/("[^"]*"|[^,]*)/g).filter((_, i) => i % 2 === 0).map((s) => s.replace(/"/g, ''))
  return Object.fromEntries(campos.map((c, i) => [c, v[i]]))
}
const caribe = new Set(linhas.map(linhaCsv).filter((o) => o['intermediate-region'] === 'Caribbean').map((o) => o['alpha-2']))

const paises = mundo.find((c) => c.continente === 'Américas').subregioes.flatMap((s) => s.paises).filter((p) => !caribe.has(p.alpha2) && p.alpha2 !== 'US')
const arredondar = (g) => JSON.parse(JSON.stringify(g, (k, v) => (typeof v === 'number' ? Math.round(v * 10000) / 10000 : v)))

const saida = { paises: {} }
for (const p of paises) {
  const dos = estados.filter((f) => f.properties.iso_a2 === p.alpha2)
  const cidadesPais = cidades.filter((c) => c.adm0_a3 === p.alpha3 && c.name && Number.isFinite(c.pop_max))
  const lista = []
  for (const e of dos) {
    const cs = cidadesPais
      .filter((c) => geoContains(e, [c.longitude, c.latitude]))
      .sort((a, b) => b.pop_max - a.pop_max)
      .slice(0, 50)
      .map((c) => ({ nome: c.name, lat: c.latitude, lon: c.longitude, pop: c.pop_max }))
    if (cs.length === 0) continue
    lista.push({ id: e.properties.adm1_code, nome: e.properties.name, cidades: cs, geo: arredondar({ type: 'Feature', geometry: e.geometry, properties: {} }) })
  }
  saida.paises[p.alpha2] = { nome: p.nome, estados: lista.sort((a, b) => a.nome.localeCompare(b.nome)) }
}
writeFileSync('src/data/estadosAmerica.json', JSON.stringify(saida) + '\n')
const total = Object.values(saida.paises).reduce((n, p) => n + p.estados.length, 0)
console.log('países:', Object.keys(saida.paises).length, '| estados com cidades:', total)
