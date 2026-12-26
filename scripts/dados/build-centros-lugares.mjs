// Centro de cada lugar dos quizzes de rios, relevo, mares, lagos e ilhas, para o app não medir todos ao abrir.
// Sai em src/data/centrosLugares.json. Rodar de novo quando um lugar mudar. Uso: node scripts/dados/build-centros-lugares.mjs
import { readFileSync, writeFileSync } from 'node:fs'
import { geoCentroid } from 'd3-geo'
const ler = (n) => JSON.parse(readFileSync(`src/data/${n}.json`, 'utf8'))
const { montanhas, desertos, mares } = ler('fisica')
const lugares = { rios: ler('rios'), montanhas, desertos, mares, ...ler('lugares'), ilhasCaribe: ler('ilhasCaribe'), ilhasPacifico: ler('ilhasPacifico'), ilhasGregas: ler('ilhasGregas') }
const centro = (g) => geoCentroid(typeof g === 'string' ? JSON.parse(g) : g).map((n) => Math.round(n * 100) / 100)
writeFileSync('src/data/centrosLugares.json', JSON.stringify(Object.fromEntries(Object.entries(lugares).map(([t, l]) => [t, Object.fromEntries(l.map((x) => [x.id, centro(x.geometry)]))]))) + '\n')
