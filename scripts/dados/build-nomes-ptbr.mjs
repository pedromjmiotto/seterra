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
const IDIOMAS = ['pt', 'en', 'es', 'fr', 'de', 'it', 'nl', 'pl', 'ro', 'cs', 'sv', 'hu', 'id', 'sw', 'ha', 'yo', 'az', 'uz', 'fil']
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
// O item da Wikidata é o do município ou distrito, e o tipo veio junto do nome ("Limassol Municipality", "Muan County").
// Lista fechada: em "Spanish Town", "Belize City" ou "Ciudad Victoria" a palavra faz parte do nome.
const COM_TIPO = [
  'AGO-1877', 'ARG-1304', 'BDI-2640', 'BRN-1183', 'BLZ-1325', 'BLZ-1326', 'CUB-1322', 'CUB-5489', 'DOM-1974', 'CYP-3489', 'CYP-3464', 'CYP-3465', 'CYP-3466', 'EGY-1550', 'FSM-4942', 'GRC-2883',
  'HND-646', 'IDN-1234', 'IDN-1837', 'IDN-554', 'IDN-1933', 'IDN-1237', 'IRN-3211', 'KOR-2506', 'KOR-2502', 'KOR-2510', 'KEN-1197', 'KHM-1778', 'KHM-1783', 'KNA-5109', 'LAO-3282', 'LKA-2453', 'MNG-3315', 'MNG-3319',
  'MWI-1915', 'NPL-1135', 'NZL-3399', 'PAN-1337', 'PLW-5249', 'PRT-752', 'PRT-744', 'SLV-1353', 'TWN-1162', 'TWN-1169', 'TWN-1176', 'TWN-1163', 'TWN-1170', 'TWN-1165', 'TWN-3415', 'TWN-1172', 'TWN-1158', 'TWN-1177', 'TWN-1173', 'TWN-1168', 'TWN-3414',
]
const TIPO_ANTES = /^(municipalité de|municipalità di|municipio de|commune de|district de|distretto di|ciudad de|ciudad|cidade antiga de|cidade|città|city of|kreis|kota|lungsod ng|lungsod) /i
const TIPO_DEPOIS = /( (municipality|town|city|county|township|district|village|stadt|kommun|megye)|-ville)$/i
for (const id of COM_TIPO) for (const l of Object.keys(capitais[id])) capitais[id][l] = capitais[id][l].replace(TIPO_ANTES, '').replace(TIPO_DEPOIS, '')
// "Cidade de" em filipino, uzbeque, azeri, japonês e coreano: sai em todas, menos onde o inglês também leva City ("Benin City").
for (const c of Object.values(capitais)) if (!/ City$/.test(c.en ?? '')) for (const l of Object.keys(c)) c[l] = c[l].replace(/^lungsod ng /i, '').replace(/( shahri| şəhəri|-shi|-si)$/, '')
// Em hauçá, o item de Benin City traz o nome de outra cidade (Kazaure).
delete capitais['NGA-2861'].ha
// Sobras do mesmo item: "Limassols" é o genitivo sueco; Nicósia é a forma de world.json; Dapaong e Miaoli são as formas dos outros idiomas do próprio item.
Object.assign(capitais['CYP-3489'], { sv: 'Limassol' })
Object.assign(capitais['CYP-3464'], { pt: 'Nicósia' })
Object.assign(capitais['TGO-90'], { en: 'Dapaong' })
Object.assign(capitais['TWN-1165'], { pt: 'Miaoli' })
Object.assign(capitais['LAO-3282'], { pt: capitais['LAO-3282'].en })
// Estados: num país em que os outros não levam o tipo, um não pode levar ("Prefeitura de Boffa" ao lado de "Beyla"). [países, idiomas, o que sai].
const TIPO_ESTADO = [
  [['GIN'], ['pt'], /^(Prefeitura|Preeitura) de /],
  [['GIN'], ['es'], /^Ayuntamiento (del )?/],
  [['POL'], ['pt'], /^Voivodia de /],
  [['POL'], ['es'], /^Voivodato de /],
  [['ARE'], ['pt'], /^Emirado /],
  [['ARE'], ['en'], /^Emirate of /],
  [['JOR'], ['pt'], /^Governadoria /],
  [['OMN'], ['pt'], /^Província de /],
  [['BIH'], ['pt'], / (Canton|kanton)$/],
  [['MDV'], ['pt'], /^Atol | Atoll$/],
  [['AZ'], IDIOMAS, / (Economic Region|Autonomous Republic)$/],
  [['PH'], IDIOMAS, / \(Region [IVX]+(-[AB])?\)$/],
]
for (const [id, nomes] of Object.entries(estados)) for (const [paises, idiomas, tipo] of TIPO_ESTADO) if (paises.includes(id.split('-')[0])) for (const l of idiomas) if (nomes[l]) nomes[l] = nomes[l].replace(tipo, '')
// Cidade com o mesmo nome do estado ao lado (Kiev, Minsk, Almaty...): o tipo fica, em português. A fonte só trazia o inglês.
const EM_PT = {
  'UKR-4826': 'Cidade de Kiev', 'BLR-4825': 'Cidade de Minsk', 'KAZ-4829': 'Cidade de Almaty', 'TWN-1171': 'Cidade de Chiayi', 'TWN-1161': 'Cidade de Hsinchu', 'MUS-5190': 'Cidade de Port Louis',
  'LAO-3283': 'Prefeitura de Vientiane', 'PER-587': 'Província de Lima', 'BHS-5010': 'Freeport', 'AE-R-Neutral Zone': 'Zona Neutra',
}
for (const [id, pt] of Object.entries(EM_PT)) estados[id].pt = pt
// Erro de digitação no rótulo da Wikidata de alguns idiomas: vale a grafia em que os outros idiomas do mesmo item concordam.
const DIGITACAO = {
  Charlottr: 'Charlotte', Marborough: 'Marlborough', Trashiyangste: 'Trashiyangtse', Sonsoral: 'Sonsorol', Shishelweni: 'Shiselweni',
  'Benishangul-Gumaz': 'Benishangul-Gumuz', Kompot: 'Kampot', 'Mŏṇarāgala': 'Moneragala', 'Suss-Massa-Draa': 'Souss-Massa-Draa',
  // Rodada 318, nos outros idiomas.
  'Tocatins': 'Tocantins', 'Saint Paul Capesterre': 'Saint Paul Capisterre', 'Brčkói': 'Brčko', 'Raskai': 'Raška', 'Haifai': 'Haifa', 'Tel-Avivi': 'Tel-Aviv', 'Wouleu-Ntem': 'Woleu-Ntem', 'Gbapolu': 'Gbarpolu', 'Madinat ach Shamal': 'Madinat ash Shamal', 'Miszkolc': 'Miskolc', 'Tadila-Azilal': 'Tadla-Azilal', 'Västmanlan': 'Västmanland', 'Midland': 'Midlands', 'San Vincente': 'San Vicente', 'Žabljaks': 'Žabljak', 'Kolubare': 'Kolubara', 'Khyber Pukhtunkhwa': 'Khyber Pakhtunkhwa', 'Changhus': 'Changhua', 'Ajdabuya': 'Ajdabiya', 'Simiya': 'Simiyu', 'Souss-Massa-Daraâ': 'Souss-Massa-Drâa', 'Ulan Bato': 'Ulan Bator', 'Bluu Nile': 'Blue Nile', 'Umbra': 'Umbria', 'Bhumthang': 'Bumthang', 'Sekkim': 'Sikkim', 'Um Al Quwain': 'Umm Al Quwain',
}
for (const lugares of [estados, capitais]) for (const nomes of Object.values(lugares)) for (const [l, n] of Object.entries(nomes)) if (DIGITACAO[n]) nomes[l] = DIGITACAO[n]
// A Natural Earth traz o nome que a cidade teve de 2019 a 2022: vale o da capital do país, já conferido.
for (const l of IDIOMAS) estados['KAZ-4830'][l] = lerJson('src/data/capitaisIdiomas.json').KZ[l]?.[0] ?? 'Astana'
writeFileSync('src/data/estadosAmericaNomes.json', JSON.stringify(estados) + '\n')
writeFileSync('src/data/capitaisEstados.json', JSON.stringify(capitais, null, 2) + '\n')
