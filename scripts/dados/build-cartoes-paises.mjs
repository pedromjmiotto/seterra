// Gera src/data/cartoesPaises.json: nome em inglês, nome no idioma do próprio país e moedas de cada país.
// Fonte: src/data/fontes/countries.json (mledoze, ODbL). O nome da moeda no idioma da pessoa está em src/data/nomesMoedas.json.
import { readFileSync, writeFileSync } from 'node:fs'

const paises = JSON.parse(readFileSync('src/data/fontes/countries.json', 'utf8'))
const mundo = JSON.parse(readFileSync('src/data/world.json', 'utf8'))
const alpha2s = new Set(mundo.flatMap((c) => c.subregioes.flatMap((s) => s.paises.map((p) => p.alpha2))))

// Países com vários idiomas em que o primeiro da lista não é o mais usado: idioma escolhido entre os do próprio dado.
const IDIOMA_PRINCIPAL = { BO: 'spa', CH: 'gsw', NO: 'nob', PE: 'spa', PY: 'spa' }
// Moeda ausente na fonte: Wikidata (P38), consultado em 2026-12-13.
const MOEDAS_FALTANTES = { FM: { USD: { symbol: '$' } } }

const saida = {}
for (const p of paises) {
  if (!alpha2s.has(p.cca2)) continue
  // Nome nativo: o do primeiro idioma oficial listado no dado.
  const nativo = (p.name.native?.[IDIOMA_PRINCIPAL[p.cca2]] ?? Object.values(p.name.native ?? {})[0])?.common ?? p.name.common
  saida[p.cca2] = {
    en: p.name.common,
    nativo,
    moedas: Object.entries(MOEDAS_FALTANTES[p.cca2] ?? p.currencies ?? {}).map(([codigo, m]) => ({ codigo, simbolo: m.symbol ?? '' })),
  }
}
writeFileSync('src/data/cartoesPaises.json', JSON.stringify(saida, null, 1) + '\n')
console.log('países:', Object.keys(saida).length, '| sem moeda:', Object.entries(saida).filter(([, v]) => v.moedas.length === 0).map(([k]) => k).join(', '))
