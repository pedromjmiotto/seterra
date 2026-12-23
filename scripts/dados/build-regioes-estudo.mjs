// Gera src/data/nomesRegioes.json: nomes das regiões do modo estudo (divisão da ONU, M49) nos idiomas do app, menos pt.
// Fonte: Unicode CLDR (Unicode License v3), na versão que vem com o Node, pelo código M49 de cada região.
// Fica de fora a região que os textos do app já traduzem (`regioes` em src/i18n), que vale primeiro. América e Caribe também vêm de lá (src/data/nomesRegioes.ts).
import { readdirSync, readFileSync, writeFileSync } from 'node:fs'

const IDIOMAS = ['en', 'es', 'fr', 'de', 'it', 'nl', 'pl', 'ro', 'cs', 'sv', 'hu', 'id', 'sw', 'ha', 'yo', 'az', 'uz', 'fil']
const CODIGOS = {
  'América Central': '013',
  'África Central': '017', 'África Meridional': '018', 'África Ocidental': '011', 'África Oriental': '014', 'África Setentrional': '015',
  'Ásia Meridional': '034', 'Europa Meridional': '039', 'Europa Setentrional': '154',
  'Austrália e Nova Zelândia': '053', Melanésia: '054', Micronésia: '057', Polinésia: '061',
}
const doApp = readFileSync('src/i18n/pt.ts', 'utf8').split('regioes: {')[1].split('}')[0]
const doEstudo = readdirSync('src/data/study').map((f) => JSON.parse(readFileSync(`src/data/study/${f}`, 'utf8')).subregiao)
const faltam = doEstudo.filter((n) => n !== 'Caribe' && !CODIGOS[n] && !doApp.includes(`'${n}':`))
if (faltam.length) throw new Error('sem código: ' + faltam.join(', '))

const saida = {}
for (const l of IDIOMAS) {
  const nomes = new Intl.DisplayNames([l], { type: 'region', fallback: 'none' })
  if (nomes.resolvedOptions().locale !== l) throw new Error('o Node não tem o idioma ' + l)
  for (const [pt, codigo] of Object.entries(CODIGOS)) {
    const n = nomes.of(codigo)
    if (n) (saida[pt] ??= {})[l] = n[0].toUpperCase() + n.slice(1)
    else console.log('sem nome:', l, pt)
  }
}
writeFileSync('src/data/nomesRegioes.json', JSON.stringify(saida) + '\n')
console.log('CLDR', process.versions.cldr, Object.keys(saida).length, 'regiões')
