// Fusos horários por país: número de deslocamentos UTC distintos em uso (14/12/2026, ao meio-dia UTC).
// Fonte: tz database da IANA (zone.tab, domínio público), baixado de github.com/eggert/tz em 2026-12-14
// e salvo em src/data/source/iana-zone.tab. Os deslocamentos são calculados pelo Intl do navegador/Node.
// Gera src/data/fusosPaises.json.
import { readFileSync, writeFileSync } from 'node:fs'
const data = new Date('2026-12-14T12:00:00Z')
const linhas = readFileSync('src/data/source/iana-zone.tab', 'utf8').split('\n').filter((l) => l && l[0] !== '#')
const porPais = new Map()
for (const l of linhas) {
  const [cod, , zona] = l.split('\t')
  const f = new Intl.DateTimeFormat('en-US', { timeZone: zona, timeZoneName: 'longOffset' }).formatToParts(data).find((p) => p.type === 'timeZoneName').value
  if (!porPais.has(cod)) porPais.set(cod, new Set())
  porPais.get(cod).add(f)
}
const saida = [...porPais].map(([cca2, s]) => ({ cca2, fusos: s.size }))
writeFileSync('src/data/fusosPaises.json', JSON.stringify(saida) + '\n')
console.log('paises:', saida.length, 'BR:', saida.find((p) => p.cca2 === 'BR')?.fusos, 'US:', saida.find((p) => p.cca2 === 'US')?.fusos, 'RU:', saida.find((p) => p.cca2 === 'RU')?.fusos)
