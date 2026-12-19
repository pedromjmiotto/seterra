// Resolve nomes (pt, ou en) e código ISO do país para os estreitos consultados no Wikidata.
// Entrada: data/fontes/wikidata-consultas/_l3/estreitos.json. Saída: data/fontes/wikidata-lote3/estreitos.json.
import { readFileSync, writeFileSync } from 'node:fs'
const brutos = JSON.parse(readFileSync('data/fontes/wikidata-consultas/_l3/estreitos.json', 'utf8'))
const ids = (v) => v.split('/').pop()
const pares = [...new Map(brutos.map((b) => [ids(b.x), ids(b.k)])).entries()].filter(([x, k]) => /^Q\d+$/.test(x) && /^Q\d+$/.test(k))
const cabecalho = { 'User-Agent': 'PeTerra-data/0.1 (projeto de quiz de geografia)' }
const pausa = (ms) => new Promise((r) => setTimeout(r, ms))
async function pedir(url) {
  for (let t = 0; t < 6; t++) {
    const txt = await (await fetch(url, { headers: cabecalho })).text()
    try { return JSON.parse(txt).entities } catch { await pausa(8000 * (t + 1)) }
  }
  throw new Error('limite de requisições do Wikidata')
}
async function entidades(lista, props) {
  const out = {}
  for (let i = 0; i < lista.length; i += 50) {
    Object.assign(out, await pedir(`https://www.wikidata.org/w/api.php?action=wbgetentities&format=json&props=${props}${props === 'labels' ? '&languages=pt|en' : ''}&ids=${lista.slice(i, i + 50).join('|')}`))
    await pausa(1500)
  }
  return out
}
const ents = await entidades(pares.map(([x]) => x), 'labels')
const paises = await entidades([...new Set(pares.map(([, k]) => k))], 'claims')
const iso = (k) => paises[k]?.claims?.P297?.[0]?.mainsnak?.datavalue?.value
const linhas = pares.map(([x, k]) => ({ nome: ents[x]?.labels?.pt?.value ?? ents[x]?.labels?.en?.value, iso: iso(k) })).filter((l) => l.nome && l.iso)
writeFileSync('data/fontes/wikidata-lote3/estreitos.json', JSON.stringify(linhas, null, 1) + '\n')
console.log(linhas.length, linhas.map((l) => `${l.nome}(${l.iso})`).join(' | '))
