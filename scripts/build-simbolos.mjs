// Gera src/data/simbolosPaises.json: animal símbolo e pratos típicos, das listas "List of national animals" e
// "National dish" da Wikipédia em inglês (CC BY-SA 4.0). Nomes em pt/es vêm dos artigos correspondentes (langlinks);
// sem artigo, fica o nome em inglês. A consulta fica salva em src/data/source/wikipedia-simbolos.json;
// para consultar de novo, apague o arquivo.
import { existsSync, readFileSync, writeFileSync } from 'node:fs'

const FONTE = 'src/data/source/wikipedia-simbolos.json'
const paises = JSON.parse(readFileSync('src/data/source/countries.json', 'utf8'))
const nossos = JSON.parse(readFileSync('src/data/world.json', 'utf8')).flatMap((c) => c.subregioes.flatMap((s) => s.paises.map((p) => p.alpha2)))
// Nomes usados pelas listas que diferem do mledoze.
const APELIDOS = { 'The Bahamas': 'BS', 'The Gambia': 'GM', "Côte d'Ivoire": 'CI', 'Ivory Coast': 'CI', 'Democratic Republic of the Congo': 'CD', 'Republic of the Congo': 'CG', Congo: 'CG', 'East Timor': 'TL', 'Federated States of Micronesia': 'FM', 'São Tomé and Príncipe': 'ST', 'Holy See': 'VA', Turkey: 'TR', Czechia: 'CZ', 'Czech Republic': 'CZ', Eswatini: 'SZ', 'North Macedonia': 'MK', 'Cape Verde': 'CV', 'People\'s Republic of China': 'CN', 'Georgia (country)': 'GE', 'Republic of Ireland': 'IE', 'State of Palestine': 'PS' }
const codigo = (nome) => APELIDOS[nome] ?? paises.find((p) => p.name.common === nome || p.name.official === nome)?.cca2
const maiuscula = (s) => s[0].toUpperCase() + s.slice(1)
const LINK = /\[\[([^\]|#]+)(?:#[^\]|]*)?(?:\|[^\]]*)?\]\]/g

const espera = (ms) => new Promise((ok) => setTimeout(ok, ms))
async function api(lang, params) {
  let r
  // A Wikipédia limita o ritmo (429): espera e tenta de novo.
  for (let i = 0; i < 6; i++) {
    await espera(i ? 15000 * i : 1500)
    r = await fetch(`https://${lang}.wikipedia.org/w/api.php`, { method: 'POST', headers: { 'User-Agent': 'DataCheck/1.0 (local build)' }, body: new URLSearchParams({ format: 'json', formatversion: '2', ...params }) })
    if (r.status !== 429) break
  }
  if (!r.ok) throw new Error('Wikipédia: ' + r.status)
  return r.json()
}
const texto = async (titulo) => (await api('en', { action: 'query', prop: 'revisions', rvprop: 'content', rvslots: 'main', titles: titulo })).query.pages[0].revisions[0].slots.main.content.replace(/<ref[^>]*\/>|<ref[\s\S]*?<\/ref>|<!--[\s\S]*?-->/g, '')

if (!existsSync(FONTE)) {
  // Animais: cada país é um modelo de bandeira ({{BRA}}); o modelo expandido dá o nome.
  const linhas = (await texto('List of national animals')).split(/\n\|-[^\n]*/)
  const siglas = [...new Set(linhas.join('\n').match(/\{\{[A-Z]{3}\}\}/g))]
  const expandido = (await api('en', { action: 'expandtemplates', prop: 'wikitext', text: siglas.join('\n@@\n') })).expandtemplates.wikitext.split('\n@@\n')
  const paisDaSigla = Object.fromEntries(siglas.map((s, i) => [s, [...expandido[i].matchAll(LINK)].map((m) => codigo(m[1])).find(Boolean)]))
  const animais = {}
  let atual
  for (const linha of linhas) {
    const sigla = linha.match(/\{\{[A-Z]{3}\}\}/)?.[0]
    if (sigla) atual = paisDaSigla[sigla]
    const m = [...linha.matchAll(LINK)].find((x) => !x[1].startsWith('File:'))
    if (!atual || !m || /Mythical|Coat of arms|Flag of/i.test(linha)) continue
    const item = { titulo: maiuscula(m[1].trim()), principal: /national animal/i.test(linha) }
    ;(animais[atual] ??= []).push(item)
  }
  // Pratos: "* [[País]]: [[prato]], [[outro]]".
  const pratos = {}
  const lista = (await texto('National dish')).split(/==\s*By country\s*==/)[1].split(/\n==[^=]/)[0]
  for (const linha of lista.split('\n')) {
    const [, pais, resto] = linha.match(/^\*\s*\[\[([^\]]+)\]\]\s*:(.*)/) ?? []
    const a2 = pais && codigo(pais.split('|')[0])
    if (!a2) continue
    pratos[a2] = [...resto.matchAll(LINK)].filter((m) => !m[1].startsWith('File:')).slice(0, 2).map((m) => maiuscula(m[1].trim()))
  }
  const escolhidos = Object.fromEntries(Object.entries(animais).map(([a2, l]) => [a2, (l.find((x) => x.principal) ?? l[0]).titulo]))
  const titulos = [...new Set([...Object.values(escolhidos), ...Object.values(pratos).flat()])]
  const nomes = {}
  for (const lang of ['pt', 'es']) {
    for (let i = 0; i < titulos.length; i += 40) {
      let cont = {}
      do {
        const r = await api('en', { action: 'query', prop: 'langlinks', lllang: lang, lllimit: 'max', redirects: '1', titles: titulos.slice(i, i + 40).join('|'), ...cont })
        const volta = new Map([...(r.query.normalized ?? []), ...(r.query.redirects ?? [])].map((x) => [x.from, x.to]))
        for (const t of titulos.slice(i, i + 40)) {
          let fim = volta.get(t) ?? t
          fim = volta.get(fim) ?? fim
          const achado = r.query.pages.find((p) => p.title === fim)?.langlinks?.[0].title
          if (achado) (nomes[t] ??= {})[lang] = achado
        }
        cont = r.continue
      } while (cont)
    }
  }
  // Artigo titulado pelo nome científico (ex.: "Panthera onca"): usa o nome popular da Wikidata, se houver.
  const animaisTitulos = Object.values(escolhidos)
  for (let i = 0; i < animaisTitulos.length; i += 40) {
    const lote = animaisTitulos.slice(i, i + 40)
    const r = await api('en', { action: 'query', redirects: '1', titles: lote.join('|') })
    const volta = new Map([...(r.query.normalized ?? []), ...(r.query.redirects ?? [])].map((x) => [x.from, x.to]))
    const canonico = lote.map((t) => volta.get(volta.get(t) ?? t) ?? volta.get(t) ?? t)
    const wd = await fetch('https://www.wikidata.org/w/api.php?' + new URLSearchParams({ action: 'wbgetentities', format: 'json', sites: 'enwiki', titles: canonico.join('|'), props: 'labels|claims|sitelinks' }), { headers: { 'User-Agent': 'DataCheck/1.0 (local build)' } })
    for (const e of Object.values((await wd.json()).entities)) {
      const t = lote[canonico.indexOf(e.sitelinks?.enwiki?.title)]
      const cientifico = e.claims?.P225?.[0]?.mainsnak.datavalue?.value
      if (!t || !cientifico) continue
      for (const [lang, rotulos] of [['pt', ['pt-br', 'pt']], ['es', ['es']]]) {
        if (nomes[t]?.[lang] !== cientifico) continue
        const popular = rotulos.map((l) => e.labels[l]?.value).find((v) => v && v !== cientifico)
        if (popular) nomes[t][lang] = popular
      }
    }
  }
  writeFileSync(FONTE, JSON.stringify({ consultadoEm: new Date().toISOString().slice(0, 10), animais: escolhidos, pratos, nomes }, null, 1) + '\n')
}

const fonte = JSON.parse(readFileSync(FONTE, 'utf8'))
const limpo = (s) => maiuscula(s.replace(/\s*\([^)]*\)$/, ''))
const nome = (t) => ({ pt: limpo(fonte.nomes[t]?.pt ?? t), en: limpo(t), es: limpo(fonte.nomes[t]?.es ?? t) })
const saida = {}
for (const a2 of nossos) {
  const animal = fonte.animais[a2]
  // Artigos genéricos ("culinária de…") não são um prato.
  const pratos = (fonte.pratos[a2] ?? []).filter((t) => !/cuisine|as food/i.test(t))
  if (animal || pratos.length) saida[a2] = { ...(animal ? { animal: nome(animal) } : {}), ...(pratos.length ? { pratos: pratos.map(nome) } : {}) }
}
// Revisão: nomes corrigidos e lacunas preenchidas do conhecimento do modelo (ver DATA_SOURCES.md).
for (const [a2, r] of Object.entries(JSON.parse(readFileSync('src/data/source/simbolos-revisao.json', 'utf8')))) saida[a2] = { ...saida[a2], ...r }
writeFileSync('src/data/simbolosPaises.json', JSON.stringify(saida) + '\n')
console.log('países:', nossos.length, '| sem animal:', nossos.filter((a) => !saida[a]?.animal).join(' '), '| sem prato:', nossos.filter((a) => !saida[a]?.pratos).join(' '))
