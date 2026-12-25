// Contorno detalhado dos países pequenos, só para o quiz "Contorno do país": no 50m, Barbados tem 9 pontos e Malta, 16.
// Fonte: ne_10m_admin_0_countries (Natural Earth 10m, v5.1.2). Gera src/data/contornos.json.
import { readFileSync, writeFileSync } from 'node:fs'
import { geoArea, geoBounds } from 'd3-geo'
import countries from 'i18n-iso-countries'
import { feature } from 'topojson-client'

// Fora: países cujo desenho no jogo segue uma escolha sobre território disputado (docs/dados), e não o arquivo puro.
const FORA = ['CY', 'PS', 'IL', 'EH', 'XK']
const POUCOS = 110
const paises = new Set(JSON.parse(readFileSync('src/data/fontes/countries.json', 'utf8')).filter((p) => p.unMember || p.cca2 === 'TW' || p.cca2 === 'VA').map((p) => p.cca2))
const partes = (g) => (g.type === 'Polygon' ? [g.coordinates] : g.coordinates)
const pontos = (g) => partes(g).flat(2).length
const topo = JSON.parse(readFileSync('node_modules/world-atlas/countries-50m.json', 'utf8'))
// Ilhas Ashmore usam o mesmo código da Austrália: vale o desenho com mais pontos.
const simples = new Map(feature(topo, topo.objects.countries).features.sort((a, b) => pontos(a.geometry) - pontos(b.geometry)).map((f) => [countries.numericToAlpha2(String(f.id).padStart(3, '0')), f.geometry]))

const saida = {}
for (const f of JSON.parse(readFileSync('data/fontes/ne_10m_admin_0_countries.geojson', 'utf8')).features) {
  const id = f.properties.ISO_A2_EH
  if (!paises.has(id) || FORA.includes(id) || !simples.has(id) || pontos(simples.get(id)) >= POUCOS) continue
  const [[x0, y0], [x1, y1]] = geoBounds(f)
  // Casas decimais pelo tamanho do país: um passo de até 1/500 dele, menos que um pixel do desenho.
  const casas = Math.max(2, Math.ceil(-Math.log10(Math.max((x1 - x0 + 360) % 360, y1 - y0) / 500)))
  const anel = (r) => {
    const n = r.map((p) => p.map((v) => +v.toFixed(casas))).filter((p, i, a) => !i || p[0] !== a[i - 1][0] || p[1] !== a[i - 1][1])
    return n.length >= 4 ? n : r.map((p) => p.map((v) => +v.toFixed(4)))
  }
  const coordinates = partes(f.geometry)
    .map((p) => p.map(anel))
    // O d3 quer o anel no outro sentido: invertido, a área seria o resto do globo.
    .map((p) => (geoArea({ type: 'Polygon', coordinates: p }) > 2 * Math.PI ? p.map((r) => [...r].reverse()) : p))
  // Mesma quantidade ou menos pontos não melhora nada.
  if (coordinates.flat(2).length > pontos(simples.get(id))) saida[id] = { type: 'MultiPolygon', coordinates }
}
if (!saida.BB || !saida.MT || !saida.SC) throw new Error('faltou país pequeno')
writeFileSync('src/data/contornos.json', JSON.stringify(saida) + '\n')
console.log(Object.keys(saida).length, Object.keys(saida).sort().join(' '))
