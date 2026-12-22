// Gera src/data/nomesVias.json: nomes dos canais, ferrovias e estreitos de lote3.json nos idiomas do app, menos pt.
// Fonte: Wikidata (CC0). Os brutos do lote 3 não guardam o código (Q...): ele é achado pelo rótulo exato mais o país (P17).
// A consulta fica salva em data/fontes/wikidata-lote3/nomes-vias.json; para consultar de novo, apague o arquivo.
import { existsSync, readFileSync, writeFileSync } from 'node:fs'

const FONTE = 'data/fontes/wikidata-lote3/nomes-vias.json'
const IDIOMAS = ['en', 'es', 'fr', 'de', 'it', 'nl', 'pl', 'ro', 'cs', 'sv', 'hu', 'id', 'sw', 'ha', 'yo', 'az', 'uz', 'fil']
const lote = JSON.parse(readFileSync('src/data/lote3.json', 'utf8'))
const itens = ['canais', 'ferrovias', 'estreitos'].flatMap((t) => lote[t])
const cabecalho = { headers: { 'User-Agent': 'DataCheck/1.0 (local build)', Accept: 'application/json' } }
const pausa = () => new Promise((ok) => setTimeout(ok, 1500))

if (!existsSync(FONTE)) {
  const achados = []
  for (let i = 0; i < itens.length; i += 10) {
    const valores = itens.slice(i, i + 10).flatMap((x) => ['pt', 'pt-br', 'en', 'mul'].map((l) => `(${JSON.stringify(x.nome)} ${JSON.stringify(x.nome)}@${l} "${x.iso}")`)).join(' ')
    const q = `SELECT DISTINCT ?nome ?iso ?x ?s WHERE { hint:Query hint:optimizer "None" . VALUES (?nome ?rotulo ?iso) { ${valores} } ?x rdfs:label ?rotulo ; wdt:P17/wdt:P297 ?iso ; wikibase:sitelinks ?s . }`
    let r
    for (let t = 0; t < 3 && !r?.ok; t++) {
      if (r) await new Promise((ok) => setTimeout(ok, 5000)) // 502 passageiro do serviço
      r = await fetch('https://query.wikidata.org/sparql?format=json', { ...cabecalho, method: 'POST', body: new URLSearchParams({ query: q }) }) // POST: a consulta não cabe na URL
    }
    if (!r.ok) throw new Error('http ' + r.status)
    for (const b of (await r.json()).results.bindings) achados.push({ nome: b.nome.value, iso: b.iso.value, id: b.x.value.split('/').pop(), paginas: +b.s.value })
    await pausa()
  }
  const ids = [...new Set(achados.map((a) => a.id))]
  const rotulos = {}
  for (let i = 0; i < ids.length; i += 50) {
    const r = await fetch(`https://www.wikidata.org/w/api.php?action=wbgetentities&format=json&props=labels|descriptions&languages=${['mul', 'pt', 'pt-br', ...IDIOMAS].join('|')}&ids=${ids.slice(i, i + 50).join('|')}`, cabecalho)
    if (!r.ok) throw new Error('http ' + r.status)
    const { entities, error } = await r.json()
    if (error) throw new Error(error.info)
    for (const [id, e] of Object.entries(entities)) rotulos[id] = { ...Object.fromEntries(Object.entries(e.labels ?? {}).map(([l, v]) => [l, v.value])), descricao: e.descriptions?.en?.value }
    await pausa()
  }
  writeFileSync(FONTE, JSON.stringify({ consultadoEm: new Date().toISOString().slice(0, 10), achados, rotulos }, null, 1) + '\n')
}

const { achados, rotulos } = JSON.parse(readFileSync(FONTE, 'utf8'))
const saida = {}
const conta = {}
for (const x of itens) {
  // Mesmo nome e país em mais de um registro: fica o de mais páginas, como na seleção original.
  const certo = achados.filter((a) => a.nome === x.nome && a.iso === x.iso).sort((a, b) => b.paginas - a.paginas)[0]
  if (!certo) { console.log('sem código:', x.nome, x.iso); continue }
  const r = rotulos[certo.id]
  const nomes = {}
  for (const l of IDIOMAS) {
    if (r[l]) conta[l] = (conta[l] ?? 0) + 1
    const n = r[l] ?? r.mul
    if (n) nomes[l] = n[0].toUpperCase() + n.slice(1)
  }
  saida[x.nome] = nomes
}
writeFileSync('src/data/nomesVias.json', JSON.stringify(saida) + '\n')
console.log(Object.keys(saida).length, 'de', itens.length, JSON.stringify(conta))
