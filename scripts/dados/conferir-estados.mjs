// Confere qual item da Wikidata é cada estado quando as duas pistas da Natural Earth discordam: o wikidataid e o código ISO 3166-2 (P300).
// O Irã renumerou os códigos ISO, e a Natural Earth ainda usa os antigos: as capitais saíam trocadas. Em outros países é o wikidataid que está errado.
// Uma pista não vale quando aponta para mais de um estado. Entre as que sobram, vence a que mais traz o nome do estado; no empate, o wikidataid.
// Sem pista nenhuma, o estado fica sem capital.
// Corrige src/data/capitaisEstados.json e os 16 idiomas novos de src/data/estadosAmericaNomes.json. Fonte: Wikidata (CC0).
// Rodar depois de build-capitais-estados.mjs e build-nomes-idiomas.mjs, e antes de build-nomes-regioes.mjs.
// Uso: node scripts/dados/conferir-estados.mjs [--baixar]   (sem --baixar usa data/fontes/wikidata-estados-conferidos.json)
import { readFileSync, readdirSync, writeFileSync } from 'node:fs'

const FONTE = 'data/fontes/wikidata-estados-conferidos.json'
// Conferidos à mão: as duas pistas falham (Lima e Darfur Oriental), o wikidataid é de outro país (Togo) ou não tem capital (Monte Atos).
const ESCOLHA = { 'PER-591': 'Q211795', 'PER-587': 'Q579240', 'SDN-5857': 'Q3545641', 'TGO-89': 'Q316220', 'GRC-2992': 'Q780149' }
// Nomes nos 16 idiomas que vinham do item errado ou tinham saído por repetição.
const NOMES = ['RUS-2399', 'UKR-321', 'PER-591', 'GUY-679', 'YEM-3496', 'SGP-4873', 'LBY-2967']
// Vietnã: a Natural Earth dá nome de região a algumas províncias; só o código ISO diz qual é, e fica como está.
const FORA = ['VNM']
const LANGS = ['pt', 'en', 'es', 'fr', 'de', 'it', 'nl', 'pl', 'ro', 'cs', 'sv', 'hu', 'id', 'sw', 'ha', 'yo', 'az', 'uz', 'fil']
const UA = { 'User-Agent': 'quiz-build-script/1.0 (offline data generation)' }
const lerJson = (c) => JSON.parse(readFileSync(c, 'utf8'))
const nomes = lerJson('src/data/estadosAmericaNomes.json')
const capitais = lerJson('src/data/capitaisEstados.json')
const normal = (s) => s.normalize('NFD').replace(/\p{M}/gu, '').toLowerCase().replace(/[^\p{L}\p{N}]+/gu, '')
const rotulos = (e) => Object.fromEntries(LANGS.flatMap((l) => { const v = e?.labels?.[l === 'fil' ? 'tl' : l]?.value ?? (['pt', 'en', 'es'].includes(l) ? e?.labels?.mul?.value : undefined); return v ? [[l, v.split(', ')[0]]] : [] }))

async function entidades(ids, props) {
  const saida = {}
  for (let i = 0; i < ids.length; i += 50) {
    const r = await fetch(`https://www.wikidata.org/w/api.php?action=wbgetentities&ids=${ids.slice(i, i + 50).join('|')}&props=${props}&format=json`, { headers: UA })
    if (!r.ok) throw new Error(`Wikidata ${r.status}`)
    Object.assign(saida, (await r.json()).entities)
    await new Promise((ok) => setTimeout(ok, 700))
  }
  return saida
}

if (process.argv.includes('--baixar')) {
  const consulta = 'SELECT ?i ?code WHERE { ?i p:P300 ?s . ?s ps:P300 ?code . MINUS { ?s wikibase:rank wikibase:DeprecatedRank } FILTER NOT EXISTS { ?s pq:P582 ?fim } }'
  const r = await fetch(`https://query.wikidata.org/sparql?format=json&query=${encodeURIComponent(consulta)}`, { headers: UA })
  if (!r.ok) throw new Error(`Wikidata ${r.status}`)
  const porIso = {}
  for (const b of (await r.json()).results.bindings) (porIso[b.code.value] ??= []).push(b.i.value.split('/').pop())
  const ne = lerJson('data/fontes/ne_10m_admin_1_states_provinces.geojson').features.map((f) => f.properties).filter((p) => nomes[p.adm1_code] && !FORA.includes(p.adm1_code.slice(0, 3)))
  const quantos = (campo, v) => ne.filter((p) => p[campo] === v).length
  const conflito = ne.filter((p) => porIso[p.iso_3166_2] && (!porIso[p.iso_3166_2].includes(p.wikidataid) || quantos('iso_3166_2', p.iso_3166_2) > 1))
  const ent = await entidades([...new Set(conflito.flatMap((p) => [p.wikidataid, ...porIso[p.iso_3166_2], ESCOLHA[p.adm1_code]].flat()).filter(Boolean))], 'labels|aliases')
  const saida = {}
  for (const p of conflito) {
    const alvos = [p.name, p.name_en, p.name_local, p.name_alt, p.gn_name, p.woe_name].filter(Boolean).flatMap((n) => n.split('|')).map(normal).filter(Boolean)
    const bate = (q) => [...Object.values(ent[q]?.labels ?? {}), ...Object.values(ent[q]?.aliases ?? {}).flat()].filter((l) => alvos.includes(normal(l.value))).length
    const doIso = quantos('iso_3166_2', p.iso_3166_2) > 1 ? [] : porIso[p.iso_3166_2].filter((q) => !ne.some((o) => o !== p && o.wikidataid === q))
    const pistas = [...(p.wikidataid && quantos('wikidataid', p.wikidataid) === 1 ? [p.wikidataid] : []), ...doIso]
    const melhor = ESCOLHA[p.adm1_code] ?? pistas.map((q) => ({ q, n: bate(q) })).sort((a, b) => b.n - a.n)[0]?.q
    saida[p.adm1_code] = { nome: p.name, iso: p.iso_3166_2, wikidataid: p.wikidataid || null, q: melhor ?? null, isoVale: doIso.some((q) => bate(q)), doIso: porIso[p.iso_3166_2].includes(melhor) }
    if (melhor) saida[p.adm1_code].nomes = rotulos(ent[melhor])
  }
  const claims = await entidades([...new Set(Object.values(saida).map((x) => x.q).filter(Boolean))], 'claims')
  const capDe = (q) => {
    const c = (claims[q]?.claims?.P36 ?? []).filter((x) => x.rank !== 'deprecated' && !x.qualifiers?.P582)
    const pref = c.filter((x) => x.rank === 'preferred')
    const ids = [...new Set((pref.length ? pref : c).map((x) => x.mainsnak?.datavalue?.value?.id).filter(Boolean))]
    return ids.length === 1 ? ids[0] : null
  }
  const doCap = await entidades([...new Set(Object.values(saida).map((x) => x.q && capDe(x.q)).filter(Boolean))], 'labels')
  for (const x of Object.values(saida)) {
    const c = x.q && capDe(x.q)
    x.capital = c ? { q: c, nomes: rotulos(doCap[c]) } : null
  }
  writeFileSync(FONTE, JSON.stringify(saida, null, 1) + '\n')
}

const fonte = lerJson(FONTE)
// Estados que o app mostra; a Natural Earth tem outros, que o app agrupa por região.
const noApp = new Set(readdirSync('src/data/estadosAmerica').flatMap((a) => lerJson(`src/data/estadosAmerica/${a}`).estados.map((e) => e.id)))
for (const [id, x] of Object.entries(fonte)) {
  if (!noApp.has(id)) continue
  const antes = capitais[id]
  const nova = x.capital?.nomes
  const base = nova?.en ?? nova?.pt
  let c
  if (x.q === null) c = undefined
  // O item do código ISO já deu pt/en/es; só os outros idiomas podiam vir do item errado.
  else if (x.doIso && antes) c = { pt: antes.pt, en: antes.en, es: antes.es, ...Object.fromEntries(Object.entries(nova ?? {}).filter(([l]) => !['pt', 'en', 'es'].includes(l))) }
  else if (base) c = { ...nova, pt: nova.pt ?? base, en: base, es: nova.es ?? base }
  // Cidade que é o próprio estado não tem capital na fonte: vale a do código ISO, se ele for do mesmo lugar.
  else c = x.isoVale ? antes : undefined
  if (JSON.stringify(c) !== JSON.stringify(antes)) console.log(id, x.nome, '| pt', antes?.pt, '->', c?.pt, '| fr', antes?.fr, '->', c?.fr)
  if (c) capitais[id] = c
  else delete capitais[id]
  if (NOMES.includes(id)) {
    const { pt, en, es } = nomes[id]
    nomes[id] = { pt, en, es, ...Object.fromEntries(Object.entries(x.nomes).filter(([l]) => !['pt', 'en', 'es'].includes(l)).map(([l, v]) => [l, v[0].toUpperCase() + v.slice(1)])) }
  }
}
writeFileSync('src/data/capitaisEstados.json', JSON.stringify(capitais, null, 2) + '\n')
writeFileSync('src/data/estadosAmericaNomes.json', JSON.stringify(nomes) + '\n')
