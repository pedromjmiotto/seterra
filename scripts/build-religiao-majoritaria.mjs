// Religião majoritária por país (2010), das projeções do Pew Research Center via datasets/world-religion-projections (CC BY 4.0).
// Lê src/data/source/world-religion-projections-rounded_percentage.csv (rounded_percentage.csv). Gera src/data/religiaoMajoritaria.json.
import { readFileSync, writeFileSync } from 'node:fs'
const nomes = new Intl.DisplayNames(['en'], { type: 'region' })
const porNome = new Map()
for (let a = 0; a < 26; a++) for (let b = 0; b < 26; b++) {
  const c = String.fromCharCode(65 + a) + String.fromCharCode(65 + b)
  const n = nomes.of(c)
  if (n && n !== c) porNome.set(n, c)
}
const MANUAL = { 'Antigua and Barbuda': 'AG', 'Bosnia-Herzegovina': 'BA', 'Republic of the Congo': 'CG', 'Democratic Republic of the Congo': 'CD', 'Ivory Coast': 'CI', 'Congo': 'CG', 'Democratic Republic of Congo': 'CD', 'DR Congo': 'CD', 'Czech Republic': 'CZ', 'South Korea': 'KR', 'North Korea': 'KP', 'Russia': 'RU', 'Vietnam': 'VN', 'Syria': 'SY', 'Iran': 'IR', 'Laos': 'LA', 'Bolivia': 'BO', 'Venezuela': 'VE', 'Tanzania': 'TZ', 'Moldova': 'MD', 'Macedonia': 'MK', 'Palestinian territories': 'PS', 'Taiwan': 'TW', 'Brunei': 'BN', 'Cape Verde': 'CV', 'Swaziland': 'SZ', 'Myanmar (Burma)': 'MM', 'United States': 'US', 'Micronesia': 'FM', 'Côte d\'Ivoire': 'CI' }
const pt = { Buddhists: 'Budistas', Christians: 'Cristãos', 'Folk Religions': 'Religiões populares', Hindus: 'Hindus', Jews: 'Judeus', Muslims: 'Muçulmanos', 'Other Religions': 'Outras religiões', Unaffiliated: 'Sem religião' }
const en = { Buddhists: 'Buddhists', Christians: 'Christians', 'Folk Religions': 'Folk religions', Hindus: 'Hindus', Jews: 'Jews', Muslims: 'Muslims', 'Other Religions': 'Other religions', Unaffiliated: 'Unaffiliated' }
const linhas = readFileSync('src/data/source/world-religion-projections-rounded_percentage.csv', 'utf8').trim().split('\n')
const cab = linhas[0].split(',')
const saida = []
const sem = []
for (const l of linhas.slice(1)) {
  const c = l.split(',')
  if (c[0] !== '2010') continue
  const pais = c[2]?.trim()
  if (!pais || c[1].trim() === '' ) continue
  const cod = porNome.get(pais) ?? MANUAL[pais]
  if (!cod) { sem.push(pais); continue }
  const valores = cab.slice(3).map((k, i) => [k, Number(c[i + 3])])
  const [k, v] = valores.reduce((a, b) => (b[1] > a[1] ? b : a))
  saida.push({ cca2: cod, categoria: k, pt: pt[k], en: en[k], percentual: v })
}
writeFileSync('src/data/religiaoMajoritaria.json', JSON.stringify(saida) + '\n')
console.log('paises:', saida.length, 'sem codigo:', sem.length, sem.slice(0, 12).join(' | '))
