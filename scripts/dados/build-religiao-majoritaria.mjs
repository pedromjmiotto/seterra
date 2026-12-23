// Religião majoritária por país (2010), das projeções do Pew Research Center via datasets/world-religion-projections (CC BY 4.0).
// Lê data/fontes/world-religion-projections-rounded_percentage.csv (rounded_percentage.csv). Gera src/data/religiaoMajoritaria.json.
import { readFileSync, writeFileSync } from 'node:fs'
const nomes = new Intl.DisplayNames(['en'], { type: 'region' })
const porNome = new Map()
// Só os países do jogo: o Node também dá nome a códigos que não existem mais (SU para a Rússia), e eles tomavam o lugar dos atuais.
const doJogo = JSON.parse(readFileSync('src/data/world.json', 'utf8')).flatMap((c) => c.subregioes.flatMap((s) => s.paises.map((p) => p.alpha2)))
for (const c of doJogo) porNome.set(nomes.of(c), c)
const MANUAL = { 'Antigua and Barbuda': 'AG', 'Bosnia-Herzegovina': 'BA', 'Republic of the Congo': 'CG', 'Democratic Republic of the Congo': 'CD', 'Ivory Coast': 'CI', 'Congo': 'CG', 'Democratic Republic of Congo': 'CD', 'DR Congo': 'CD', 'Czech Republic': 'CZ', 'South Korea': 'KR', 'North Korea': 'KP', 'Russia': 'RU', 'Vietnam': 'VN', 'Syria': 'SY', 'Iran': 'IR', 'Laos': 'LA', 'Bolivia': 'BO', 'Venezuela': 'VE', 'Tanzania': 'TZ', 'Moldova': 'MD', 'Macedonia': 'MK', 'Palestinian territories': 'PS', 'Taiwan': 'TW', 'Brunei': 'BN', 'Cape Verde': 'CV', 'Swaziland': 'SZ', 'Myanmar (Burma)': 'MM', 'United States': 'US', 'Micronesia': 'FM', 'Federated States of Micronesia': 'FM', 'Burma (Myanmar)': 'MM', 'Republic of Macedonia': 'MK', 'St. Kitts and Nevis': 'KN', 'St. Vincent and the Grenadines': 'VC', 'Trinidad and Tobago': 'TT', 'Turkey': 'TR', 'Sao Tome and Principe': 'ST', 'Côte d\'Ivoire': 'CI' }
const pt = { Buddhists: 'Budistas', Christians: 'Cristãos', 'Folk Religions': 'Religiões populares', Hindus: 'Hindus', Jews: 'Judeus', Muslims: 'Muçulmanos', 'Other Religions': 'Outras religiões', Unaffiliated: 'Sem religião' }
const en = { Buddhists: 'Buddhists', Christians: 'Christians', 'Folk Religions': 'Folk religions', Hindus: 'Hindus', Jews: 'Jews', Muslims: 'Muslims', 'Other Religions': 'Other religions', Unaffiliated: 'Unaffiliated' }
const linhas = readFileSync('data/fontes/world-religion-projections-rounded_percentage.csv', 'utf8').trim().split('\n')
const cab = linhas[0].split(',')
const saida = []
const sem = []
const semMaioria = []
for (const l of linhas.slice(1)) {
  const c = l.split(',')
  if (c[0] !== '2010') continue
  const pais = c[2]?.trim()
  if (!pais || c[1].trim() === '' ) continue
  const cod = porNome.get(pais) ?? MANUAL[pais]
  if (!cod) { sem.push(pais); continue }
  const valores = cab.slice(3).map((k, i) => [k, Number(c[i + 3])])
  const [k, v] = valores.reduce((a, b) => (b[1] > a[1] ? b : a))
  const segunda = Math.max(...valores.filter(([x]) => x !== k).map(([, n]) => n))
  // Majoritária é mais da metade: na Nigéria (49,3% e 48,8%) a pergunta não teria resposta certa.
  // Com menos de 10 pontos de vantagem (Bósnia, Países Baixos), a resposta pode ter mudado desde 2010.
  if (v <= 50 || v - segunda < 10) { semMaioria.push(cod); continue }
  saida.push({ cca2: cod, categoria: k, pt: pt[k], en: en[k], percentual: v })
}
writeFileSync('src/data/religiaoMajoritaria.json', JSON.stringify(saida) + '\n')
console.log('paises:', saida.length, 'sem codigo:', sem.length, sem.join(' | '), 'sem maioria:', semMaioria.join(' '), 'faltam:', doJogo.filter((c) => !saida.some((s) => s.cca2 === c)).join(' ') || 'nenhum')
