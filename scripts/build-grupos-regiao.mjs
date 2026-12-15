// Gera src/data/gruposRegiao.json: grupo de 1 a 7 de cada país do mundo, para os treinos de bandeiras e capitais.
// Grupos: 1 América do Norte e Central, 2 América do Sul, 3 Caribe, 4 Europa, 5 Ásia, 6 Oceania, 7 África.
// Fontes: src/data/world.json (continente e sub-região do jogo) e src/data/source/m49-iso.csv (UN M49: intermediate-region, para separar o Caribe).
import { readFileSync, writeFileSync } from 'node:fs'

const mundo = JSON.parse(readFileSync('src/data/world.json', 'utf8'))
const [cab, ...linhas] = readFileSync('src/data/source/m49-iso.csv', 'utf8').trim().split('\n')
const campos = cab.split(',')
const intermediaria = new Map(
  linhas.map((l) => {
    const v = l.match(/("[^"]*"|[^,]*)/g).filter((_, i) => i % 2 === 0).map((s) => s.replace(/"/g, ''))
    const o = Object.fromEntries(campos.map((c, i) => [c, v[i]]))
    return [o['alpha-2'], o['intermediate-region']]
  }),
)

const grupoDe = (alpha2, continente, subregiao) => {
  if (continente === 'Américas') {
    if (subregiao === 'América do Sul') return 2
    if (intermediaria.get(alpha2) === 'Caribbean') return 3
    return 1
  }
  return { Europa: 4, Ásia: 5, Oceania: 6, África: 7 }[continente]
}

const saida = {}
for (const c of mundo) for (const s of c.subregioes) for (const p of s.paises) saida[p.alpha2] = grupoDe(p.alpha2, c.continente, s.nome)
writeFileSync('src/data/gruposRegiao.json', JSON.stringify(saida, null, 2) + '\n')

const contagem = {}
for (const g of Object.values(saida)) contagem[g] = (contagem[g] ?? 0) + 1
console.log('países:', Object.keys(saida).length, 'por grupo:', JSON.stringify(contagem))
