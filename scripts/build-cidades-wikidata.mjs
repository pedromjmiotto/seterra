// Gera src/data/source/wikidata-extra.txt: completa as unidades ainda abaixo de 50 com povoações da Wikidata (CC0),
// começando pelas que têm menos cidades.
// uso: node scripts/build-cidades-wikidata.mjs <pasta de cache> [quantas unidades]  (uma resposta por unidade)
import { existsSync, mkdirSync, readFileSync, readdirSync, writeFileSync } from 'node:fs'
import { geoBounds, geoContains, geoDistance } from 'd3-geo'

const [pasta, limite] = process.argv.slice(2)
const TOP = 50
const SAIDA = 'src/data/source/wikidata-extra.txt'
const LATINO = /^[\p{Script=Latin}\p{M}\p{N}\p{P}\p{Zs}]+$/u
// Igual à de build-estados-america.mjs: nome repetido com outra grafia não ocupa vaga.
const chaveNome = (s) => s.normalize('NFD').replace(/\p{M}/gu, '').toLowerCase().replace(/\bsaint\b/g, 'st').replace(/\bfort\b/g, 'ft').replace(/[^\p{L}\p{N}]/gu, '')
mkdirSync(pasta, { recursive: true })

// O que veio daqui numa rodada anterior não conta.
const antes = new Set(existsSync(SAIDA) ? readFileSync(SAIDA, 'utf8').split(/\r?\n/).map((l) => l.split('\t').slice(0, 2).join('\t')) : [])
const unidades = readdirSync('src/data/estadosAmerica')
  .flatMap((arq) => JSON.parse(readFileSync(`src/data/estadosAmerica/${arq}`, 'utf8')).estados.map((e) => ({ ...e, pais: arq.slice(0, 2), cidades: e.cidades.filter((c) => !antes.has(`${e.id}\t${c.nome}`)) })))
  .filter((u) => u.cidades.length < TOP)
  .sort((a, b) => a.cidades.length - b.cidades.length || a.id.localeCompare(b.id))
  .slice(0, limite ? Number(limite) : undefined)

const espera = (ms) => new Promise((ok) => setTimeout(ok, ms))
async function consultar([[o, s], [l, n]]) {
  // Caixa que cruza a linha de data vira duas.
  const caixas = o <= l ? [[o, s, l, n]] : [[o, s, 180, n], [-180, s, l, n]]
  const achados = []
  for (const [oe, su, le, no] of caixas) {
    // Povoações (Q486972), sem as extintas e sem bairros (Q123705).
    const q = `SELECT ?i ?iLabel ?c (MAX(?p) AS ?pop) WHERE { SERVICE wikibase:box { ?i wdt:P625 ?c. bd:serviceParam wikibase:cornerWest "Point(${oe} ${su})"^^geo:wktLiteral. bd:serviceParam wikibase:cornerEast "Point(${le} ${no})"^^geo:wktLiteral. } ?i wdt:P31/wdt:P279* wd:Q486972. MINUS { ?i wdt:P576 [] } MINUS { ?i wdt:P31 wd:Q123705 } OPTIONAL { ?i wdt:P1082 ?p } SERVICE wikibase:label { bd:serviceParam wikibase:language "en,mul,es,pt,fr". } } GROUP BY ?i ?iLabel ?c LIMIT 20000`
    let linhas
    for (let t = 0; t < 4 && !linhas; t++) {
      await espera(t ? 20000 * t : 1500)
      try {
        const r = await fetch('https://query.wikidata.org/sparql?format=json&query=' + encodeURIComponent(q), { headers: { 'User-Agent': 'DataCheck/1.0 (local build)', Accept: 'application/sparql-results+json' } })
        if (!r.ok) { console.log('  http', r.status); continue }
        linhas = (await r.json()).results.bindings
      } catch (e) {
        console.log('  ', e.message.slice(0, 80))
      }
    }
    if (!linhas) return
    achados.push(...linhas)
  }
  return achados.map((b) => {
    const [, lon, lat] = b.c.value.match(/Point\(([-\d.eE]+) ([-\d.eE]+)\)/) ?? []
    return { nome: b.iLabel.value.replace(/\s+/g, ' ').trim(), lat: Number(lat), lon: Number(lon), pop: Math.round(Number(b.pop?.value ?? 0)) }
  })
}

const saida = []
const falharam = []
let n = 0
for (const u of unidades) {
  n++
  const cache = `${pasta}/${u.id.replace(/[^\w-]/g, '_')}.json`
  if (!existsSync(cache)) {
    const r = await consultar(geoBounds(u.geo))
    if (!r) { falharam.push(u.id); continue }
    writeFileSync(cache, JSON.stringify(r))
  }
  const lugares = JSON.parse(readFileSync(cache, 'utf8'))
    // Sem nome o serviço devolve o código Q…
    .filter((c) => c.nome && !/^Q\d+$/.test(c.nome) && LATINO.test(c.nome) && Number.isFinite(c.lat))
    .sort((a, b) => b.pop - a.pop || a.nome.localeCompare(b.nome))
  const nomes = new Set(u.cidades.map((c) => chaveNome(c.nome)))
  const postas = [...u.cidades]
  for (const c of lugares) {
    if (postas.length >= TOP) break
    // Mesmo lugar com outra grafia: a menos de 1 km de um já listado.
    if (nomes.has(chaveNome(c.nome)) || !geoContains(u.geo, [c.lon, c.lat]) || postas.some((x) => geoDistance([x.lon, x.lat], [c.lon, c.lat]) * 6371 < 1)) continue
    nomes.add(chaveNome(c.nome))
    postas.push(c)
    saida.push([u.id, c.nome, c.lat, c.lon, c.pop].join('\t'))
  }
  console.log(n, '/', unidades.length, u.pais, u.nome, u.cidades.length, '->', postas.length)
}
writeFileSync(SAIDA, saida.join('\n') + '\n')
console.log('acrescentadas:', saida.length, '| unidades que falharam:', falharam.length)
