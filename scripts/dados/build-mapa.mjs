// Gera: src/data/enquadramentos.json (centro de cada sub-região, pelo dado) e
// src/data/semGeometria.json (países do escopo sem forma no countries-50m, com a capital).
import { readFileSync, writeFileSync } from 'node:fs'
import { feature } from 'topojson-client'
import { geoCentroid } from 'd3-geo'

const mundo = JSON.parse(readFileSync('src/data/world.json', 'utf8'))
const topo = JSON.parse(readFileSync('node_modules/world-atlas/countries-50m.json', 'utf8'))
const formas = feature(topo, topo.objects.countries).features
const comForma = new Set(formas.map((f) => String(f.id).padStart(3, '0')))

const paises = mundo.flatMap((c) => c.subregioes.flatMap((s) => s.paises.map((p) => ({ ...p, subregiao: s.nome }))))

const enquadramentos = {}
for (const c of mundo) {
  for (const s of c.subregioes) {
    const nums = new Set(s.paises.map((p) => p.numerico))
    const pedacos = formas.filter((f) => nums.has(String(f.id).padStart(3, '0')))
    // Um voto por país: Rússia não puxa o centro sozinha.
    const pontos = pedacos.map((f) => ({ type: 'Feature', properties: {}, geometry: { type: 'Point', coordinates: geoCentroid(f) } }))
    const [lon, lat] = geoCentroid({ type: 'FeatureCollection', features: pontos })
    enquadramentos[s.nome] = { centro: [Number(lon.toFixed(2)), Number(lat.toFixed(2))], paises: pedacos.length }
  }
}
for (const c of mundo) {
  const nums = new Set(c.subregioes.flatMap((s) => s.paises.map((p) => p.numerico)))
  const pontos = formas.filter((f) => nums.has(String(f.id).padStart(3, '0'))).map((f) => ({ type: 'Feature', properties: {}, geometry: { type: 'Point', coordinates: geoCentroid(f) } }))
  const [lon, lat] = geoCentroid({ type: 'FeatureCollection', features: pontos })
  enquadramentos[c.continente] = { centro: [Number(lon.toFixed(2)), Number(lat.toFixed(2))], paises: pontos.length }
}
// África e Europa no meio, por escolha do usuário (2026-12-26). Com 11°, a emenda cai no estreito de Bering: não corta o continente de ninguém.
enquadramentos['Mundo inteiro'] = { centro: [11, 0], paises: formas.length }
writeFileSync('src/data/enquadramentos.json', JSON.stringify(enquadramentos, null, 2) + '\n')

const semForma = paises
  .filter((p) => !comForma.has(p.numerico))
  .map((p) => ({
    alpha2: p.alpha2,
    alpha3: p.alpha3,
    nome: p.nome,
    subregiao: p.subregiao,
    capital: p.capitais[0] ? { nome: p.capitais[0].nome, nomePt: p.capitais[0].nomePt, lat: p.capitais[0].lat, lon: p.capitais[0].lon } : null,
  }))
writeFileSync('src/data/semGeometria.json', JSON.stringify(semForma, null, 2) + '\n')

console.log(`Países sem forma no countries-50m: ${semForma.length}`)
for (const p of semForma) console.log(`  ${p.alpha3} ${p.nome} — ${p.subregiao} — capital: ${p.capital ? p.capital.nomePt : 'inexistente (sem marcador)'}`)
