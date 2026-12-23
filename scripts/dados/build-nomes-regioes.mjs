// Nomes das regiões agrupadas (id "FR-R-Bretagne") nos idiomas do app, da Wikidata (CC0).
// A Natural Earth só dá o nome local da região; cada província dela tem wikidataid, e a região é o P131 (fica em) das províncias.
// Só entra região que é o P131 de alguma província (ou a própria, quando é uma só) e que tem, em algum idioma, o mesmo nome da Natural Earth;
// nome apenas contido ("Valenciana" em "Comunidad Valenciana") vale se a região for o P131 de 80% das províncias.
// Uso: node scripts/dados/build-nomes-regioes.mjs [--baixar]   (sem --baixar usa data/fontes/wikidata-regioes.json)
import { readFileSync, readdirSync, writeFileSync } from 'node:fs'

const LANGS = ['pt', 'en', 'es', 'fr', 'de', 'it', 'nl', 'pl', 'ro', 'cs', 'sv', 'hu', 'id', 'sw', 'ha', 'yo', 'az', 'uz', 'fil']
// Português: o rótulo brasileiro vem antes do geral.
const CODIGOS_WD = { pt: ['pt-br', 'pt'], fil: ['tl'] }
const rotulo = (labels, l) => (CODIGOS_WD[l] ?? [l]).map((c) => labels[c]?.value).find(Boolean)
// Itens escolhidos à mão: o da província das Baleares não tem nome em português; o da comunidade autônoma (mesmo território) tem.
const ITEM = { 'ES-R-Islas Baleares': 'Q5765' }
// Países em que quase todas as regiões têm par; nos outros a lista ficaria misturada (Eslovênia: 3 de 12) ou só ganharia "Município de" (Macedônia do Norte).
const PAISES = ['ES', 'FR', 'IT', 'GB', 'UG', 'PH']
// Filipinas: as formas em português são raras ("Calabarção", "Lução") e há erro em italiano ("Davai"); fica o nome da Natural Earth.
const SEM = { PH: ['pt', 'it'] }
const FONTE = 'data/fontes/wikidata-regioes.json'
const SAIDA = 'src/data/estadosAmericaNomes.json'
const nomes = JSON.parse(readFileSync(SAIDA, 'utf8'))
const alvos = Object.keys(nomes).filter((id) => /^[A-Z]{2}-R-/.test(id))
const normal = (s) => s.normalize('NFD').replace(/\p{M}/gu, '').toLowerCase().replace(/[^\p{L}\p{N}]+/gu, ' ').trim()

async function entidades(ids, props) {
  const saida = {}
  for (let i = 0; i < ids.length; i += 50) {
    const url = `https://www.wikidata.org/w/api.php?action=wbgetentities&ids=${ids.slice(i, i + 50).join('|')}&props=${props}&format=json`
    for (let t = 0; ; t++) {
      const r = await fetch(url, { headers: { 'User-Agent': 'quiz-build-script/1.0 (offline data generation)' } })
      if (r.ok) { Object.assign(saida, (await r.json()).entities); break }
      if (t === 5) throw new Error(`falha ${r.status}`)
      await new Promise((ok) => setTimeout(ok, 10000 * (t + 1)))
    }
    await new Promise((ok) => setTimeout(ok, 700))
  }
  return saida
}

if (process.argv.includes('--baixar')) {
  const ne = JSON.parse(readFileSync('data/fontes/ne_10m_admin_1_states_provinces.geojson', 'utf8')).features.map((f) => f.properties)
  const provincias = new Map(alvos.map((id) => [id, ne.filter((p) => p.iso_a2 === id.slice(0, 2) && (p.region || p.name) === id.slice(5)).map((p) => p.wikidataid).filter(Boolean)]))
  const claims = await entidades([...new Set([...provincias.values()].flat())], 'claims')
  const candidatos = new Map()
  for (const [id, lista] of provincias) {
    const conta = {}
    for (const q of lista) {
      const p131 = (claims[q]?.claims?.P131 ?? []).filter((c) => c.rank !== 'deprecated' && !c.qualifiers?.P582).map((c) => c.mainsnak?.datavalue?.value?.id)
      for (const r of new Set(p131)) if (r) conta[r] = (conta[r] ?? 0) + 1
    }
    const c = Object.keys(conta).map((r) => ({ r, quase: conta[r] >= lista.length * 0.8 })).sort((a, b) => conta[b.r] - conta[a.r])
    if (lista.length === 1) c.push({ r: lista[0], quase: true })
    if (ITEM[id]) c.unshift({ r: ITEM[id], quase: true })
    candidatos.set(id, c)
  }
  const rotulos = await entidades([...new Set([...candidatos.values()].flat().map((x) => x.r))], 'labels|aliases')
  const fonte = {}
  for (const [id, c] of candidatos) {
    const local = [id.slice(5), id.slice(5).replace(/ \(.*/, '')].map((n) => normal(n.replace('Is.', 'Islands')))
    const tem = (r, f) => [...Object.values(rotulos[r]?.labels ?? {}), ...Object.values(rotulos[r]?.aliases ?? {}).flat()].some((l) => f(normal(l.value)))
    const q = (c.find(({ r }) => tem(r, (n) => local.includes(n))) ?? c.find(({ r, quase }) => quase && tem(r, (n) => local.some((x) => ` ${n} `.includes(` ${x} `)))))?.r
    if (q) fonte[id] = { q, provincias: provincias.get(id).length, nomes: Object.fromEntries(LANGS.flatMap((l) => { const v = id === 'FR-R-Centre-Val de Loire' && l === 'pt' ? rotulos[q].labels.pt.value /* o pt-br é só "Centro" */ : rotulo(rotulos[q].labels, l); return v ? [[l, v]] : [] })) }
    else console.log('sem par:', id, provincias.get(id).length, c.map(({ r }) => `${r} ${rotulos[r]?.labels?.en?.value}`).join(' / '))
  }
  writeFileSync(FONTE, JSON.stringify(fonte, null, 1) + '\n')
}

const fonte = JSON.parse(readFileSync(FONTE, 'utf8'))
let n = 0
for (const [id, { nomes: novos }] of Object.entries(fonte)) {
  const pais = id.slice(0, 2)
  if (!PAISES.includes(pais)) continue
  for (const [l, v] of Object.entries(novos)) {
    if (SEM[pais]?.includes(l)) continue
    // "Región Oriental (Uganda)" e "Región Occidental, Uganda": sem o complemento que só desfaz ambiguidade.
    const limpo = v.replace(/ \(.*\)$|, .*$/, '').replace(/^Comunidade Autónoma do /, '')
    nomes[id][l] = limpo[0].toUpperCase() + limpo.slice(1)
    n++
  }
}
// Rótulos da Wikidata com defeito, em estados e capitais: letra cirílica no meio de nome latino ("Hiyumаа"), que ninguém consegue digitar;
// nome em outro alfabeto, que sai (o app usa o inglês); e complemento que só desfaz ambiguidade ("Saint James, Barbados", "Sucre (stát)").
const CAPITAIS = 'src/data/capitaisEstados.json'
const capitais = JSON.parse(readFileSync(CAPITAIS, 'utf8'))
const CIRILICO = { а: 'a', е: 'e', ё: 'ë', о: 'o', у: 'u', А: 'A' }
const LISTA = /, .* (na|àti|y|și|a) / // "San Andrés, Providencia y Santa Catalina": a vírgula é do nome.
const consertar = (v) => {
  const latino = v.replace(/[\u0400-\u04ff]/g, (c) => CIRILICO[c] ?? c)
  if (/[\u0370-\u1dff]/.test(latino) || latino === 'uz' || /^der /.test(latino)) return undefined
  if (latino === 'du Caire') return 'Le Caire'
  const limpo = LISTA.test(latino) ? latino : latino.replace(/ [([].*[)\]]$|,( .*)?$/, '')
  // Preposição que sobrou quando a palavra do tipo saiu: "del Beni", "d'Omsk", "de Homs".
  return limpo.replace(/^(?:(?:del|du|des|de|della|dello|degli) |(?:d|dell|l)['’])(?=.)/, '')
}
const maiuscula = (v) => v[0].toUpperCase() + v.slice(1)
let consertados = 0
for (const lista of [nomes, capitais])
  for (const [id, v] of Object.entries(lista))
    for (const l of LANGS.filter((x) => x !== 'en' && v[x])) {
      const novo = consertar(v[l])
      if (novo === v[l] || (v.en === v[l] && novo)) continue
      // Se o complemento separa dois estados do mesmo país, ele fica.
      if (novo && Object.keys(lista).some((o) => o !== id && o.slice(0, 3) === id.slice(0, 3) && normal(lista[o][l] ?? lista[o].en) === normal(novo))) continue
      if (novo) v[l] = novo
      else delete v[l]
      consertados++
    }
// Em iorubá, a Wikidata chama a província Oriental de Ruanda de "região Oeste".
delete nomes['RWA-3493'].yo
for (const lista of [nomes, capitais]) for (const v of Object.values(lista)) for (const l of LANGS) if (v[l]) v[l] = maiuscula(v[l])
writeFileSync(CAPITAIS, JSON.stringify(capitais, null, 2) + '\n')
// Dois estados do mesmo país com o mesmo nome (província e cidade de "Buenos Aires" em francês) travam o modo digitar e deixam a pergunta ambígua:
// a tradução sai dos dois e o app usa o nome em inglês. Rodar de novo depois de build-nomes-idiomas.mjs, que regrava as traduções.
let repetidos = 0
for (const arq of readdirSync('src/data/estadosAmerica')) {
  const ids = JSON.parse(readFileSync(`src/data/estadosAmerica/${arq}`, 'utf8')).estados.map((e) => e.id)
  for (const l of LANGS.filter((x) => !['pt', 'en', 'es'].includes(x))) {
    for (let mudou = true; mudou; ) {
      mudou = false
      const donos = Map.groupBy(ids, (id) => normal(nomes[id][l] ?? nomes[id].en))
      for (const grupo of [...donos.values()].filter((g) => g.length > 1))
        for (const id of grupo) if (nomes[id][l]) { delete nomes[id][l]; repetidos++; mudou = true }
    }
  }
}
writeFileSync(SAIDA, JSON.stringify(nomes) + '\n')
console.log('com par:', Object.keys(fonte).length, 'de', alvos.length, '- nomes gravados:', n, '- repetidos retirados:', repetidos, '- consertados:', consertados)
