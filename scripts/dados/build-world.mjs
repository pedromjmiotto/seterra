// Gera src/data/world.json (continente > sub-região > país) e docs/planos/REVISAO_MUNDO.md a partir de data/fontes/.
// Fontes: mledoze/countries (ODbL), UN M49 via lukes/ISO-3166 (ver DATA_SOURCES.md), Natural Earth (domínio público).
import { readFileSync, writeFileSync } from 'node:fs'
import { CAPITAIS_PT } from './capitais-pt.mjs'

// Correções da fonte: Astana é o nome oficial; Johannesburg não é capital; Nauru e Palestina não têm capital.
const GRAFIA_BR = new Set(['SI','EE','LV','MK','MC','PL','RO','IR','VN','AM','AZ','YE','MG','KE','PE','CZ','BY','VC','TT','TW','BW','MW','ZW','DJ'])
const NOME_CORRIGIDO = { 'Nur-Sultan': 'Astana' }
const CAPITAL_EXCLUIDA = ['Johannesburg']
const SEM_CAPITAL = ['NRU', 'PSE']
// Capitais oficiais onde a Natural Earth traz outra cidade ou uma lista com mais de uma.
// coordenadaDe: a Natural Earth não traz o ponto da capital oficial; usa o ponto indicado (nota no DATA_SOURCES.md).
const CAPITAIS_OFICIAIS = {
  BEN: [{ ne: 'Porto-Novo' }],
  TZA: [{ ne: 'Dodoma' }],
  CIV: [{ ne: 'Yamoussoukro' }],
  MMR: [{ ne: 'Naypyidaw' }],
  LKA: [{ ne: 'Sri Jayawardenepura Kotte' }],
  BDI: [{ ne: 'Gitega' }],
  AND: [{ ne: 'Andorra', nome: 'Andorra la Vella' }],
  PLW: [{ ne: 'Melekeok', nome: 'Ngerulmud', coordenadaDe: 'Melekeok' }],
  // Saara Ocidental: a Natural Earth põe a capital sob Marrocos (ponto de Laayoune).
  ESH: [{ ne: 'Laayoune', nome: 'El Aaiún', coordenadaDe: 'Laayoune', adm0: 'MAR' }],
  // Kosovo: a Natural Earth usa o código KOS.
  UNK: [{ ne: 'Pristina', adm0: 'KOS' }],
  // Capital nova, ausente na Natural Earth: nome e ponto da Wikidata (Q1140136).
  GNQ: [{ ne: 'Ciudad de la Paz', ponto: { latitude: 1.591667, longitude: 10.822222 } }],
}

const SRC = 'data/fontes'
const paises = JSON.parse(readFileSync('src/data/fontes/countries.json', 'utf8'))
const cidades = JSON.parse(readFileSync(`${SRC}/ne_10m_populated_places_simple.geojson`, 'utf8')).features.map((f) => f.properties)

// CSV simples com aspas (sem vírgulas dentro de campos, exceto entre aspas).
const [cab, ...linhas] = readFileSync(`${SRC}/m49-iso.csv`, 'utf8').trim().split('\n')
const campos = cab.split(',')
const m49 = new Map(
  linhas.map((l) => {
    const v = l.match(/("[^"]*"|[^,]*)/g).filter((_, i) => i % 2 === 0).map((s) => s.replace(/"/g, ''))
    const o = Object.fromEntries(campos.map((c, i) => [c, v[i]]))
    return [o['alpha-3'], o]
  }),
)

// Escopo: 193 membros da ONU + Vaticano + Palestina. mledoze marca o Vaticano como membro; ele não é.
// Incluídos fora da ONU: Taiwan, Saara Ocidental e Kosovo (pedido do usuário). Fonte: mledoze (countries.json).
const NAO_MEMBROS_INCLUIDOS = ['TWN', 'ESH', 'UNK']
const escopo = paises.filter((p) => (p.unMember && p.cca3 !== 'VAT') || p.cca3 === 'VAT' || p.cca3 === 'PSE' || NAO_MEMBROS_INCLUIDOS.includes(p.cca3))

// Mapa M49 -> grupos pedidos. Sub-regiões M49 são a base; "Latin America and the Caribbean" usa a intermediária.
function grupoDe(linha) {
  const sub = linha['sub-region']
  const inter = linha['intermediate-region']
  if (sub === 'Sub-Saharan Africa') return inter === 'Eastern Africa' || inter === 'Southern Africa' ? 'África (do centro ao sul)' : 'África (do centro ao norte)'
  if (sub === 'Latin America and the Caribbean') return inter === 'Central America' || inter === 'Caribbean' ? 'América Central (incl. Caribe)' : 'América do Sul'
  const mapa = {
    'South America': 'América do Sul',
    'Central America': 'América Central (incl. Caribe)',
    Caribbean: 'América Central (incl. Caribe)',
    'Northern America': 'América do Norte',
    'Western Europe': 'Europa Ocidental',
    'Northern Europe': 'Europa Ocidental',
    'Southern Europe': 'Europa Ocidental',
    'Eastern Europe': 'Europa Oriental',
    'Northern Africa': 'África (do centro ao norte)',
    'Western Africa': 'África (do centro ao norte)',
    'Middle Africa': 'África (do centro ao norte)',
    'Eastern Africa': 'África (do centro ao sul)',
    'Southern Africa': 'África (do centro ao sul)',
    'Central Asia': 'Ásia Central',
    'Eastern Asia': 'Ásia Oriental',
    'Southern Asia': 'Ásia do Sul',
    'South-eastern Asia': 'Sudeste Asiático',
    'Western Asia': 'Ásia Ocidental',
    'Australia and New Zealand': 'Oceania',
    Melanesia: 'Oceania',
    Micronesia: 'Oceania',
    Polynesia: 'Oceania',
  }
  return mapa[sub] ?? `NÃO MAPEADO: ${sub}`
}

const ORDEM_CONTINENTE = ['Europa', 'Ásia', 'África', 'Américas', 'Oceania']
const CONTINENTE = { Europe: 'Europa', Asia: 'Ásia', Africa: 'África', Americas: 'Américas', Oceania: 'Oceania' }

// Sem linha na M49 (lukes): classificação manual, a revisar (ver DATA_SOURCES.md).
m49.set('TWN', { region: 'Asia', 'sub-region': 'Eastern Asia', 'intermediate-region': '' })
m49.set('UNK', { region: 'Europe', 'sub-region': 'Southern Europe', 'intermediate-region': '' })

const itens = escopo.map((p) => {
  const linha = m49.get(p.cca3)
  if (!linha) throw new Error(`Sem M49 para ${p.cca3}`)
  const capitais = (CAPITAIS_OFICIAIS[p.cca3] ?? cidades
    .filter((c) => c.featurecla === 'Admin-0 capital' && c.adm0_a3 === p.cca3 && !CAPITAL_EXCLUIDA.includes(c.name))
    .map((c) => ({ ne: c.name })))
    .map((o) => {
      const mesmoNome = cidades.filter((x) => x.name === (o.coordenadaDe ?? o.ne) && x.adm0_a3 === (o.adm0 ?? p.cca3))
      // Duas cidades com o mesmo nome (Niamey): vale a que a fonte marca como capital do país.
      const c = o.ponto ?? mesmoNome.find((x) => x.featurecla === 'Admin-0 capital') ?? mesmoNome[0]
      const nome = o.nome ?? NOME_CORRIGIDO[o.ne] ?? o.ne
      return { nome, nomePt: CAPITAIS_PT[nome] ?? null, lat: c.latitude, lon: c.longitude }
    })
  return {
    numerico: p.ccn3,
    alpha2: p.cca2,
    alpha3: p.cca3,
    // Grafia de Portugal na fonte: nestes, o nome em pt-BR do CLDR.
      nome: (GRAFIA_BR.has(p.cca2) ? new Intl.DisplayNames('pt-BR', { type: 'region' }).of(p.cca2) : p.translations?.por?.common) ?? null,
    apelidos: p.translations?.por?.official ? [p.translations.por.official] : [],
    capitais,
    bandeira: p.cca2.toLowerCase(),
    ...(SEM_CAPITAL.includes(p.cca3) ? { capitalInexistente: true } : {}),
    continente: CONTINENTE[linha.region] ?? linha.region,
    subregiao: grupoDe(linha),
    subregiaoM49: linha['sub-region'] || linha['intermediate-region'],
  }
})

// Hierarquia continente > sub-região > país.
const mundo = ORDEM_CONTINENTE.map((continente) => ({
  continente,
  subregioes: [...new Set(itens.filter((i) => i.continente === continente).map((i) => i.subregiao))].map((nome) => ({
    nome,
    paises: itens
      .filter((i) => i.continente === continente && i.subregiao === nome)
      .sort((a, b) => (a.nome ?? '').localeCompare(b.nome ?? '', 'pt')),
  })),
}))

writeFileSync('src/data/world.json', JSON.stringify(mundo, null, 2) + '\n')

// Tabela para revisão.
const linhasMd = ['# Revisão: países > sub-regiões', '', `Total: ${itens.length} países.`, '']
for (const c of mundo) {
  for (const s of c.subregioes) {
    linhasMd.push(`## ${c.continente} — ${s.nome} (${s.paises.length})`, '', '| País | ISO3 | Sub-região M49 | Capitais (Natural Earth) |', '|---|---|---|---|')
    for (const p of s.paises) {
      const caps = p.capitais.length ? p.capitais.map((k) => k.nome).join(', ') : '**PENDENTE**'
      linhasMd.push(`| ${p.nome} | ${p.alpha3} | ${p.subregiaoM49} | ${caps} |`)
    }
    linhasMd.push('')
  }
}
writeFileSync('docs/planos/REVISAO_MUNDO.md', linhasMd.join('\n') + '\n')

const porSub = mundo.flatMap((c) => c.subregioes.map((s) => `${s.nome}: ${s.paises.length}`))
console.log(porSub.join('\n'))
console.log(`Total: ${itens.length}`)
