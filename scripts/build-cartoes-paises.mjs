// Gera src/data/cartoesPaises.json: nome em inglês, nome no idioma do próprio país e moedas de cada país.
// Fonte: src/data/source/countries.json (mledoze, ODbL). O nome da moeda no idioma da pessoa vem do Intl (navegador).
import { readFileSync, writeFileSync } from 'node:fs'

const paises = JSON.parse(readFileSync('src/data/source/countries.json', 'utf8'))
const mundo = JSON.parse(readFileSync('src/data/world.json', 'utf8'))
const alpha2s = new Set(mundo.flatMap((c) => c.subregioes.flatMap((s) => s.paises.map((p) => p.alpha2))))

const saida = {}
for (const p of paises) {
  if (!alpha2s.has(p.cca2)) continue
  // Nome nativo: o do primeiro idioma oficial listado no dado.
  const nativo = Object.values(p.name.native ?? {})[0]?.common ?? p.name.common
  saida[p.cca2] = {
    en: p.name.common,
    nativo,
    moedas: Object.entries(p.currencies ?? {}).map(([codigo, m]) => ({ codigo, simbolo: m.symbol ?? '' })),
  }
}
writeFileSync('src/data/cartoesPaises.json', JSON.stringify(saida, null, 1) + '\n')
console.log('países:', Object.keys(saida).length, '| sem moeda:', Object.entries(saida).filter(([, v]) => v.moedas.length === 0).map(([k]) => k).join(', '))
