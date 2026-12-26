// Estados que servem ao quiz "País do estado": de país com 10 milhões de habitantes ou mais, com nome que não se repete em outro país nem é nome de país, em nenhum idioma.
// Sai em src/data/estadosDoQuiz.json. Uso: node scripts/dados/build-estados-do-quiz.mjs
import { readFileSync, writeFileSync } from 'node:fs'
import countries from 'i18n-iso-countries'
const ler = (f) => JSON.parse(readFileSync(`src/data/${f}`, 'utf8'))
const NOMES = ler('estadosAmericaNomes.json')
const fichas = ler('fichasPaises.json')
const mundo = ler('world.json').flatMap((c) => c.subregioes.flatMap((s) => s.paises))
const doApp = new Set(mundo.map((p) => p.alpha2))
const paisDe = (id) => { const a3 = /^[A-Z]{3}/.exec(id)?.[0]; return a3 ? ({ SDS: 'SS', GAZ: 'PS', WEB: 'PS', SAH: 'EH' }[a3] ?? countries.alpha3ToAlpha2(a3)) : id.split('-')[0] }

// Fora, por disputa: Crimeia, Sebastopol, quatro regiões da Ucrânia, Caxemira, Arunachal Pradesh, Hatay e as três do Marrocos com terras do Saara Ocidental. Jerusalém e Taiwan também.
const DISPUTADO = ['RUS-283', 'RUS-5482', 'UKR-327', 'UKR-329', 'UKR-331', 'UKR-4827', 'IND-2431', 'IND-3299', 'PAK-1109', 'PAK-1111', 'TUR-2289', 'MAR-3456', 'MAR-3457', 'MAR-3469', 'ISR-3058']
// "Norte", "Southern", "Central": servem a qualquer país.
const GENERICO = /\b(north|south|east|west|cent(er|re|ral)|upper|lower|coast|capital|district)/i

const donos = new Map()
for (const p of Object.values(ler('nomesPaisesCldr.json'))) for (const n of Object.values(p)) donos.set(n, new Set(['pais']))
for (const p of mundo) donos.set(p.nome, new Set(['pais']))
for (const [id, nomes] of Object.entries(NOMES)) for (const n of Object.values(nomes)) donos.set(n, (donos.get(n) ?? new Set()).add(paisDe(id)))

const ids = Object.keys(NOMES).filter((id) => {
  const a = paisDe(id)
  return doApp.has(a) && a !== 'TW' && (fichas[a]?.populacao ?? 0) >= 1e7 && !DISPUTADO.includes(id) && !GENERICO.test(NOMES[id].en ?? '') && Object.values(NOMES[id]).every((n) => n && donos.get(n).size === 1)
})
writeFileSync('src/data/estadosDoQuiz.json', JSON.stringify(ids) + '\n')
console.log(ids.length, 'estados de', new Set(ids.map(paisDe)).size, 'países')
