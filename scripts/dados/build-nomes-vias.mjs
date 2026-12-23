// Gera src/data/nomesVias.json: nomes dos canais, ferrovias e estreitos (lote3.json) e dos pontos famosos e sítios (lote3Memoria.json) nos idiomas do app, menos pt.
// Fonte: Wikidata (CC0). Os brutos do lote 3 não guardam o código (Q...): ele é achado pelo rótulo exato mais o país (P17).
// A consulta fica salva em data/fontes/wikidata-lote3/nomes-vias.json; para consultar de novo, apague o arquivo.
import { existsSync, readFileSync, writeFileSync } from 'node:fs'
import { nomeWikidata } from './nome-wikidata.mjs'

const FONTE = 'data/fontes/wikidata-lote3/nomes-vias.json'
const IDIOMAS = ['en', 'es', 'fr', 'de', 'it', 'nl', 'pl', 'ro', 'cs', 'sv', 'hu', 'id', 'sw', 'ha', 'yo', 'az', 'uz', 'fil']
const lote = JSON.parse(readFileSync('src/data/lote3.json', 'utf8'))
const itens = ['canais', 'ferrovias', 'estreitos'].flatMap((t) => lote[t])
// Pontos famosos e sítios: código conferido pela descrição no Wikidata. Centro histórico usa o código da cidade, porque o nome
// oficial fica vago em outros idiomas ("Old Town"). Sem código (Tebas, Brasília, Vaticano, Grande Muralha da China): o nome já entrega o país e não vai ao quiz.
const CODIGOS = {
  'Torre Eiffel': 'Q243', 'Cristo Redentor': 'Q79961', 'Machu Picchu': 'Q676203', Coliseu: 'Q10285', 'Taj Mahal': 'Q9141',
  'Pirâmides de Gizé': 'Q12508', 'Estátua da Liberdade': 'Q9202', 'Big Ben': 'Q41225', 'Sagrada Família': 'Q48435', 'Torre de Pisa': 'Q39054',
  'Acrópole de Atenas': 'Q131013', 'Angkor Wat': 'Q43473', Petra: 'Q5788', 'Ópera de Sydney': 'Q45178', 'Kremlin de Moscou': 'Q133274',
  'Chichén Itzá': 'Q5859', 'Monte Rushmore': 'Q83497', Stonehenge: 'Q39671', 'Torre CN': 'Q134883',
  'Centro Histórico de Ouro Preto': 'Q3845692', 'Centro Histórico de Olinda': 'Q8343764', Teotihuacán: 'Q172613', 'Centro Histórico de Cuzco': 'Q5582862',
  Angkor: 'Q163607', 'Palácio do Potala': 'Q71229', 'Veneza e sua laguna': 'Q641', Delos: 'Q173148', 'Cidade velha de Edimburgo': 'Q23436',
  'Ilhas Galápagos': 'Q38095', 'Parque Nacional de Yellowstone': 'Q351', 'Cidade velha de Dubrovnik': 'Q1722', 'Centro Histórico de São Petersburgo': 'Q656',
  'Centro Histórico de Cracóvia': 'Q31487', 'Parque Nacional do Serengeti': 'Q11812902', 'Centro Histórico de Quito': 'Q2900',
}
const cabecalho = { headers: { 'User-Agent': 'DataCheck/1.0 (local build)', Accept: 'application/json' } }
const pausa = () => new Promise((ok) => setTimeout(ok, 1500))

async function buscarRotulos(ids) {
  const rotulos = {}
  for (let i = 0; i < ids.length; i += 50) {
    const r = await fetch(`https://www.wikidata.org/w/api.php?action=wbgetentities&format=json&props=labels|descriptions&languages=${['mul', 'pt', 'pt-br', ...IDIOMAS].join('|')}&ids=${ids.slice(i, i + 50).join('|')}`, cabecalho)
    if (!r.ok) throw new Error('http ' + r.status)
    const { entities, error } = await r.json()
    if (error) throw new Error(error.info)
    for (const [id, e] of Object.entries(entities)) rotulos[id] = { ...Object.fromEntries(Object.entries(e.labels ?? {}).map(([l, v]) => [l, v.value])), descricao: e.descriptions?.en?.value }
    await pausa()
  }
  return rotulos
}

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
  const rotulos = await buscarRotulos([...new Set([...achados.map((a) => a.id), ...Object.values(CODIGOS)])])
  writeFileSync(FONTE, JSON.stringify({ consultadoEm: new Date().toISOString().slice(0, 10), achados, rotulos }, null, 1) + '\n')
}

const { achados, rotulos } = JSON.parse(readFileSync(FONTE, 'utf8'))
const saida = {}
const conta = {}
function guardar(nome, id) {
  const r = rotulos[id]
  const nomes = {}
  for (const l of IDIOMAS) {
    if (r[l]) conta[l] = (conta[l] ?? 0) + 1
    const n = nomeWikidata(r, l)
    if (n) nomes[l] = n[0].toUpperCase() + n.slice(1)
  }
  saida[nome] = nomes
}
for (const x of itens) {
  // Mesmo nome e país em mais de um registro: fica o de mais páginas, como na seleção original.
  const certo = achados.filter((a) => a.nome === x.nome && a.iso === x.iso).sort((a, b) => b.paginas - a.paginas)[0]
  if (!certo) { console.log('sem código:', x.nome, x.iso); continue }
  guardar(x.nome, certo.id)
}
for (const [nome, id] of Object.entries(CODIGOS)) guardar(nome, id)
// Em português, a fonte mistura formas de Portugal ("Caminho de Ferro", "Comboio") e nomes em inglês: aqui, a forma brasileira.
const PT_BR = {
  'Via Férrea de Semmering': 'Ferrovia de Semmering', 'Linha ferroviária Baikal-Amur': 'Ferrovia Baikal-Amur', 'Darjeeling Himalayan Railway': 'Ferrovia do Himalaia de Darjeeling',
  'Linha ferroviária do Hejaz': 'Ferrovia do Hejaz', 'Kalka–Shimla Railway': 'Ferrovia Kalka–Shimla', 'Nilgiri Mountain Railway': 'Ferrovia da Montanha Nilgiri',
  'Caminho de Ferro do Jungfrau': 'Ferrovia de Jungfrau', 'Via ferroviária Turquestão–Sibéria': 'Ferrovia Turquestão–Sibéria', 'Caminho de Ferro Tanzânia–Zâmbia': 'Ferrovia Tanzânia–Zâmbia',
  'Moscow-Saint Petersburg Railway': 'Ferrovia Moscou–São Petersburgo', 'Via Férrea de Talyllyn': 'Ferrovia de Talyllyn', 'Comboio de alta velocidade Colônia - Francoforte': 'Ferrovia de alta velocidade Colônia–Frankfurt',
  'Belgrade–Bar railway': 'Ferrovia Belgrado–Bar', 'Amur Yakutsk Mainline': 'Ferrovia Amur–Yakutsk',
}
for (const [nome, pt] of Object.entries(PT_BR)) saida[nome].pt = pt
writeFileSync('src/data/nomesVias.json', JSON.stringify(saida) + '\n')
console.log(Object.keys(saida).length, 'nomes,', itens.length, 'vias e', Object.keys(CODIGOS).length, 'pontos;', JSON.stringify(conta))
