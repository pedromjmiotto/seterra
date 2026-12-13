// Gera src/data/source/geonames-extra.txt: cidades que completam as 50 de cada estado, tiradas dos arquivos completos
// por país do GeoNames (CC BY 4.0), que trazem os povoados pequenos que o cities500 não tem.
// uso: node scripts/build-cidades-extra.mjs <pasta dos XX.zip>  (https://download.geonames.org/export/dump/XX.zip)
// Ordem: população, sede administrativa, quantidade de nomes alternativos (quando não há população).
import { spawn } from 'node:child_process'
import { existsSync, readFileSync, readdirSync, writeFileSync } from 'node:fs'
import { createInterface } from 'node:readline'
import { geoBounds, geoContains } from 'd3-geo'

// Igual à de build-estados-america.mjs: nome repetido com outra grafia não ocupa vaga.
const chaveNome = (s) => s.normalize('NFD').replace(/\p{M}/gu, '').toLowerCase().replace(/\bsaint\b/g, 'st').replace(/\bfort\b/g, 'ft').replace(/[^\p{L}\p{N}]/gu, '')
const latino = (s) => !/[^\p{Script=Latin}\p{Script=Common}\p{Script=Inherited}]/u.test(s)
const pasta = process.argv[2]
const TOP = 50
const TIPOS = new Set(['PPL', 'PPLA', 'PPLA2', 'PPLA3', 'PPLA4', 'PPLA5', 'PPLC', 'PPLG', 'PPLL', 'PPLF', 'PPLR', 'PPLS'])
const ler = (f) => JSON.parse(readFileSync(f, 'utf8'))

// Os arquivos lidos já podem ter as cidades de uma rodada anterior: elas não contam.
const antes = new Set(['geonames-extra.txt', 'osm-extra.txt'].map((a) => `src/data/source/${a}`).filter(existsSync).flatMap((a) => readFileSync(a, 'utf8').split(/\r?\n/).map((l) => l.split('\t').slice(0, 2).join('\t'))))
const originais = (id, cidades) => cidades.filter((c) => !antes.has(`${id}\t${c.nome}`))

// Unidades com menos de 50 cidades vindas das fontes principais, por país.
const faltando = new Map()
const juntar = (pais, u) => faltando.set(pais, [...(faltando.get(pais) ?? []), u])
for (const arq of readdirSync('src/data/estadosAmerica')) {
  for (const e of ler(`src/data/estadosAmerica/${arq}`).estados) {
    const cs = originais(e.id, e.cidades)
    if (cs.length < TOP) juntar(arq.slice(0, 2), { id: e.id, geo: e.geo, nomes: new Set(cs.map((c) => chaveNome(c.nome))), falta: TOP - cs.length })
  }
}
const nordeste = ler('src/data/source/ne_10m_admin_1_states_provinces.geojson').features
for (const arq of readdirSync('src/data/cities')) {
  const e = ler(`src/data/cities/${arq}`)
  const cs = originais(e.fips, e.cidades)
  if (cs.length >= TOP) continue
  const geo = nordeste.find((f) => f.properties.iso_a2 === 'US' && f.properties.name === e.estado)
  if (!geo) throw new Error('sem polígono: ' + e.estado)
  juntar('US', { id: e.fips, geo, nomes: new Set(cs.map((c) => chaveNome(c.nome))), falta: TOP - cs.length })
}

if (process.argv[3] === '--paises') {
  console.log([...faltando.keys()].join(' '))
  process.exit()
}

const saida = []
const semArquivo = []
const curtas = []
for (const [pais, unidades] of faltando) {
  const zip = `${pasta}/${pais}.zip`
  if (!existsSync(zip)) { semArquivo.push(pais); continue }
  for (const u of unidades) u.caixa = geoBounds(u.geo)
  const lugares = []
  const proc = spawn('unzip', ['-p', zip, `${pais}.txt`])
  for await (const linha of createInterface({ input: proc.stdout })) {
    const c = linha.split('\t')
    if (c[6] !== 'P' || !TIPOS.has(c[7]) || !c[1]) continue
    const nomeLatino = latino(c[1]) ? c[1] : c[2]
    if (!chaveNome(nomeLatino)) continue
    lugares.push([nomeLatino.replace(/\t/g, ' '), Number(c[4]), Number(c[5]), Number(c[14]) || 0, c[7].startsWith('PPLA') || c[7] === 'PPLC' ? 1 : 0, c[3] ? c[3].split(',').length : 0])
  }
  lugares.sort((a, b) => b[3] - a[3] || b[4] - a[4] || b[5] - a[5] || a[0].localeCompare(b[0]))
  for (const u of unidades) {
    const [[oeste, sul], [leste, norte]] = u.caixa
    // Caixa que cruza a linha de data vem com oeste > leste.
    const naCaixa = (lon, lat) => lat >= sul && lat <= norte && (oeste <= leste ? lon >= oeste && lon <= leste : lon >= oeste || lon <= leste)
    let falta = u.falta
    for (const [nome, lat, lon, pop] of lugares) {
      if (!falta) break
      if (u.nomes.has(chaveNome(nome)) || !naCaixa(lon, lat) || !geoContains(u.geo, [lon, lat])) continue
      u.nomes.add(chaveNome(nome))
      saida.push([u.id, nome, lat, lon, pop].join('\t'))
      falta--
    }
    if (falta) curtas.push(`${u.id} ${TOP - falta}`)
  }
}
writeFileSync('src/data/source/geonames-extra.txt', saida.join('\n') + '\n')
console.log('cidades acrescentadas:', saida.length, '| países sem arquivo:', semArquivo.join(' ') || 'nenhum')
console.log('unidades que continuam abaixo de 50:', curtas.length)
console.log(curtas.join(', '))
