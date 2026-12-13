// Gera src/data/study/<sub-região>.json a partir da divisão oficial da ONU (M49), em src/data/source/m49-iso.csv.
// Os campos de conteúdo (pista, mnemônico, curiosidade) são escritos pelo usuário: se o arquivo já existe, o conteúdo é preservado.
import { readFileSync, writeFileSync, mkdirSync, existsSync, readdirSync, unlinkSync } from 'node:fs'

const SAIDA = 'src/data/study'
const mundo = JSON.parse(readFileSync('src/data/world.json', 'utf8'))
const noMundo = new Set(mundo.flatMap((c) => c.subregioes.flatMap((s) => s.paises.map((p) => p.alpha2))))

// Linha CSV com campos entre aspas (vírgulas dentro de nomes).
const linhas = readFileSync('src/data/source/m49-iso.csv', 'utf8').split('\n').slice(1).filter(Boolean)
const csv = linhas.map((l) => l.match(/("([^"]*)"|[^,]*)(,|$)/g).map((c) => c.replace(/,$/, '').replace(/^"|"$/g, '')))
const cab = readFileSync('src/data/source/m49-iso.csv', 'utf8').split('\n')[0].split(',')
const col = (n) => cab.indexOf(n)
// Países fora da M49 (lukes): mesma classificação manual do build-world.mjs.
for (const [nome, alpha2, alpha3, reg, sub] of [['Taiwan', 'TW', 'TWN', 'Asia', 'Eastern Asia'], ['Kosovo', 'XK', 'UNK', 'Europe', 'Southern Europe']]) {
  const linha = cab.map(() => '')
  linha[col('name')] = nome
  linha[col('alpha-2')] = alpha2
  linha[col('alpha-3')] = alpha3
  linha[col('region')] = reg
  linha[col('sub-region')] = sub
  csv.push(linha)
}

// Continente (nome em português) → sub-regiões oficiais da ONU, com os nomes do arquivo M49.
const GRUPOS = [
  { continente: 'América', nome: 'América do Norte', regiao: 'Americas', sub: 'Northern America' },
  { continente: 'América', nome: 'Caribe', regiao: 'Americas', sub: 'Latin America and the Caribbean', inter: 'Caribbean' },
  { continente: 'América', nome: 'América Central', regiao: 'Americas', sub: 'Latin America and the Caribbean', inter: 'Central America' },
  { continente: 'América', nome: 'América do Sul', regiao: 'Americas', sub: 'Latin America and the Caribbean', inter: 'South America' },
  { continente: 'Europa', nome: 'Europa Setentrional', regiao: 'Europe', sub: 'Northern Europe' },
  { continente: 'Europa', nome: 'Europa Ocidental', regiao: 'Europe', sub: 'Western Europe' },
  { continente: 'Europa', nome: 'Europa Oriental', regiao: 'Europe', sub: 'Eastern Europe' },
  { continente: 'Europa', nome: 'Europa Meridional', regiao: 'Europe', sub: 'Southern Europe' },
  { continente: 'África', nome: 'África Setentrional', regiao: 'Africa', sub: 'Northern Africa' },
  { continente: 'África', nome: 'África Ocidental', regiao: 'Africa', sub: 'Sub-Saharan Africa', inter: 'Western Africa' },
  { continente: 'África', nome: 'África Central', regiao: 'Africa', sub: 'Sub-Saharan Africa', inter: 'Middle Africa' },
  { continente: 'África', nome: 'África Oriental', regiao: 'Africa', sub: 'Sub-Saharan Africa', inter: 'Eastern Africa' },
  { continente: 'África', nome: 'África Meridional', regiao: 'Africa', sub: 'Sub-Saharan Africa', inter: 'Southern Africa' },
  { continente: 'Ásia', nome: 'Ásia Central', regiao: 'Asia', sub: 'Central Asia' },
  { continente: 'Ásia', nome: 'Ásia Oriental', regiao: 'Asia', sub: 'Eastern Asia' },
  { continente: 'Ásia', nome: 'Sudeste Asiático', regiao: 'Asia', sub: 'South-eastern Asia' },
  { continente: 'Ásia', nome: 'Ásia Meridional', regiao: 'Asia', sub: 'Southern Asia' },
  { continente: 'Ásia', nome: 'Ásia Ocidental', regiao: 'Asia', sub: 'Western Asia' },
  { continente: 'Oceania', nome: 'Austrália e Nova Zelândia', regiao: 'Oceania', sub: 'Australia and New Zealand' },
  { continente: 'Oceania', nome: 'Melanésia', regiao: 'Oceania', sub: 'Melanesia' },
  { continente: 'Oceania', nome: 'Micronésia', regiao: 'Oceania', sub: 'Micronesia' },
  { continente: 'Oceania', nome: 'Polinésia', regiao: 'Oceania', sub: 'Polynesia' },
]

const slug = (s) => s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '')
mkdirSync(SAIDA, { recursive: true })
const usados = new Set()

for (const g of GRUPOS) {
  const alpha2s = csv
    .filter((c) => c[col('region')] === g.regiao && c[col('sub-region')] === g.sub && (!g.inter || c[col('intermediate-region')] === g.inter))
    .map((c) => c[col('alpha-2')])
    .filter((a) => noMundo.has(a))
  const arq = `${SAIDA}/${slug(g.nome)}.json`
  usados.add(arq)
  const antigo = existsSync(arq) ? JSON.parse(readFileSync(arq, 'utf8')) : { paises: [] }
  const porCodigo = new Map(antigo.paises.map((p) => [p.alpha2, p]))
  const dados = {
    subregiao: g.nome,
    continente: g.continente,
    paises: alpha2s.map((a) => porCodigo.get(a) ?? { alpha2: a, pistaVisual: '', mnemonico: '', curiosidade: '' }),
  }
  writeFileSync(arq, JSON.stringify(dados, null, 2) + '\n')
}

// Remove arquivos da divisão antiga (sem conteúdo escrito) que não existem mais.
for (const f of readdirSync(SAIDA)) {
  const caminho = `${SAIDA}/${f}`
  if (!usados.has(caminho)) {
    const d = JSON.parse(readFileSync(caminho, 'utf8'))
    const temConteudo = d.paises.some((p) => p.pistaVisual || p.mnemonico || p.curiosidade)
    if (temConteudo) console.warn('ATENÇÃO: arquivo antigo com conteúdo escrito, não removido:', caminho)
    else unlinkSync(caminho)
  }
}
console.log('estrutura de estudo (ONU M49) gerada em', SAIDA, '—', GRUPOS.length, 'sub-regiões')
