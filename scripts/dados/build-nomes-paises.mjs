// Gera src/data/nomesPaisesCldr.json: nomes de países nos idiomas do app que não são pt, en nem es.
// Fonte: Unicode CLDR (Unicode License v3), na versão que vem com o Node. Fica em arquivo porque nem todo celular traz os 16 idiomas.
import { readFileSync, writeFileSync } from 'node:fs'

const IDIOMAS = ['fr', 'de', 'it', 'nl', 'pl', 'ro', 'cs', 'sv', 'hu', 'id', 'sw', 'ha', 'yo', 'az', 'uz', 'fil']
// Nome curto do próprio CLDR, sem "Territórios": igual ao que o app usa em pt, en e es.
const CURTO = new Set(['PS'])
const codigos = Object.keys(JSON.parse(readFileSync('node_modules/i18n-iso-countries/langs/en.json', 'utf8')).countries)
const saida = {}
for (const l of IDIOMAS) {
  const nomes = (style) => new Intl.DisplayNames([l], { type: 'region', style, fallback: 'none' })
  if (nomes('long').resolvedOptions().locale !== l) throw new Error('o Node não tem o idioma ' + l)
  const [longo, curto] = [nomes('long'), nomes('short')]
  saida[l] = Object.fromEntries(codigos.map((a) => [a, (CURTO.has(a) ? curto : longo).of(a)]).filter(([, n]) => n))
}
writeFileSync('src/data/nomesPaisesCldr.json', JSON.stringify(saida) + '\n')
console.log('CLDR', process.versions.cldr, IDIOMAS.map((l) => `${l}:${Object.keys(saida[l]).length} PS=${saida[l].PS} MM=${saida[l].MM} CI=${saida[l].CI}`).join('\n'))
