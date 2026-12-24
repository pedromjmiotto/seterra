// Gera src/data/nomesSimbolos.json: nomes dos animais símbolo e pratos típicos nos idiomas do app, pela chave em português.
// pt, en e es vêm de simbolosPaises.json; os outros idiomas, dos rótulos da Wikidata (CC0), achados pelo artigo em inglês.
// A consulta fica salva em data/fontes/wikidata-simbolos.json; para consultar de novo, apague o arquivo.
import { existsSync, readFileSync, writeFileSync } from 'node:fs'
import { nomeWikidata } from './nome-wikidata.mjs'

const FONTE = 'data/fontes/wikidata-simbolos.json'
const IDIOMAS = ['fr', 'de', 'it', 'nl', 'pl', 'ro', 'cs', 'sv', 'hu', 'id', 'sw', 'ha', 'yo', 'az', 'uz', 'fil']
// Título do artigo quando o nome em inglês leva a outra coisa.
const ARTIGOS = { Kiwi: 'Kiwi (bird)', Pig: 'Wild boar', 'Akhal-Teke horse': 'Akhal-Teke', 'Huma (mythical bird)': 'Huma bird' }
// O artigo achado fala de outra coisa (Kama, o deus) ou de algo mais amplo (Nshima leva a Ugali): fica só o nome em inglês.
const SEM_PAR = new Set(['Kama', 'Yassa', 'Wat', 'Griot', 'Kokoda', 'La bandera (rice, beans and meat)', 'Rice and curry', 'Dumboy', 'Nshima', 'Sadza', 'Nsima', 'Oshifima', 'Plov', 'Machboos',
  'Coconut fish', 'Mountain chicken', 'Swedish meatballs', 'Roast lamb', 'Conch', 'Palusami', 'Skudahkharis', 'Maafe', 'Cassava pudding'])
const simbolos = Object.values(JSON.parse(readFileSync('src/data/simbolosPaises.json', 'utf8'))).flatMap((s) => [s.animal, ...(s.pratos ?? [])]).filter(Boolean)
const espera = (ms) => new Promise((ok) => setTimeout(ok, ms))

async function api(host, params) {
  for (let i = 0; i < 4; i++) {
    await espera(3000) // As duas limitam o ritmo.
    const r = await fetch(`https://${host}/w/api.php?format=json&${new URLSearchParams(params)}`, { headers: { 'User-Agent': 'quiz-build-script/1.0 (offline data generation)' } })
    if (r.ok) return r.json()
    await espera(1000 * Number(r.headers.get('retry-after') ?? 15))
  }
  throw new Error(host + ' não respondeu')
}

const fonte = existsSync(FONTE) ? JSON.parse(readFileSync(FONTE, 'utf8')) : { consultadoEm: new Date().toISOString().slice(0, 10), itens: {} }
const titulo = (en) => ARTIGOS[en] ?? en.replace(/ \(.*\)$/, '')
const faltam = [...new Set(simbolos.map((x) => x.en).filter((en) => !SEM_PAR.has(en)).map(titulo))].filter((t) => !(t in fonte.itens))
for (let i = 0; i < faltam.length; i += 45) {
  const lote = faltam.slice(i, i + 45)
  const { query } = await api('en.wikipedia.org', { action: 'query', redirects: '1', prop: 'pageprops', titles: lote.join('|') })
  const vai = Object.fromEntries([...(query.normalized ?? []), ...(query.redirects ?? [])].map((x) => [x.from, x.to]))
  const paginas = Object.fromEntries(Object.values(query.pages).map((p) => [p.title, p.pageprops]))
  const achados = {}
  for (const t of lote) {
    let u = t
    for (let k = 0; k < 3 && vai[u]; k++) u = vai[u]
    const p = paginas[u]
    fonte.itens[t] = null
    if (p?.wikibase_item && !('disambiguation' in p)) achados[t] = p.wikibase_item
  }
  const { entities } = await api('www.wikidata.org', { action: 'wbgetentities', props: 'labels|claims|descriptions', languages: ['mul', 'en', ...IDIOMAS].join('|'), ids: [...new Set(Object.values(achados))].join('|') })
  for (const [t, id] of Object.entries(achados)) {
    const e = entities[id]
    fonte.itens[t] = { id, descricao: e.descriptions?.en?.value, cientifico: e.claims?.P225?.[0].mainsnak.datavalue?.value, nomes: Object.fromEntries(Object.entries(e.labels ?? {}).map(([l, v]) => [l, v.value])) }
  }
}
writeFileSync(FONTE, JSON.stringify(fonte, null, 1) + '\n')

// Nomes que a Wikidata não traz, do conhecimento do modelo (autorizado em 2026-12-13): marcados para revisão em DATA_SOURCES.md.
const MEMORIA = JSON.parse(readFileSync('data/fontes/nomes-simbolos-memoria.json', 'utf8'))
const saida = {}
for (const x of simbolos) {
  const item = SEM_PAR.has(x.en) ? null : fonte.itens[titulo(x.en)]
  // Nome científico não serve ("Hirundo rustica"): sem nome comum no idioma, o app usa o inglês.
  const genero = item?.cientifico?.split(' ')[0]
  const latim = (n) => genero && (n.toLowerCase() === item.cientifico.toLowerCase() || n.startsWith(genero + ' ') || /^(Hexaprotodon|Cromileptes|Canis) /.test(n))
  const nomes = { en: x.en, es: x.es }
  for (const l of IDIOMAS) {
    const n = item && nomeWikidata(item.nomes, l)
    const nome = n && !latim(n) && n[0].toUpperCase() + n.slice(1)
    // A Wikidata traz "TAKIN" em uzbeque.
    if (nome && nome.toLowerCase() !== x.en.toLowerCase()) nomes[l] = nome
  }
  saida[x.pt] ??= { ...MEMORIA[x.pt], ...nomes }
}
Object.assign(saida.Javali, { en: 'Wild boar', es: 'Jabalí' }) // A lista de origem diz só "Pig".
writeFileSync('src/data/nomesSimbolos.json', JSON.stringify(saida) + '\n')
console.log(Object.keys(saida).length, 'nomes; sem artigo:', Object.entries(fonte.itens).filter(([, v]) => !v).map(([t]) => t).join(', '))
