// Dias da semana e meses nos idiomas que o navegador não traz (sem isto o calendário mostrava "M12" ou o idioma do aparelho).
// Fonte: Unicode CLDR, pela base de idiomas completa que já vem no Node. Uso: node scripts/dados/build-nomes-datas.mjs
import { writeFileSync } from 'node:fs'

const saida = {}
for (const l of ['az', 'ha', 'uz', 'yo']) {
  if (!Intl.DateTimeFormat.supportedLocalesOf([l]).length) throw new Error(`Este Node não traz o idioma ${l}`)
  const maiuscula = (t) => t.charAt(0).toLocaleUpperCase(l) + t.slice(1)
  saida[l] = {
    dias: Array.from({ length: 7 }, (_, i) => new Date(2026, 0, 4 + i).toLocaleDateString(l, { weekday: 'short' })),
    meses: Array.from({ length: 12 }, (_, i) => maiuscula(new Date(2026, i, 1).toLocaleDateString(l, { month: 'long' }))),
  }
}
writeFileSync('src/data/nomesDatas.json', JSON.stringify(saida, null, 1) + '\n')
console.log(`CLDR ${process.versions.cldr}:`, Object.keys(saida).join(' '))
