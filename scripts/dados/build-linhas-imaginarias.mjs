// Países com terra cortada pelas linhas imaginárias, calculados nos contornos do Natural Earth (10m, domínio público).
// Sai em src/data/linhasImaginarias.json. Uso: node scripts/dados/build-linhas-imaginarias.mjs
import { readFileSync, writeFileSync } from 'node:fs'
const ler = (f) => JSON.parse(readFileSync(f, 'utf8'))
const fontes = 'data/fontes'
const app = ler('src/data/world.json').flatMap((c) => c.subregioes.flatMap((s) => s.paises.map((p) => p.alpha2)))
const codigo = (p) => (p.ISO_A2_EH !== '-99' ? p.ISO_A2_EH : p.ISO_A2 !== '-99' ? p.ISO_A2 : { Kosovo: 'XK' }[p.ADMIN])

// Obliquidade da Terra: 23° 26' 10".
const TROPICO = 23.436
const linhas = { equador: [1, 0], cancer: [1, TROPICO], capricornio: [1, -TROPICO], greenwich: [0, 0] }
const saida = Object.fromEntries(Object.keys(linhas).map((l) => [l, []]))
for (const f of ler(`${fontes}/ne_10m_admin_0_countries.geojson`).features) {
  const a = codigo(f.properties)
  if (!app.includes(a)) continue
  const partes = f.geometry.type === 'Polygon' ? [f.geometry.coordinates] : f.geometry.coordinates
  for (const [linha, [eixo, valor]] of Object.entries(linhas)) {
    const corta = partes.some(([anel]) => anel.some((p) => p[eixo] > valor) && anel.some((p) => p[eixo] < valor))
    if (corta && !saida[linha].includes(a)) saida[linha].push(a)
  }
}
for (const l of Object.values(saida)) l.sort()
writeFileSync('src/data/linhasImaginarias.json', JSON.stringify(saida) + '\n')
console.log(saida)
