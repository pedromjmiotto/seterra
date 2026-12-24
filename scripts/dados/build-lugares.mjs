// Lugares do quiz de mapa (lagos, cordilheiras, penínsulas, golfos e baías, ilhas por região).
// Fonte: Natural Earth (10m regions, 10m lakes, 50m marine), v5.1.2, domínio público. Gera src/data/lugares.json e src/data/fisica.json.
// Nos idiomas que ela não traz, o nome vem dos rótulos da Wikidata (CC0), pelo código que a própria Natural Earth dá a cada lugar.
// A consulta fica salva em data/fontes/wikidata-relevo.json; só os códigos que faltam são consultados.
import { existsSync, readFileSync, writeFileSync } from 'node:fs'
import { geoArea, geoContains } from 'd3-geo'
import { nomeWikidata } from './nome-wikidata.mjs'

const ler = (f) => JSON.parse(readFileSync(`data/fontes/${f}.geojson`, 'utf8')).features
const partes = (g) => (g.type === 'Polygon' ? [g.coordinates] : g.coordinates)
// Cordilheiras que a fonte corta em dois pedaços: as da Antártida na linha dos 180°, e a dos Gates Ocidentais na ponta sul. Viram uma só.
const PARTIDAS = ['Transantarctic Mountains', 'Queen Maud Mountains', 'Western Ghats']
const regioes = ler('ne_10m_geography_regions_polys').flatMap((f, _, todas) => {
  if (!PARTIDAS.includes(f.properties.NAME_EN)) return [f]
  const pedacos = todas.filter((o) => o.properties.NAME_EN === f.properties.NAME_EN)
  // Fica o pedaço que traz o código da Wikidata.
  if (f !== pedacos.find((o) => o.properties.WIKIDATAID)) return []
  return [{ ...f, geometry: { type: 'MultiPolygon', coordinates: pedacos.flatMap((o) => partes(o.geometry)) } }]
})
const lagos = ler('ne_10m_lakes')
const marinhas = ler('ne_50m_geography_marine_polys')
const reg = (f) => f.properties.FEATURECLA
// Duas casas decimais (~1 km): o mini mapa não precisa de mais, e o arquivo fica pequeno.
const arredonda = (g) => JSON.parse(JSON.stringify(g), (k, v) => (typeof v === 'number' ? +v.toFixed(2) : v))
// O arredondamento pode virar um pedaço minúsculo do avesso, e aí o mapa pinta o mundo inteiro: esse pedaço sai.
const semAvesso = (g) => (g.type === 'MultiPolygon' ? { ...g, coordinates: g.coordinates.filter((c) => geoArea({ type: 'Polygon', coordinates: c }) < 2 * Math.PI) } : g)
const lim = (s) => { const n = s.replace(/\s+/g, ' ').trim(); return /^d[aeo]s? /.test(n) ? n : n && n[0].toUpperCase() + n.slice(1) }
// O campo é NAME_PT nas regiões e name_pt nos lagos e mares. Sem nome no idioma, o app usa o inglês; por isso os outros só entram se diferem dele.
// O indonésio fica em nomeId: o código do idioma (id) é também o identificador do lugar.
const nomes = (p, base) => {
  const n = (l) => lim(p[`NAME_${l}`] || p[`name_${l.toLowerCase()}`] || base)
  const en = n('EN')
  const outros = ['FR', 'DE', 'IT', 'NL', 'PL', 'SV', 'HU', 'ID'].filter((l) => p[`NAME_${l}`] || p[`name_${l.toLowerCase()}`]).map((l) => [l === 'ID' ? 'nomeId' : l.toLowerCase(), n(l)])
  return { pt: n('PT'), en, es: n('ES'), ...Object.fromEntries(outros.filter(([, v]) => v !== en)) }
}
const propriedades = new Map()
const item = (id, f, base) => {
  propriedades.set(id, f.properties)
  return { id, ...nomes(f.properties, base), geometry: semAvesso(arredonda(f.geometry)) }
}
const ilhas = (sub) => regioes.filter((f) => /Island/.test(reg(f)) && reg(f) !== 'Island group' && sub.test(f.properties.SUBREGION ?? ''))

// A fonte chama de "arquipélago malaio" as ilhas da Indonésia e as das Filipinas: ficam as que têm terra da Indonésia.
const indonesia = ler('ne_10m_admin_0_countries').find((f) => f.properties.ADM0_A3 === 'IDN')
const daIndonesia = (x) => x.geometry.coordinates.flat(x.geometry.type === 'MultiPolygon' ? 2 : 1).some((p) => geoContains(indonesia, p))

// Só os lagos mais conhecidos (scalerank até 4 na fonte), uma vez cada. Baías, canais e rios que a fonte põe junto dos lagos ficam de fora.
// Lake Pskov também: a fonte o chama de "Lago Peipus" em português, nome do lago vizinho.
const vistos = new Set()
const lagosDoQuiz = lagos.filter((f) => {
  const { name, name_en, scalerank } = f.properties
  const chave = name_en || name
  if (!name || scalerank > 4 || f.geometry.type === 'Point' || /\b(Bay|Channel|River|Pskov)\b/.test(name) || vistos.has(chave)) return false
  vistos.add(chave)
  return true
})

// Penínsulas que a fonte marca como planalto ou região. A Itálica e a do Sinai não existem nela.
const OUTRAS_PENINSULAS = ['Iberian Peninsula', 'Anatolia', 'Jutland', 'Brittany']

const saida = {
  lagos: lagosDoQuiz.map((f, i) => item(`lago-${i}`, f, f.properties.name)),
  cordilheiras: regioes.filter((f) => reg(f) === 'Range/mtn').map((f, i) => item(`cord-${i}`, f, f.properties.NAME)),
  penisulas: [...regioes.filter((f) => /Pen|Peninsula/.test(reg(f))), ...regioes.filter((f) => OUTRAS_PENINSULAS.includes(f.properties.NAME_EN))].map((f, i) => item(`pen-${i}`, f, f.properties.NAME)),
  golfos: marinhas.filter((f) => /^(gulf|bay)$/.test(f.properties.featurecla)).map((f, i) => item(`gol-${i}`, f, f.properties.name)),
  ilhasIndonesia: ilhas(/Malay Archipelago/).map((f, i) => item(`ind-${i}`, f, f.properties.NAME)).filter(daIndonesia),
}
for (const [k, v] of Object.entries(saida)) {
  // Polígono sem área ou feature sem nome não entra.
  saida[k] = v.filter((x) => x.pt && geoArea({ type: 'Feature', properties: {}, geometry: x.geometry }) > 0)
}
console.log(Object.entries(saida).map(([k, v]) => `${k}:${v.length}`).join(' '))

// Montanhas, desertos, oceanos e mares mais conhecidos, um por nome, só com nome em português na fonte.
// Atlântico e Pacífico vêm em metades norte e sul com o mesmo nome: viram um oceano só.
function grupo(features, filtro, n) {
  const vistos = new Set()
  return features.flatMap((f) => {
    const p = Object.fromEntries(Object.entries(f.properties).map(([k, v]) => [k.toLowerCase(), v]))
    if (!filtro(p) || !p.name_pt || !p.name_en || !p.name_es || vistos.has(p.name_pt)) return []
    vistos.add(p.name_pt)
    const metades = p.featurecla === 'ocean' ? features.filter((o) => o.properties.name_pt === p.name_pt) : [f]
    const inteiro = metades.length > 1 ? { ...f, geometry: { type: 'MultiPolygon', coordinates: metades.flatMap((o) => partes(o.geometry)) } } : f
    return [item(`${n}-${vistos.size}`, inteiro, p.name_en)]
  })
}
// A fonte marca o Punjab (região agrícola) e a Caatinga (bioma) como deserto; não são.
const NAO_DESERTO = new Set(['Punjab', 'Caatinga'])
const fisica = {
  montanhas: grupo(regioes, (p) => p.featurecla === 'Range/mtn' && p.scalerank <= 3, 'm'),
  desertos: grupo(regioes, (p) => p.featurecla === 'Desert' && p.scalerank <= 4 && !NAO_DESERTO.has(p.name_en), 'd'),
  // Golfos e baías têm quiz próprio; estreitos e canais não são mar nem oceano.
  mares: grupo(marinhas, (p) => p.scalerank <= 3 && /^(ocean|sea)$/.test(p.featurecla), 'o'),
}

const FONTE = 'data/fontes/wikidata-relevo.json'
const IDIOMAS = ['fr', 'de', 'it', 'nl', 'pl', 'ro', 'cs', 'sv', 'hu', 'id', 'sw', 'ha', 'yo', 'az', 'uz', 'fil']
const rotulos = existsSync(FONTE) ? JSON.parse(readFileSync(FONTE, 'utf8')) : {}
const codigo = (x) => { const p = propriedades.get(x.id); return p.WIKIDATAID || p.wikidataid }
const lugares = [...Object.values(saida), ...Object.values(fisica)].flat()
const faltam = [...new Set(lugares.map(codigo))].filter((q) => q && !(q in rotulos))
for (let i = 0; i < faltam.length; i += 50) {
  const url = `https://www.wikidata.org/w/api.php?action=wbgetentities&format=json&props=labels&languages=${['mul', 'en', 'pt-br', 'es', ...IDIOMAS].join('|')}&ids=${faltam.slice(i, i + 50).join('|')}`
  const r = await fetch(url, { headers: { 'User-Agent': 'quiz-build-script/1.0 (offline data generation)' } })
  if (!r.ok) throw new Error('Wikidata: ' + r.status)
  // Item juntado a outro responde pelo código novo: a ordem da resposta não serve, mas `redirects` diz o antigo.
  for (const [q, e] of Object.entries((await r.json()).entities)) rotulos[e.redirects?.from ?? q] = Object.fromEntries(Object.entries(e.labels ?? {}).map(([l, v]) => [l, v.value]))
  writeFileSync(FONTE, JSON.stringify(rotulos, null, 1) + '\n')
  await new Promise((ok) => setTimeout(ok, 5000)) // A Wikidata limita o ritmo (429).
}
// Em uzbeque, a Wikidata dá ao Mediterrâneo o mesmo nome do Mar Branco.
const REPETIDO = new Set(['Mediterranean Sea uz'])
// O português da Natural Earth é o de Portugal ("Mar das Caraíbas"): vale o rótulo brasileiro, quando a Wikidata tem.
// Fora: nomes menos conhecidos no Brasil que o atual, e "Crimeia" e "Altai", que perdem a palavra que diz o que o lugar é.
const MANTER = new Set(['Nicaragua', 'Tarawa', 'Crimean Peninsula', 'Altai Mountains'])
// Nome inglês trocado na fonte ("Cruach nam Miseag" para as Grampian): vale o campo NAME dela.
const INGLES = { 'Cruach nam Miseag': 'Grampian Mountains', 'Serra do Espinho': 'Serra do Espinhaço', 'Serra da Mantiquiera': 'Serra da Mantiqueira', Ahag: 'Ahaggar Mountains', Nyanza: 'Lake Victoria' }
// A fonte traz alguns nomes em maiúsculas ("MONTES ELBURZ"): vale o rótulo da Wikidata; sem ele, o mesmo nome com as letras certas.
const GRITADO = /(?!VIII)\p{Lu}{4}/u
const MINUSCULAS = new Set(['de', 'del', 'd', 'górski', 'hegység', 'sivatag', 'félsziget', 'föld'])
const semGritar = (n) => n.replace('CORD.', 'CORDILLERA').toLowerCase().replace(/\p{L}+/gu, (t, i) => (i > 0 && MINUSCULAS.has(t) ? t : t[0].toUpperCase() + t.slice(1)))
for (const x of lugares) {
  const p = propriedades.get(x.id)
  if (INGLES[x.en]) x.en = INGLES[x.en]
  // Os Apeninos inteiros vêm com o código e os nomes só do trecho da Ligúria: valem os da cadeia toda.
  if (codigo(x) === 'Q377264') {
    for (const l of ['pt', 'en', 'es', ...IDIOMAS]) if (nomeWikidata(rotulos.Q1285, l)) x[l === 'id' ? 'nomeId' : l] = lim(nomeWikidata(rotulos.Q1285, l))
    continue
  }
  // A fonte e a Wikidata trazem "Desierto de monterrey": vale o título do artigo da Wikipédia em espanhol (consulta de 2026-12-23).
  if (x.en === 'Chihuahuan Desert') x.es = 'Desierto de Chihuahua'
  // A fonte diz "Monte Wuyi", no singular: é uma cordilheira ("Wuyi Mountains", "Monts Wuyi", "Monti Wuyi").
  if (x.en === 'Wuyi Mountains') Object.assign(x, { pt: 'Montes Wuyi', es: 'Montes Wuyi', it: 'Monti Wuyi' })
  for (const l of ['es', ...IDIOMAS]) {
    const k = l === 'id' ? 'nomeId' : l
    if (!GRITADO.test(x[k] ?? '')) continue
    x[k] = lim(nomeWikidata(rotulos[codigo(x)], l) ?? semGritar(x[k]))
    if (l !== 'es' && x[k] === x.en) delete x[k]
  }
  const brasileiro = rotulos[codigo(x)]?.['pt-br']
  if (brasileiro && !MANTER.has(x.en)) x.pt = lim(brasileiro)
  // "dos Bosques" e "Eduardo" sozinhos não dizem que é um lago. O Syvash é uma laguna.
  if (x.id.startsWith('lago-') && !/^(Lago|Lagoa|Lac|Mar|Represa|Reservatório|Albufeira|Syvash)\b/.test(x.pt)) x.pt = `Lago ${x.pt}`
  // Em espanhol, igual. Represa, laguna e nome chinês com "Hu" (lago) ficam como estão.
  if (x.id.startsWith('lago-') && !/^(Lago|Laguna|Embalse|Presa|Mar|Syvash)\b| Hu$|Zaliv/.test(x.es) && !/Reservoir|Lagoon/.test(x.en) && !/^(Represa|Reservatório|Albufeira|Lagoa)/.test(x.pt)) x.es = `Lago ${x.es}`
  for (const l of IDIOMAS) {
    if (p[`NAME_${l.toUpperCase()}`] || p[`name_${l}`] || REPETIDO.has(`${x.en} ${l}`)) continue
    const n = nomeWikidata(rotulos[codigo(x)], l)
    const nome = n && lim(n.replace(/ \(.*\)$/, ''))
    if (nome && nome !== x.en) x[l === 'id' ? 'nomeId' : l] = nome
  }
}
// Lago, cordilheira, deserto, ou península que quase ninguém conhece não vira pergunta ("raro"); o lago continua desenhado como água no mapa.
// Medida: em quantas Wikipédias ele tem artigo (Wikidata, consulta salva; lugar sem número ali conta como raro).
const { wikipedias } = JSON.parse(readFileSync('data/fontes/wikidata-fama.json', 'utf8'))
// Conhecidos que a fonte liga ao código errado ou a nenhum (o do Eyre é só o da metade norte). A represa de Kakhovka esvaziou quando a barragem se rompeu, em 2023.
const FAMOSOS = new Set(['Eyre North', 'Aravalli Range', 'Mount Lebanon Range', 'Tatra Mountains', 'Grampian Mountains', 'Serra do Espinhaço', 'Pakaraima Mountains', 'Serra Geral', 'Serra da Mantiqueira', 'Ahaggar Mountains', 'Apennines', 'Siwalik Hills', 'Guajira Peninsula', 'Arnhem Land', ...OUTRAS_PENINSULAS])
// "Cordillera Blanca" é erro da fonte: ela dá esse nome a duas faixas da Cordilheira Central, uma na Colômbia e outra no Peru.
// Chelyuskin é um cabo da península de Taimir, que já está no quiz.
// A fonte marca como cordilheira a geleira Vatnajökull e a região de Hadramaute, e como deserto o planalto de Tassili n'Ajjer.
const FORA = new Set(['Kakhovka', 'Cordillera Blanca', 'Cape Chelyuskin', 'Vatnajökull', 'Hadhramaut', "Tassili n'Ajjer"])
for (const x of [saida.lagos, saida.cordilheiras, saida.penisulas, fisica.montanhas, fisica.desertos].flat()) if (FORA.has(x.en) || (!FAMOSOS.has(x.en) && !(wikipedias[codigo(x)] >= 30))) x.raro = true
writeFileSync('src/data/lugares.json', JSON.stringify(saida) + '\n')
// Do Mar de Scotia a fonte só traz um pedaço de 480 km²: não é pergunta.
for (const x of fisica.mares) if (geoArea(x.geometry) * 6371 ** 2 < 1000) x.raro = true
writeFileSync('src/data/fisica.json', JSON.stringify(fisica) + '\n')
console.log(Object.entries(fisica).map(([k, v]) => `${k}:${v.length}`).join(' '))
