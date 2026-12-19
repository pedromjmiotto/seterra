// Acrescenta às capitais (src/data/capitaisIdiomas.json) e aos nomes de estados da América
// (src/data/estadosAmericaNomes.json) os nomes nos idiomas novos. Fonte: Wikidata (CC0), consultada agora.
// Estados: primeiro o campo name_xx da Natural Earth (domínio público), depois o rótulo do item Wikidata (wikidataid).
// Sem rótulo na fonte, a língua fica de fora e o app usa inglês (porIdioma).
// Uso: node scripts/dados/build-nomes-idiomas.mjs
import { existsSync, readFileSync, writeFileSync } from 'node:fs'

const LANGS = ['fr', 'de', 'it', 'nl', 'pl', 'ro', 'cs', 'sv', 'hu', 'id', 'sw', 'ha', 'yo', 'az', 'uz', 'fil']
// Filipino (fil) não é aceito pelo wbgetentities; o Tagalog (tl) é a mesma língua padrão.
const CODIGO_WD = { fil: "tl" }
const UA = { 'User-Agent': 'PeTerraBuild/1.0 (build script; offline data generation)' }
const SRC = 'data/fontes'
const pausa = (ms) => new Promise((r) => setTimeout(r, ms))

async function getJson(url) {
  for (let t = 0; t < 8; t++) {
    const r = await fetch(url, { headers: UA })
    if (r.ok) return r.json()
    // Wikidata limita as consultas (429): espera mais a cada tentativa.
    await pausa(10000 * (t + 1))
  }
  throw new Error(`falha em ${url}`)
}

// Rótulos de itens Wikidata em todas as línguas novas, em lotes de 50.
// Cache em data/fontes: uma execução que falha no meio não refaz os lotes já baixados.
const CACHE = `${SRC}/wikidata-idiomas-rotulos.json`
async function rotulos(ids) {
  const mapa = new Map(existsSync(CACHE) ? Object.entries(JSON.parse(readFileSync(CACHE, 'utf8'))) : [])
  const unicos = [...new Set(ids)].filter((id) => !mapa.has(id))
  for (let i = 0; i < unicos.length; i += 50) {
    const lote = unicos.slice(i, i + 50).join('|')
    const url = `https://www.wikidata.org/w/api.php?action=wbgetentities&ids=${lote}&props=labels&languages=${LANGS.map((c) => CODIGO_WD[c] ?? c).join('|')}&format=json`
    const dados = await getJson(url)
    for (const [id, e] of Object.entries(dados.entities ?? {})) {
      const l = {}
      for (const code of LANGS) {
        const r = e.labels?.[CODIGO_WD[code] ?? code]
        if (r) l[code] = r.value
      }
      mapa.set(id, l)
    }
    writeFileSync(CACHE, JSON.stringify(Object.fromEntries(mapa)))
    await pausa(3000)
  }
  return mapa
}

// Capitais: P36 (capital) de cada país com código ISO 3166-1 (P297).
// Só capitais atuais: sem data de fim (P582) e sem rank deprecated.
const sparql = `SELECT ?iso ?cap WHERE { ?c wdt:P297 ?iso ; p:P36 ?st . ?st ps:P36 ?cap . FILTER NOT EXISTS { ?st pq:P582 ?fim } FILTER NOT EXISTS { ?st wikibase:rank wikibase:DeprecatedRank } }`
const sq = await getJson(`https://query.wikidata.org/sparql?format=json&query=${encodeURIComponent(sparql)}`)
const capitaisPorPais = new Map()
for (const b of sq.results.bindings) {
  const iso = b.iso.value
  const id = b.cap.value.split('/').pop()
  // Um país tem a mesma capital em várias declarações do P36: cada item entra uma vez.
  capitaisPorPais.set(iso, [...new Set([...(capitaisPorPais.get(iso) ?? []), id])])
}
const rotCap = await rotulos([...capitaisPorPais.values()].flat())

const capitais = JSON.parse(readFileSync('src/data/capitaisIdiomas.json', 'utf8'))
let capOk = 0
for (const [iso, ids] of capitaisPorPais) {
  if (!capitais[iso]) continue
  for (const code of LANGS) {
    // Rótulos de desambiguação ("La Paz, Bolivia") viram só o nome da cidade.
    const nomes = ids.map((id) => rotCap.get(id)?.[code]?.split(', ')[0])
    // Só entra se todas têm nome e a quantidade é a da lista em inglês (o Wikidata lista capitais extras, como Colombo).
    if (nomes.every(Boolean) && nomes.length === capitais[iso].en.length) {
      capitais[iso][code] = nomes
      capOk++
    }
  }
}
writeFileSync('src/data/capitaisIdiomas.json', JSON.stringify(capitais, null, 2) + '\n')

// Estados da América: NE admin-1 (campo wikidataid e name_xx).
const ne = JSON.parse(readFileSync(`${SRC}/ne_10m_admin_1_states_provinces.geojson`, 'utf8')).features
const porCodigo = new Map(ne.map((f) => [f.properties.adm1_code, f.properties]))
const estados = JSON.parse(readFileSync('src/data/estadosAmericaNomes.json', 'utf8'))
const rotEst = await rotulos(Object.keys(estados).map((id) => porCodigo.get(id)?.wikidataid).filter(Boolean))
let estOk = 0
for (const id of Object.keys(estados)) {
  const p = porCodigo.get(id)
  if (!p) continue
  const wd = rotEst.get(p.wikidataid) ?? {}
  for (const code of LANGS) {
    const nome = p[`name_${code}`] || wd[code]
    if (nome) {
      estados[id][code] = nome
      estOk++
    }
  }
}
writeFileSync('src/data/estadosAmericaNomes.json', JSON.stringify(estados) + '\n')
console.log(`capitais: ${capOk} nomes; estados: ${estOk} nomes`)

// Capitais dos estados (src/data/capitaisEstados.json): a capital é o P36 do item do estado (Wikidata),
// só quando há uma capital atual, como no quiz (scripts/dados/build-capitais-estados.mjs). Chave: id NE ou FIPS (EUA).
const CACHE_CLAIMS = `${SRC}/wikidata-idiomas-p36.json`
const porFips = new Map(ne.filter((f) => f.properties.fips).map((f) => [f.properties.fips, f.properties]))
const capEst = JSON.parse(readFileSync('src/data/capitaisEstados.json', 'utf8'))
const wdPorChave = new Map(Object.keys(capEst).map((k) => [k, (porCodigo.get(k) ?? porFips.get(k))?.wikidataid]).filter(([, wd]) => wd))
const claims = new Map(existsSync(CACHE_CLAIMS) ? Object.entries(JSON.parse(readFileSync(CACHE_CLAIMS, 'utf8'))) : [])
const faltam = [...new Set(wdPorChave.values())].filter((id) => !claims.has(id))
for (let i = 0; i < faltam.length; i += 50) {
  const dados = await getJson(`https://www.wikidata.org/w/api.php?action=wbgetentities&ids=${faltam.slice(i, i + 50).join('|')}&props=claims&format=json`)
  for (const [id, e] of Object.entries(dados.entities ?? {})) {
    // Capitais atuais: sem fim (P582) e sem rank deprecated.
    const capitais = (e.claims?.P36 ?? []).filter((c) => c.rank !== 'deprecated' && !c.qualifiers?.P582).map((c) => c.mainsnak?.datavalue?.value?.id).filter(Boolean)
    claims.set(id, [...new Set(capitais)])
  }
  for (const id of faltam.slice(i, i + 50)) if (!claims.has(id)) claims.set(id, [])
  writeFileSync(CACHE_CLAIMS, JSON.stringify(Object.fromEntries(claims)))
  await pausa(3000)
}
const rotCapEst = await rotulos([...claims.values()].flat())
let capEstOk = 0
for (const [k, v] of Object.entries(capEst)) {
  const ids = claims.get(wdPorChave.get(k)) ?? []
  // Uma capital só: estado com mais de uma capital fica sem tradução (cai no inglês).
  if (ids.length !== 1) continue
  for (const code of LANGS) {
    const nome = rotCapEst.get(ids[0])?.[code]?.split(', ')[0]
    if (nome) {
      v[code] = nome
      capEstOk++
    }
  }
}
writeFileSync('src/data/capitaisEstados.json', JSON.stringify(capEst, null, 2) + '\n')
console.log(`capitais dos estados: ${capEstOk} nomes`)
