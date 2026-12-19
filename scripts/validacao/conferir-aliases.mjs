// Confere cada apelido na Wikipédia em português: o apelido e o nome oficial de world.json
// têm que cair no MESMO artigo (por redirecionamento). Os que não caem saem de aliases.
import { readFileSync, writeFileSync } from 'node:fs'

const candidatos = JSON.parse(readFileSync('scripts/dados/apelidos-candidatos.json', 'utf8'))
const mundo = JSON.parse(readFileSync('src/data/world.json', 'utf8'))
const paises = mundo.flatMap((c) => c.subregioes.flatMap((s) => s.paises))
const porAlfa2 = new Map(paises.map((p) => [p.alpha2, p]))

async function resolver(titulos) {
  const red = new Map()
  const existe = new Set()
  for (let i = 0; i < titulos.length; i += 40) {
    const url = `https://pt.wikipedia.org/w/api.php?action=query&format=json&redirects=1&titles=${encodeURIComponent(titulos.slice(i, i + 40).join('|'))}`
    const j = await (await fetch(url, { headers: { 'User-Agent': 'SeterraDataCheck/1.0 (local build)' } })).json()
    for (const r of j.query.redirects ?? []) red.set(r.from, r.to)
    for (const p of Object.values(j.query.pages)) if (!p.missing) existe.add(p.title)
  }
  return (t) => ({ alvo: red.get(t) ?? t, existe: existe.has(red.get(t) ?? t) })
}

const aliases = Object.entries(candidatos)
const nomes = [...new Set(aliases.map(([, a2]) => porAlfa2.get(a2).nome))]
const todos = [...new Set([...aliases.map(([a]) => a), ...nomes])]
const lookup = await resolver(todos)

const confirmados = {}
for (const [alias, alfa2] of aliases) {
  const p = porAlfa2.get(alfa2)
  const a = lookup(alias)
  const c = lookup(p.nome)
  const ok = a.existe && c.existe && a.alvo === c.alvo
  console.log(`${ok ? 'OK   ' : 'FALHA'} ${alias} -> ${p.nome} [${a.alvo} / ${c.alvo}]`)
  if (ok) confirmados[alias] = alfa2
}
console.log(`Confirmados: ${Object.keys(confirmados).length}/${aliases.length}`)
writeFileSync('scripts/dados/apelidos-confirmados.json', JSON.stringify(confirmados, null, 2) + '\n')
