// Gera src/data/vizinhosAlvo.json: vizinhos (fronteira terrestre) de BR, CN, RU, IN, DE.
// Fonte: src/data/source/countries.json (mledoze/restcountries, ODbL), campo "borders" (ISO3), convertido para cca2.
import { readFileSync, writeFileSync } from 'node:fs'
const paises = JSON.parse(readFileSync('src/data/source/countries.json', 'utf8'))
const ALVOS = ['BR', 'CN', 'RU', 'IN', 'DE']
const saida = {}
for (const cca2 of ALVOS) {
  const p = paises.find((x) => x.cca2 === cca2)
  if (!p) throw new Error(`faltando ${cca2}`)
  saida[cca2] = p.borders.map((b) => { const v = paises.find((x) => x.cca3 === b); if (!v) throw new Error(`sem ${b}`); return v.cca2 }).sort()
}
writeFileSync('src/data/vizinhosAlvo.json', JSON.stringify(saida, null, 1) + '\n')
console.log(Object.fromEntries(ALVOS.map((k) => [k, saida[k].length])))
