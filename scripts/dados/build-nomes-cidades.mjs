// Gera src/data/nomesCidades.json: nome em pt, en e es das cidades cujo nome original no GeoNames não usa alfabeto latino.
// Fontes: dump por país (XX.zip) e nomes alternativos por idioma (alternatenames/XX.zip), CC BY 4.0.
// uso: node scripts/dados/build-nomes-cidades.mjs <pasta dos XX.zip> <pasta dos alternatenames>
import { execFileSync } from 'node:child_process'
import { readFileSync, writeFileSync } from 'node:fs'

const [dumps, alternativos] = process.argv.slice(2)
const latino = (s) => !/[^\p{Script=Latin}\p{Script=Common}\p{Script=Inherited}]/u.test(s)
const linhas = (zip, arq) => execFileSync('unzip', ['-p', zip, arq], { maxBuffer: 1 << 30 }).toString('utf8').split('\n').map((l) => l.split('\t'))
const perto = (a, b) => Math.abs(a - b) < 0.0002

const saida = {}
for (const pais of ['AE', 'BY', 'CN', 'DZ', 'MA', 'MK', 'RU', 'YE']) {
  const originais = new Map()
  for (const c of linhas(`${dumps}/${pais}.zip`, `${pais}.txt`))
    if (c[6] === 'P' && c[1] && !latino(c[1])) originais.set(c[2], [...(originais.get(c[2]) ?? []), { gid: c[0], lat: Number(c[4]), lon: Number(c[5]) }])
  const usados = new Map()
  for (const e of JSON.parse(readFileSync(`src/data/estadosAmerica/${pais}.json`, 'utf8')).estados)
    for (const c of e.cidades) {
      const o = originais.get(c.nome)?.find((x) => perto(x.lat, c.lat) && perto(x.lon, c.lon))
      if (o) usados.set(o.gid, `${e.id}:${c.nome}`)
    }
  // Por idioma: o preferido; senão o primeiro atual (nem coloquial nem histórico).
  const nota = new Map()
  for (const [, gid, idioma, nome, preferido, , coloquial, historico] of linhas(`${alternativos}/${pais}.zip`, `${pais}.txt`)) {
    const chave = usados.get(gid)
    if (!chave || !['pt', 'en', 'es'].includes(idioma) || coloquial === '1' || historico?.trim() === '1' || !latino(nome)) continue
    const n = preferido === '1' ? 2 : 1
    if (n <= (nota.get(`${chave}|${idioma}`) ?? 0)) continue
    nota.set(`${chave}|${idioma}`, n)
    saida[chave] = { ...saida[chave], [idioma]: nome }
  }
  console.log(pais, 'cidades:', usados.size)
}
writeFileSync('src/data/nomesCidades.json', JSON.stringify(saida) + '\n')
console.log('com nome em algum idioma:', Object.keys(saida).length, JSON.stringify(Object.entries(saida).slice(0, 8)))
