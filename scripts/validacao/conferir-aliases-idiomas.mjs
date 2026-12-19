// Apelidos em inglês e espanhol: o apelido e o nome oficial (i18n-iso-countries) têm que cair no MESMO artigo
// da Wikipédia do idioma. Grava src/data/aliasesIdiomas.json.
import { readFileSync, writeFileSync } from 'node:fs'
import countries from 'i18n-iso-countries'

const candidatos = JSON.parse(readFileSync('scripts/dados/apelidos-candidatos-idiomas.json', 'utf8'))
const saida = {}
for (const [idioma, lista] of Object.entries(candidatos)) {
  countries.registerLocale(JSON.parse(readFileSync(`node_modules/i18n-iso-countries/langs/${idioma}.json`, 'utf8')))
  const oficial = (a2) => countries.getName(a2, idioma)
  const titulos = [...new Set([...Object.keys(lista), ...Object.values(lista).map(oficial)])]
  const red = new Map()
  const existe = new Set()
  for (let i = 0; i < titulos.length; i += 40) {
    const url = `https://${idioma}.wikipedia.org/w/api.php?action=query&format=json&redirects=1&titles=${encodeURIComponent(titulos.slice(i, i + 40).join('|'))}`
    const j = await (await fetch(url, { headers: { 'User-Agent': 'DataCheck/1.0 (local build)' } })).json()
    for (const r of j.query.redirects ?? []) red.set(r.from, r.to)
    for (const p of Object.values(j.query.pages)) if (!('missing' in p)) existe.add(p.title)
  }
  const alvo = (t) => (existe.has(red.get(t) ?? t) ? (red.get(t) ?? t) : null)
  saida[idioma] = {}
  for (const [apelido, a2] of Object.entries(lista)) {
    const ok = alvo(apelido) !== null && alvo(apelido) === alvo(oficial(a2))
    console.log(`${ok ? 'OK   ' : 'FALHA'} ${idioma} ${apelido} -> ${oficial(a2)} [${alvo(apelido)} / ${alvo(oficial(a2))}]`)
    if (ok) saida[idioma][apelido] = a2
  }
}
writeFileSync('src/data/aliasesIdiomas.json', JSON.stringify(saida, null, 1) + '\n')
