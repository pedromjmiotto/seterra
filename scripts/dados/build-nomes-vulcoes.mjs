// Gera src/data/nomesVulcoes.json: nome de cada vulcão nos idiomas do app, pelo número do Smithsonian.
// Rótulos da Wikidata (CC0), achados pela propriedade P1886. A consulta fica salva em data/fontes/wikidata-nomes-vulcoes.json;
// para consultar de novo, apague o arquivo. Sem rótulo que sirva, o app mostra o nome do Smithsonian.
import { existsSync, readFileSync, writeFileSync } from 'node:fs'
const FONTE = 'data/fontes/wikidata-nomes-vulcoes.json'
// O inglês fica de fora: o nome do Smithsonian já é em inglês.
const IDIOMAS = ['pt', 'es', 'fr', 'de', 'it', 'nl', 'pl', 'ro', 'cs', 'sv', 'hu', 'id', 'sw', 'ha', 'yo', 'az', 'uz', 'fil']
const vulcoes = JSON.parse(readFileSync('src/data/vulcoes.json', 'utf8'))

if (!existsSync(FONTE)) {
  const query = `SELECT ?i ?g ?l WHERE { ?i wdt:P1886 ?g ; rdfs:label ?l . FILTER(LANG(?l) IN (${['pt-br', 'en', ...IDIOMAS].map((l) => `"${l}"`).join(', ')})) }`
  const r = await fetch('https://query.wikidata.org/sparql', { method: 'POST', headers: { 'User-Agent': 'quiz-build-script/1.0 (offline data generation)', Accept: 'application/sparql-results+json' }, body: new URLSearchParams({ query }) })
  if (!r.ok) throw new Error('Wikidata: ' + r.status)
  const ids = new Set(vulcoes.map((v) => v.id))
  const itens = {}
  for (const b of (await r.json()).results.bindings) {
    if (!ids.has(b.g.value)) continue
    const q = b.i.value.split('/').pop()
    ;((itens[b.g.value] ??= {})[q] ??= {})[b.l['xml:lang']] = b.l.value
  }
  writeFileSync(FONTE, JSON.stringify({ consultadoEm: new Date().toISOString().slice(0, 10), itens }, null, 1) + '\n')
}
const { itens } = JSON.parse(readFileSync(FONTE, 'utf8'))

// A pergunta já diz "o vulcão X": sai o "monte" ou "vulcão" do rótulo.
const ANTES = /^(mount|monte|mont|mt\.?|montanha|muntele|vulcanul|vulcano|volcano|vulcão|volcán|volcan|vulkan|vulkán|wulkan|góra|hora|gunung api|gunung berapi|gunung|mlima|dutsen|kaldera|caldera|caldeira) (?!de |do |da |del |di |du |of )/i
const DEPOIS = /( volcano| vulkanı| vulqoni| togʻi| dağı| caldera|-caldera|-hegy|-vulkán|vulkanen| vulkán)$/i
// O rótulo fala da ilha, do lago ou do monte submarino, e não do vulcão.
const OUTRA_COISA = /\b(ilha|isla|island|insula|île|isola|eiland|pulau|adası|lago|lake|lac|lacul|danau|seamount|complex|group|field|de|of)\b|(^|\s)(île|òkè)|-see$|-sziget|félsziget| adası$|^munții |-ø$|insel$|rifi$|,/i
const limpo = (n) => { const s = n.replace(/ \(.*\)$/, '').replace(ANTES, '').replace(DEPOIS, ''); return s[0].toUpperCase() + s.slice(1) }
const chave = (s) => s.normalize('NFD').replace(/[^a-z]/gi, '').toLowerCase()
// Quanto dois nomes se parecem, de 0 a 1 (distância de edição). Nome muito diferente costuma ser de uma cratera ou um apelido local.
function semelhanca(a, b) {
  let linha = [...Array(b.length + 1).keys()]
  for (let i = 1; i <= a.length; i++) linha = linha.reduce((nova, _, j) => [...nova, j ? Math.min(nova[j - 1] + 1, linha[j] + 1, linha[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1)) : i], [])
  return 1 - linha[b.length] / Math.max(a.length, b.length)
}
const CONHECIDOS = /^(Teide|Teyde|Iwo ?Jima|Iwodžima|Vezúv)$/i
// Quando um número tem vários itens (crateras, ilhas), vale o de nome igual ao do Smithsonian, ou um destes.
const ESCOLHA = { Krakatau: 'Krakatoa', Tenerife: 'Teide', Nyamulagira: 'Nyamuragira' }
// "Santa Helena" se confunde com a ilha; "Fogo" (Guatemala), com o vulcão de Cabo Verde. Os outros dois têm erro de grafia em português.
const FICA = new Set(['St. Helens', 'Fuego', 'Kerinci', 'Koryaksky'])

const saida = {}
for (const v of vulcoes) {
  if (FICA.has(v.nome)) continue
  const todos = Object.values(itens[v.id] ?? {})
  const item = todos.length === 1 ? todos[0] : todos.find((n) => n.en && chave(limpo(n.en)) === chave(ESCOLHA[v.nome] ?? v.nome))
  if (!item) continue
  const nomes = {}
  const base = chave(v.nome.replace(/(san|yama|dake)$/, ''))
  for (const l of IDIOMAS) {
    const bruto = l === 'pt' ? (item['pt-br'] ?? item.pt) : item[l]
    const nome = bruto && limpo(bruto)
    if (nome && nome.length > 2 && !OUTRA_COISA.test(nome) && nome !== v.nome && (CONHECIDOS.test(nome) || Math.max(semelhanca(chave(nome), base), semelhanca(chave(nome), chave(v.nome))) > 0.5)) nomes[l] = nome
  }
  if (Object.keys(nomes).length) saida[v.id] = nomes
}
// Vulcão com artigo em menos de 20 Wikipédias não vira pergunta ("raro"); com 30, o corte dos lagos, sobrariam só 29 ativos.
const { wikipedias } = JSON.parse(readFileSync('data/fontes/wikidata-fama.json', 'utf8'))
const marcados = vulcoes.map(({ raro: _, ...v }) => (Object.keys(itens[v.id] ?? {}).some((q) => wikipedias[q] >= 20) ? v : { ...v, raro: true }))
writeFileSync('src/data/vulcoes.json', JSON.stringify(marcados) + '\n')
console.log(marcados.filter((v) => !v.raro).length, 'vulcões conhecidos, de', marcados.length)
writeFileSync('src/data/nomesVulcoes.json', JSON.stringify(saida) + '\n')
console.log(Object.keys(saida).length, 'vulcões com nome próprio em algum idioma')
