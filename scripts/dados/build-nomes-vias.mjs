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
  "Portão de Brandemburgo": 'Q82425', "Castelo de Neuschwanstein": 'Q4152', "Santa Sofia (Istambul)": 'Q12506', "Burj Khalifa": 'Q12495', "Monte Fuji": 'Q39231',
  "Cidade Proibida": 'Q80290', "Exército de Terracota": 'Q47672', "Moais": 'Q20350', "Ponte Golden Gate": 'Q44440', "Tower Bridge": 'Q83125',
  "Museu do Louvre": 'Q19675', "Monte Saint-Michel": 'Q20892', "Torre de Belém": 'Q215003', "Atomium": 'Q180901', "Castelo de Praga": 'Q193369',
  "Fontana di Trevi": 'Q185382', "Catedral de São Basílio": 'Q129846', "Palácio de Schönbrunn": 'Q131330', "Torres Petronas": 'Q83063', "Marina Bay Sands": 'Q548679',
  "Merlion": 'Q208760', "Pagode Shwedagon": 'Q464535', "Wat Arun": 'Q724970', "Montanha da Mesa": 'Q213360', "Mesquita Hassan II": 'Q41346',
  "Obelisco de Buenos Aires": 'Q831389', "Salar de Uyuni": 'Q76122', "Pão de Açúcar": 'Q210722', "Tikal": 'Q181172', "Registan": 'Q1373583',
  "Falésias de Moher": 'Q239477', "Uluru": 'Q33910', "Milford Sound": 'Q187197', "Castelo de Bran": 'Q390275', "Rijksmuseum": 'Q190804',
  "Hallgrímskirkja": 'Q271466', "Parlamento de Budapeste": 'Q11819', "Stari Most (Mostar)": 'Q188528', "Igrejas de Lalibela": 'Q207590', "Parque Nacional do Iguaçu": 'Q742315',
  "Copán": 'Q214827', "Palenque": 'Q181427', "Chan Chan": 'Q277540', "Tiwanaku": 'Q61750', "Parque Nacional Rapa Nui": 'Q1763364',
  "Havana Velha": 'Q1165566', "Cidade velha de Quebec": 'Q2114279', "Parque Nacional do Grand Canyon": 'Q220289', "Bryggen": 'Q153430', "Torre de Londres": 'Q62378',
  "Palácio de Versalhes": 'Q2946', "Catedral de Chartres": 'Q180274', "Catedral de Colônia": 'Q4176', "Ilha dos Museus": 'Q151963', "Alhambra": 'Q47476',
  "Mosteiro dos Jerônimos": 'Q272781', "Meteora": 'Q3125051', "Parque Nacional dos Lagos de Plitvice": 'Q189849', "Auschwitz-Birkenau": 'Q7341', "Suomenlinna": 'Q1292442',
  "Lago Baikal": 'Q5513', "Éfeso": 'Q47611', "Palmira": 'Q5747', "Baalbek": 'Q178835', "Biblos": 'Q173532',
  "Persépolis": 'Q129072', "Hatra": 'Q466614', "Mohenjo-daro": 'Q5725', "Taxila": 'Q156093', "Cavernas de Ajanta": 'Q184427',
  "Sigiriya": 'Q272153', "Bagan": 'Q29317', "Ayutthaya": 'Q1025100', "Luang Prabang": 'Q190165', "Baía de Ha Long": 'Q190128',
  "Borobudur": 'Q42798', "Prambanan": 'Q47721', "Cavernas de Mogao": 'Q43286', "Castelo de Himeji": 'Q188754', "Santuário de Itsukushima": 'Q191763',
  "Fortaleza de Hwaseong": 'Q482423', "Grande Barreira de Coral": 'Q7343', "Parque Nacional de Tongariro": 'Q202845', "Abu Simbel": 'Q134140', "Léptis Magna": 'Q191504',
  "Timgad": 'Q459629', "Aït Ben Haddou": 'Q309436', "Volubilis": 'Q391215', "Timbuktu": 'Q9427', "Aksum": 'Q5832',
  "Cidade velha de Lamu": 'Q272799', "Ilha Robben": 'Q192493', "Ilha de Goreia": 'Q244347', "Floresta Impenetrável de Bwindi": 'Q500397', "Delta do Okavango": 'Q650872',
  "Atol de Aldabra": 'Q272768', "Mosteiro de Rila": 'Q207945', "Parque Nacional de Thingvellir": 'Q107370', "Skellig Michael": 'Q207193',
  // Esportes, instrumentos e danças
  'Futebol': 'Q2736', 'Sumô': 'Q40561', 'Hóquei no gelo': 'Q41466', 'Beisebol': 'Q5369', 'Hóquei sobre grama': 'Q1455', 'Rúgbi': 'Q5849',
  'Taekwondo': 'Q36389', 'Pesäpallo': 'Q1295867', 'Arnis': 'Q752190', 'Buzkashi': 'Q745218', 'Luta com óleo': 'Q296721', 'Bökh': 'Q1207182',
  'Pato': 'Q1762783', 'Tejo': 'Q939785', 'Muay thai': 'Q120931', 'Kabaddi': 'Q148636', 'Glíma': 'Q651295', 'Hurling': 'Q213711',
  'Charreada': 'Q2961169', 'Schwingen': 'Q685078', 'Laamb': 'Q644522', 'Tiro com arco': 'Q108429', 'Sepak takraw': 'Q188818', 'Voleibol': 'Q1734',
  'Gaita de foles': 'Q8347', 'Koto': 'Q289037', 'Sitar': 'Q229205', 'Bodhrán': 'Q244976', 'Bandoneón': 'Q215032', 'Morin khuur': 'Q1129422',
  'Gamelão': 'Q194492', 'Oud': 'Q191000', 'Charango': 'Q468776', 'Balalaica': 'Q178389', 'Bouzouki': 'Q322675', 'Bandura': 'Q262414',
  'Didjeridu': 'Q189388', 'Trompa alpina': 'Q685206', 'Kantele': 'Q145840', 'Gayageum': 'Q717407', 'Erhu': 'Q726306', 'Duduk': 'Q737917',
  'Tambor de aço': 'Q6610630', 'Mbira': 'Q1467960', 'Violino de Hardanger': 'Q178933', 'Nyckelharpa': 'Q182718', 'Cimbalom': 'Q8374', 'Gusle': 'Q669370',
  'Đàn bầu': 'Q342244', 'Khene': 'Q1740479', 'Vuvuzela': 'Q83266', 'Berimbau': 'Q748187', 'Komuz': 'Q645977', 'Dombra': 'Q1236973',
  'Krar': 'Q1786674', 'Valiha': 'Q733370', 'Kora': 'Q585969', 'Marimba': 'Q220971', 'Tiple': 'Q2300910', 'Tango': 'Q338450',
  'Samba': 'Q1375949', 'Flamenco': 'Q9764', 'Kathak': 'Q949256', 'Sirtaki': 'Q520894', 'Jarabe tapatío': 'Q1565438', 'Cueca': 'Q766240',
  'Joropo': 'Q1202208', 'Merengue': 'Q4413211', 'Marinera': 'Q222445', 'Mambo': 'Q333002', 'Cumbia': 'Q107740285', 'Haka': 'Q3595586',
  'Hopak': 'Q1139098', 'Csárdás': 'Q725991', 'Mazurca': 'Q151942', 'Vira': 'Q3560556', 'Tarantela': 'Q324617', 'Cancã': 'Q333009',
  'Valsa': 'Q193434', 'Legong': 'Q1209720', 'Khon': 'Q915953', 'Dança apsara': 'Q7340705', 'Tinikling': 'Q1552228', 'Kizomba': 'Q1597549',
  'Dabke': 'Q1156570', 'Dança do ventre': 'Q182863', 'Halling': 'Q1571738', 'Kolo': 'Q1076115', 'Hora': 'Q653485', 'Sega': 'Q1781796',
  'Talchum': 'Q905351', 'Meke': 'Q6810549', 'Punta': 'Q283405', 'Limbo': 'Q1756379',
  // Nomes antigos e países extintos
  'Rodésia do Sul': 'Q750583', 'Costa do Ouro': 'Q503623', 'Rodésia do Norte': 'Q953903', 'Abissínia': 'Q4702431', 'Alto Volta': 'Q797422', 'Zaire': 'Q6500954',
  'Basutolândia': 'Q2340665', 'Bechuanalândia': 'Q747314', 'Niassalândia': 'Q1649306', 'Novas Hébridas': 'Q752431', 'Sudão Francês': 'Q508014', 'Ubangui-Chari': 'Q1421888',
  'Honduras Britânicas': 'Q1643555', 'Índias Orientais Holandesas': 'Q188161', 'Paquistão Oriental': 'Q842931', 'Sudoeste Africano': 'Q953068', 'Transjordânia': 'Q1121819', 'Estados da Trégua': 'Q1852345',
  'Ilhas Gilbert': 'Q271876', 'União Soviética': 'Q15180', 'Iugoslávia': 'Q36704', 'Tchecoslováquia': 'Q33946', 'Alemanha Oriental': 'Q16957', 'Iêmen do Sul': 'Q199841',
  'Império Austro-Húngaro': 'Q28513', 'Império Otomano': 'Q12560', 'Prússia': 'Q38872', 'República Árabe Unida': 'Q170468', 'Vietnã do Sul': 'Q180573', 'Sérvia e Montenegro': 'Q37024',
  'Grã-Colômbia': 'Q199821', 'República do Texas': 'Q170588',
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
// Nomes antigos sem item próprio na Wikidata (o item é o do país atual): traduções do modelo, para revisão.
Object.assign(saida, {
  'Ceilão': { en: 'Ceylon', es: 'Ceilán', fr: 'Ceylan', de: 'Ceylon', it: 'Ceylon', nl: 'Ceylon', pl: 'Cejlon', ro: 'Ceylon', cs: 'Cejlon', sv: 'Ceylon', hu: 'Ceylon', id: 'Ceylon' },
  'Birmânia': { en: 'Burma', es: 'Birmania', fr: 'Birmanie', de: 'Birma', it: 'Birmania', nl: 'Birma', pl: 'Birma', ro: 'Birmania', cs: 'Barma', sv: 'Burma', hu: 'Burma', id: 'Burma' },
  'Sião': { en: 'Siam', es: 'Siam', fr: 'Siam', de: 'Siam', it: 'Siam', nl: 'Siam', pl: 'Syjam', ro: 'Siam', cs: 'Siam', sv: 'Siam', hu: 'Sziám', id: 'Siam' },
  'Pérsia': { en: 'Persia', es: 'Persia', fr: 'Perse', de: 'Persien', it: 'Persia', nl: 'Perzië', pl: 'Persja', ro: 'Persia', cs: 'Persie', sv: 'Persien', hu: 'Perzsia', id: 'Persia' },
  'Daomé': { en: 'Dahomey', es: 'Dahomey', fr: 'Dahomey', de: 'Dahomey', it: 'Dahomey', nl: 'Dahomey', pl: 'Dahomej', ro: 'Dahomey', cs: 'Dahome', sv: 'Dahomey', hu: 'Dahomey', id: 'Dahomey' },
})
// Moedas antigas, com nome curto: os rótulos da Wikidata trazem o adjetivo do país. As que faltam aqui têm o mesmo nome em todos os idiomas.
Object.assign(saida, {
  Marco: { en: 'Mark', es: 'Marco', fr: 'Mark', de: 'Mark', it: 'Marco', nl: 'Mark', pl: 'Marka', ro: 'Marcă', cs: 'Marka', sv: 'Mark', hu: 'Márka' },
  Dracma: { en: 'Drachma', es: 'Dracma', fr: 'Drachme', de: 'Drachme', it: 'Dracma', nl: 'Drachme', ro: 'Drahmă' },
  Xelim: { en: 'Schilling', es: 'Chelín', it: 'Scellino', pl: 'Szyling', ro: 'Șiling', cs: 'Šilink' },
  Florim: { en: 'Guilder', es: 'Florín', fr: 'Florin', de: 'Gulden', it: 'Fiorino', nl: 'Gulden', pl: 'Gulden', ro: 'Gulden', cs: 'Gulden', sv: 'Gulden', hu: 'Gulden', id: 'Gulden' },
  Franco: { en: 'Franc', es: 'Franco', it: 'Franco', nl: 'Frank', pl: 'Frank', cs: 'Frank', hu: 'Frank' },
  Libra: { en: 'Pound', es: 'Libra', fr: 'Livre', de: 'Pfund', it: 'Sterlina', nl: 'Pond', pl: 'Funt', ro: 'Liră', cs: 'Libra', sv: 'Pund', hu: 'Font' },
  Lira: { en: 'Lira', fr: 'Lire', nl: 'Lire', pl: 'Lir', ro: 'Liră', hu: 'Líra' },
})
// Em português, a fonte mistura formas de Portugal ("Caminho de Ferro", "Comboio") e nomes em inglês: aqui, a forma brasileira.
const PT_BR = {
  'Via Férrea de Semmering': 'Ferrovia de Semmering', 'Linha ferroviária Baikal-Amur': 'Ferrovia Baikal-Amur', 'Darjeeling Himalayan Railway': 'Ferrovia do Himalaia de Darjeeling',
  'Linha ferroviária do Hejaz': 'Ferrovia do Hejaz', 'Kalka–Shimla Railway': 'Ferrovia Kalka–Shimla', 'Nilgiri Mountain Railway': 'Ferrovia da Montanha Nilgiri',
  'Caminho de Ferro do Jungfrau': 'Ferrovia de Jungfrau', 'Via ferroviária Turquestão–Sibéria': 'Ferrovia Turquestão–Sibéria', 'Caminho de Ferro Tanzânia–Zâmbia': 'Ferrovia Tanzânia–Zâmbia',
  'Moscow-Saint Petersburg Railway': 'Ferrovia Moscou–São Petersburgo', 'Via Férrea de Talyllyn': 'Ferrovia de Talyllyn', 'Comboio de alta velocidade Colônia - Francoforte': 'Ferrovia de alta velocidade Colônia–Frankfurt',
  'Belgrade–Bar railway': 'Ferrovia Belgrado–Bar', 'Amur Yakutsk Mainline': 'Ferrovia Amur–Yakutsk',
  'canal Alberto': 'Canal Alberto', 'Augustów Canal': 'Canal de Augustów', 'Welland Canal': 'Canal Welland', 'Dnieper–Bug Canal': 'Canal Dnieper–Bug',
  'Amsterdam–Rhine Canal': 'Canal Amsterdã–Reno', 'North Sea Canal': 'Canal do Mar do Norte', 'Oginski Canal': 'Canal Oginski', 'Elbląg Canal': 'Canal de Elbląg',
  'Dortmund–Ems Canal': 'Canal Dortmund–Ems', 'Elbe–Havel Canal': 'Canal Elba–Havel', 'Elbe–Lübeck Canal': 'Canal Elba–Lübeck', 'Ghent–Terneuzen Canal': 'Canal Gante–Terneuzen',
  'Bridgewater Canal': 'Canal de Bridgewater', 'Grand Union Canal': 'Canal Grand Union', 'Forth and Clyde Canal': 'Canal Forth e Clyde',
}
for (const [nome, pt] of Object.entries(PT_BR)) saida[nome].pt = pt
writeFileSync('src/data/nomesVias.json', JSON.stringify(saida) + '\n')
console.log(Object.keys(saida).length, 'nomes,', itens.length, 'vias e', Object.keys(CODIGOS).length, 'pontos;', JSON.stringify(conta))
