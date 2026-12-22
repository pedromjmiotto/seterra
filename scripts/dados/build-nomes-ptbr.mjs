// Troca a forma de Portugal pela do Brasil nos estados e nas capitais deles ("Teerão" -> "Teerã").
// Fonte: rótulo pt-br da Wikidata (CC0), só dos itens em que ele difere do rótulo pt.
// O rótulo pt-br também traz nome comprido ("Distrito de Braga") e forma pouco usada ("Sujuão"): só entram os pares escolhidos em ACEITOS.
// O nome só muda se o que está no app é o rótulo pt do item: nome vindo de outra fonte fica como está.
// Rodar por último, depois de conferir-estados.mjs e build-nomes-regioes.mjs.
// Uso: node scripts/dados/build-nomes-ptbr.mjs [--baixar]   (sem --baixar usa data/fontes/wikidata-ptbr.json)
import { existsSync, readFileSync, writeFileSync } from 'node:fs'

const FONTE = 'data/fontes/wikidata-ptbr.json'
const ACEITOS = new Set([
  'Saxônia', 'Chechênia', 'República Autônoma da Crimeia', 'Teerã', 'Grande Polônia', 'Pequena Polônia', 'Boêmia Central',
  'San Luis', 'San Miguel de Tucumán', 'Monterrey', "St. John's", 'Stuttgart', 'Helsinque', 'Salônica', 'Utrecht', 'Ufa', 'Islamabad', 'Ağrı', 'Bitlis', 'Antakya', 'Van', 'Yalova',
  'Banda Aceh', 'Kupang', 'Yogyakarta', 'Shenyang', 'Tissemsilt', 'Misrata', 'Túnis', 'Mogadíscio',
])
// Estados fora da lista de sedes, com forma de Portugal no app: Grande e Pequena Polônia e Boêmia Central.
const TAMBEM = ['Q54187', 'Q54159', 'Q188399']
const lerJson = (c) => JSON.parse(readFileSync(c, 'utf8'))
const ne = new Map(lerJson('data/fontes/ne_10m_admin_1_states_provinces.geojson').features.flatMap((f) => [[f.properties.adm1_code, f.properties], ...(f.properties.fips ? [[f.properties.fips, f.properties]] : [])]))
const sedes = lerJson('data/fontes/wikidata-idiomas-p36.json')
const conferidos = lerJson('data/fontes/wikidata-estados-conferidos.json')
const estadoDe = (id) => conferidos[id]?.q ?? ne.get(id)?.wikidataid
const sedeDe = (id) => conferidos[id]?.capital?.q ?? (sedes[estadoDe(id)]?.length === 1 ? sedes[estadoDe(id)][0] : undefined)

if (process.argv.includes('--baixar')) {
  // Item sem diferença fica como null: uma execução que para no meio não refaz os lotes já baixados.
  const pares = existsSync(FONTE) ? lerJson(FONTE) : {}
  // Capital com o mesmo nome em português e inglês não tem forma própria de Portugal: não precisa de pedido.
  const traduzidas = Object.entries(lerJson('src/data/capitaisEstados.json')).filter(([, c]) => c.pt !== c.en).map(([id]) => sedeDe(id))
  const ids = [...new Set([...Object.keys(sedes), ...traduzidas, ...TAMBEM].filter((q) => q && !(q in pares)))]
  let esperas = 0
  for (let i = 0; i < ids.length; i += 50) {
    const r = await fetch(`https://www.wikidata.org/w/api.php?action=wbgetentities&ids=${ids.slice(i, i + 50).join('|')}&props=labels&languages=pt|pt-br&format=json`, { headers: { 'User-Agent': 'quiz-build-script/1.0 (offline data generation)' } })
    // Limite de pedidos: espera o tempo que a Wikidata informa e repete o lote.
    if (r.status === 429 && ++esperas <= 5) {
      await new Promise((ok) => setTimeout(ok, (Number(r.headers.get('retry-after')) || 30) * 1000))
      i -= 50
      continue
    }
    if (!r.ok) throw new Error(`Wikidata ${r.status}`)
    for (const [q, e] of Object.entries((await r.json()).entities)) {
      const [pt, br] = [e.labels?.pt?.value, e.labels?.['pt-br']?.value]
      pares[q] = pt && br && pt !== br ? [pt, br] : null
    }
    writeFileSync(FONTE, JSON.stringify(pares) + '\n')
    await new Promise((ok) => setTimeout(ok, 700))
  }
}

const pares = lerJson(FONTE)
const limpo = (n) => n.replace(/^Voivodia da /, '').split(', ')[0].replace(/\s*\(.*$/, '')
const estados = lerJson('src/data/estadosAmericaNomes.json')
const capitais = lerJson('src/data/capitaisEstados.json')
function trocar(alvo, q, onde) {
  const par = alvo && pares[q]?.map(limpo)
  if (!par || alvo.pt !== par[0] || !ACEITOS.has(par[1])) return
  console.log(onde, par[0], '->', par[1])
  alvo.pt = par[1]
}
for (const id of new Set([...Object.keys(estados), ...Object.keys(capitais)])) {
  trocar(estados[id], estadoDe(id), `estado ${id}`)
  trocar(capitais[id], sedeDe(id), `capital ${id}`)
}
writeFileSync('src/data/estadosAmericaNomes.json', JSON.stringify(estados) + '\n')
writeFileSync('src/data/capitaisEstados.json', JSON.stringify(capitais, null, 2) + '\n')
