// Rios conhecidos: traçado do Natural Earth (domínio público), nomes pt/es/en e fama da Wikidata (CC0).
// O traçado não traz nome em português nem código: cada rio é casado pelo artigo em inglês, conferindo tipo e posição.
// A consulta fica salva em data/fontes/wikidata-rios.json; para consultar tudo de novo, apague o arquivo.
import { existsSync, readFileSync, writeFileSync } from 'node:fs'
import { geoDistance } from 'd3-geo'

const FONTE = 'data/fontes/wikidata-rios.json'
const UA = { 'User-Agent': 'DataCheck/1.0 (local build)' }
const RIO = new Set(['Q4022', 'Q355304', 'Q47521', 'Q573344']) // rio, curso d'água, riacho, curso principal
const FAMA = 50 // Wikipédias com artigo sobre o rio
const PERTO = 0.05 // ~300 km, em radianos
// O Omo já é ponto turístico, com o mesmo código.
const FORA = new Set(['Omo River'])
// A fonte só traz 106 km do São Lourenço (depois de Montreal ele é estuário): vira um risco no mapa, então não é pergunta.
const INCOMPLETO = new Set(['St. Lawrence River'])
const EMENDA = 0.015 // ~95 km: buraco que uma represa ou um trecho de outro nome deixa no traçado

// O traçado usa o nome local em alguns trechos; o artigo em inglês tem outro.
const ARTIGO = {
  Amazonas: 'Amazon River', Rhein: 'Rhine', Tajo: 'Tagus', Dicle: 'Tigris', Dnepre: 'Dnieper', Firat: 'Euphrates', 'Al Furat': 'Euphrates', Huang: 'Yellow River', Yellow: 'Yellow River',
  Abay: 'Blue Nile', Ertis: 'Irtysh', Bénoué: 'Benue River', 'São Francisco': 'São Francisco River', 'Severnaya Dvina': 'Northern Dvina', 'Zapadnaya Dvina': 'Daugava',
  Yenisey: 'Yenisei', Negro: 'Rio Negro (Amazon)', Godävari: 'Godavari River', Rhne: 'Rhône', Sénégal: 'Senegal River', Nu: 'Salween River',
}

const pausa = (ms) => new Promise((ok) => setTimeout(ok, ms))
const trechos = new Map()
for (const f of JSON.parse(readFileSync('data/fontes/ne_10m_rivers_lake_centerlines.geojson', 'utf8')).features) {
  const p = f.properties
  // A fonte chama de Columbia quase todo o Snake (rio 103).
  const nome = p.rivernum === 103 ? 'Snake' : p.name_en?.replace(/\s+/g, ' ').trim()
  if (p.scalerank > 6 || !nome || !f.geometry || /Lake|Delta|Canal/.test(nome)) continue
  const linhas = f.geometry.type === 'LineString' ? [f.geometry.coordinates] : f.geometry.coordinates
  // E de Paraná o Paraguai, que desce do Pantanal até encontrar o Paraná em 27,3° sul.
  const paraguai = nome === 'Paraná' ? linhas.filter((l) => l[0][1] > -15 && l.at(-1)[0] < -58) : []
  if (paraguai.length) trechos.set('Paraguay', paraguai)
  trechos.set(nome, [...(trechos.get(nome) ?? []), ...linhas.filter((l) => !paraguai.includes(l))])
}
const titulos = (n) => (ARTIGO[n] ? [ARTIGO[n]] : [`${n} River`, `River ${n}`, `${n} (river)`, n])

const salvo = existsSync(FONTE) ? JSON.parse(readFileSync(FONTE, 'utf8')) : { consultados: [], itens: {} }
const todos = [...new Set([...trechos.keys()].flatMap(titulos))].filter((t) => !salvo.consultados.includes(t))
if (todos.length) {
  const { itens } = salvo
  for (let i = 0; i < todos.length; i += 45) {
    const url = 'https://www.wikidata.org/w/api.php?action=wbgetentities&format=json&sites=enwiki&props=labels|claims|sitelinks&languages=pt|en|es&titles=' + encodeURIComponent(todos.slice(i, i + 45).join('|'))
    let r = await fetch(url, { headers: UA })
    // Consulta demais: espera o tempo que o servidor pede.
    for (let t = 0; r.status === 429 && t < 4; t++) {
      await pausa(Math.max(30, Number(r.headers.get('retry-after')) || 0) * 1000)
      r = await fetch(url, { headers: UA })
    }
    if (!r.ok) throw new Error('http ' + r.status)
    const { entities, error } = await r.json()
    if (error) throw new Error(error.info)
    for (const e of Object.values(entities)) {
      const tipos = (e.claims?.P31 ?? []).map((c) => c.mainsnak.datavalue?.value.id)
      if (!tipos.some((t) => RIO.has(t))) continue
      itens[e.sitelinks.enwiki.title] = {
        id: e.id,
        nomes: Object.fromEntries(Object.entries(e.labels).map(([l, v]) => [l, v.value])),
        pontos: (e.claims.P625 ?? []).flatMap((c) => (c.mainsnak.datavalue ? [[c.mainsnak.datavalue.value.longitude, c.mainsnak.datavalue.value.latitude]] : [])),
        wikipedias: Object.keys(e.sitelinks).filter((s) => /wiki$/.test(s) && !/^(commons|species|wikidata|meta|sources)/.test(s)).length,
      }
    }
    await pausa(6000)
  }
  writeFileSync(FONTE, JSON.stringify({ consultadoEm: new Date().toISOString().slice(0, 10), consultados: [...salvo.consultados, ...todos], itens }, null, 1) + '\n')
}
const { itens } = JSON.parse(readFileSync(FONTE, 'utf8'))

// Junta os trechos de cada rio, mesmo com nomes diferentes de um país para outro.
const rios = new Map()
const toca = (linha, pontos, limite) => linha.some((a) => pontos.some((b) => Math.abs(a[1] - b[1]) < limite * 60 && geoDistance(a, b) < limite))
for (const [nome, linhas] of trechos) {
  const e = titulos(nome).map((t) => itens[t]).find((x) => x && linhas.some((l) => toca(l, x.pontos, PERTO))) ?? (ARTIGO[nome] && itens[ARTIGO[nome]])
  if (!e?.nomes.pt || !e.nomes.es || !e.nomes.en || e.wikipedias < FAMA || FORA.has(e.nomes.en)) continue
  rios.set(e.id, { e, linhas: [...(rios.get(e.id)?.linhas ?? []), ...linhas] })
}
const saida = []
for (const { e, linhas } of rios.values()) {
  // Há rios de mesmo nome longe dali (Colorado, Negro): fica o que passa perto da coordenada e o que emenda nele.
  const dentro = linhas.filter((l) => toca(l, e.pontos, PERTO))
  let fora = linhas.filter((l) => !dentro.includes(l))
  for (let antes = -1; antes !== fora.length;) {
    antes = fora.length
    const emendam = fora.filter((l) => dentro.some((d) => toca([l[0], l.at(-1)], d, EMENDA)))
    dentro.push(...emendam)
    fora = fora.filter((l) => !emendam.includes(l))
  }
  if (!dentro.length) continue
  if (fora.length) console.log('  fora de', e.nomes.en, fora.length, 'de', linhas.length)
  // Ponto a menos de ~4 km do anterior não aparece no mapa e dobraria o arquivo.
  const leve = (l) => l.filter((c, i) => {
    if (i > 0 && i < l.length - 1 && Math.hypot(c[0] - ultimo[0], c[1] - ultimo[1]) < 0.04) return false
    ultimo = c
    return true
  })
  let ultimo
  const nome = (t) => t[0].toUpperCase() + t.slice(1)
  saida.push({ id: e.id, pt: nome(e.nomes.pt), en: e.nomes.en, es: e.nomes.es, ...(INCOMPLETO.has(e.nomes.en) && { raro: true }), geometry: { type: 'MultiLineString', coordinates: dentro.map((t) => leve(t).map((c) => c.map((v) => Math.round(v * 100) / 100))) } })
}
if (saida.length < 60) throw new Error('poucos rios: ' + saida.length)
writeFileSync('src/data/rios.json', JSON.stringify(saida) + '\n')
console.log(saida.length, 'de', trechos.size, saida.map((r) => r.pt).join(' | '))
