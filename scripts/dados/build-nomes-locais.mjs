// Nome oficial de cada país na língua dele, da Wikidata (CC0). Só entra o nome numa língua oficial do país.
// Com --so-correcoes, não baixa nada: só refaz as correções abaixo no arquivo que já existe.
// Saída: src/data/nomesLocais.json = { "DE": { "nome": "...", "lingua": "de" } }
import { readFileSync, writeFileSync } from 'node:fs'
let saida = {}
if (process.argv.includes('--so-correcoes')) saida = JSON.parse(readFileSync('src/data/nomesLocais.json', 'utf8'))
else {
  const UA = { 'User-Agent': 'DataCheck/1.0 (local build)', Accept: 'application/sparql-results+json' }
  const consulta = async (q) => {
    const r = await fetch('https://query.wikidata.org/sparql?query=' + encodeURIComponent(q), { headers: UA })
    if (!r.ok) throw new Error('Wikidata ' + r.status)
    return (await r.json()).results.bindings
  }
  const nomes = await consulta('SELECT ?iso ?nome WHERE { ?c wdt:P297 ?iso ; wdt:P31 wd:Q3624078 ; p:P1705 ?st . ?st ps:P1705 ?nome . }')
  const oficiais = await consulta('SELECT ?iso ?code WHERE { ?c wdt:P297 ?iso ; wdt:P31 wd:Q3624078 ; wdt:P37 ?lang . ?lang wdt:P424 ?code . }')
  const ofic = {}
  for (const b of oficiais) (ofic[b.iso.value] ??= new Set()).add(b.code.value)
  for (const b of nomes) {
    const lingua = b.nome['xml:lang']
    if (!lingua || !ofic[b.iso.value]?.has(lingua) || saida[b.iso.value]) continue
    saida[b.iso.value] = { nome: b.nome.value, lingua }
  }
}
// Nome do Unicode CLDR (vem no Node) onde a Wikidata erra ou não tem nome.
// Errados: San Marino ("San Marco"), Eritreia (grafia), Sri Lanka (falta o sinal que junta as letras), Mongólia (escrita vertical, ilegível deitada), Taiwan e Jamaica (língua minoritária).
// Butão continua sem nome: o jogo não tem fonte para a escrita dele.
const DO_CLDR = { SM: 'it', ER: 'ar', LK: 'si', MN: 'mn', TW: 'zh-Hant', JM: 'en', DK: 'da', BH: 'ar', QA: 'ar', CN: 'zh', BJ: 'fr', BF: 'fr', GH: 'en', NG: 'en', EH: 'ar', TG: 'fr', BW: 'en', UY: 'es', AU: 'en', TV: 'en' }
for (const [a, lingua] of Object.entries(DO_CLDR)) saida[a] = { nome: new Intl.DisplayNames([lingua], { type: 'region', fallback: 'none' }).of(a), lingua }
writeFileSync('src/data/nomesLocais.json', JSON.stringify(Object.fromEntries(Object.entries(saida).sort()), null, 1) + '\n')
console.log(Object.keys(saida).length, 'países')
