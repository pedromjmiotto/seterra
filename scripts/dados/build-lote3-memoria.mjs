// Itens 249 e 250 (pontos e sítios, de memória, conferidos em verificar249) e 253 a 260 do lote 3: dados escritos a partir do conhecimento do modelo (exceção do usuário, 2026-12-14).
// Não vêm de arquivo de fonte. Todos estão marcados para revisão em DATA_SOURCES.md.
// Gera src/data/lote3Memoria.json.
import { writeFileSync } from 'node:fs'
// evita: também combina com o país, então não vira opção errada para ele. comum: existe em muitos países e nunca vira opção errada.
const M = {
  esportes: [
    { iso: 'BR', valor: 'Futebol', comum: true }, { iso: 'JP', valor: 'Sumô' }, { iso: 'CA', valor: 'Hóquei no gelo' },
    { iso: 'US', valor: 'Beisebol' }, { iso: 'PK', valor: 'Hóquei sobre grama', evita: ['Kabaddi'] }, { iso: 'NZ', valor: 'Rúgbi' },
    { iso: 'KR', valor: 'Taekwondo' }, { iso: 'FI', valor: 'Pesäpallo', evita: ['Hóquei no gelo'] }, { iso: 'PH', valor: 'Arnis', evita: ['Sepak takraw'] },
    { iso: 'AF', valor: 'Buzkashi' }, { iso: 'TR', valor: 'Luta com óleo' }, { iso: 'MN', valor: 'Bökh', evita: ['Tiro com arco'] },
    { iso: 'AR', valor: 'Pato' }, { iso: 'CO', valor: 'Tejo' }, { iso: 'TH', valor: 'Muay thai', evita: ['Sepak takraw'] },
    { iso: 'BD', valor: 'Kabaddi' }, { iso: 'IS', valor: 'Glíma' }, { iso: 'IE', valor: 'Hurling' },
    { iso: 'MX', valor: 'Charreada' }, { iso: 'CH', valor: 'Schwingen' }, { iso: 'SN', valor: 'Laamb' },
    { iso: 'BT', valor: 'Tiro com arco' }, { iso: 'MY', valor: 'Sepak takraw' }, { iso: 'LK', valor: 'Voleibol', comum: true },
  ],
  instrumentos: [
    { iso: 'GB', valor: 'Gaita de foles', comum: true }, { iso: 'JP', valor: 'Koto' }, { iso: 'IN', valor: 'Sitar' },
    { iso: 'IE', valor: 'Bodhrán' }, { iso: 'AR', valor: 'Bandoneón', evita: ['Charango'] }, { iso: 'MN', valor: 'Morin khuur', evita: ['Dombra','Komuz'] },
    { iso: 'ID', valor: 'Gamelão' }, { iso: 'EG', valor: 'Oud', comum: true }, { iso: 'PE', valor: 'Charango' },
    { iso: 'RU', valor: 'Balalaica', evita: ['Kantele','Bandura'] }, { iso: 'GR', valor: 'Bouzouki' }, { iso: 'UA', valor: 'Bandura', evita: ['Balalaica','Cimbalom'] },
    { iso: 'AU', valor: 'Didjeridu' }, { iso: 'CH', valor: 'Trompa alpina' }, { iso: 'FI', valor: 'Kantele' },
    { iso: 'KR', valor: 'Gayageum' }, { iso: 'CN', valor: 'Erhu' }, { iso: 'AM', valor: 'Duduk' },
    { iso: 'TT', valor: 'Tambor de aço' }, { iso: 'ZW', valor: 'Mbira' }, { iso: 'NO', valor: 'Violino de Hardanger' },
    { iso: 'SE', valor: 'Nyckelharpa' }, { iso: 'HU', valor: 'Cimbalom' }, { iso: 'RS', valor: 'Gusle' },
    { iso: 'VN', valor: 'Đàn bầu' }, { iso: 'LA', valor: 'Khene' }, { iso: 'ZA', valor: 'Vuvuzela' },
    { iso: 'BR', valor: 'Berimbau' }, { iso: 'KG', valor: 'Komuz', evita: ['Dombra'] }, { iso: 'KZ', valor: 'Dombra', evita: ['Komuz'] },
    { iso: 'ET', valor: 'Krar' }, { iso: 'MG', valor: 'Valiha' }, { iso: 'ML', valor: 'Kora' },
    { iso: 'GT', valor: 'Marimba', comum: true }, { iso: 'CO', valor: 'Tiple' },
  ],
  dancas: [
    { iso: 'AR', valor: 'Tango', evita: ['Cueca'] }, { iso: 'BR', valor: 'Samba' }, { iso: 'ES', valor: 'Flamenco' },
    { iso: 'IN', valor: 'Kathak' }, { iso: 'GR', valor: 'Sirtaki', evita: ['Hora'] }, { iso: 'MX', valor: 'Jarabe tapatío' },
    { iso: 'CL', valor: 'Cueca' }, { iso: 'VE', valor: 'Joropo', evita: ['Merengue'] }, { iso: 'DO', valor: 'Merengue', evita: ['Mambo'] },
    { iso: 'PE', valor: 'Marinera', evita: ['Cueca'] }, { iso: 'CU', valor: 'Mambo' }, { iso: 'CO', valor: 'Cumbia', evita: ['Joropo'], comum: true },
    { iso: 'NZ', valor: 'Haka' }, { iso: 'UA', valor: 'Hopak' }, { iso: 'HU', valor: 'Csárdás' },
    { iso: 'PL', valor: 'Mazurca' }, { iso: 'PT', valor: 'Vira' }, { iso: 'IT', valor: 'Tarantela' },
    { iso: 'FR', valor: 'Cancã' }, { iso: 'AT', valor: 'Valsa', comum: true }, { iso: 'ID', valor: 'Legong' },
    { iso: 'TH', valor: 'Khon', evita: ['Dança apsara'] }, { iso: 'KH', valor: 'Dança apsara', evita: ['Khon'] }, { iso: 'PH', valor: 'Tinikling' },
    { iso: 'AO', valor: 'Kizomba' }, { iso: 'LB', valor: 'Dabke', evita: ['Dança do ventre'] }, { iso: 'EG', valor: 'Dança do ventre', evita: ['Dabke'] },
    { iso: 'NO', valor: 'Halling' }, { iso: 'RS', valor: 'Kolo', evita: ['Hora'] }, { iso: 'RO', valor: 'Hora', evita: ['Kolo'] },
    { iso: 'MU', valor: 'Sega' }, { iso: 'KR', valor: 'Talchum' }, { iso: 'FJ', valor: 'Meke' },
    { iso: 'HN', valor: 'Punta' }, { iso: 'TT', valor: 'Limbo' },
  ],
  // A moeda usada logo antes da atual. Nome curto, sem o adjetivo do país ("Lira", não "Lira italiana"), que entregaria a resposta.
  moedas: [
    { iso: 'DE', valor: 'Marco' }, { iso: 'ES', valor: 'Peseta' }, { iso: 'PT', valor: 'Escudo' }, { iso: 'IT', valor: 'Lira' }, { iso: 'GR', valor: 'Dracma' },
    { iso: 'AT', valor: 'Xelim' }, { iso: 'FI', valor: 'Markka' }, { iso: 'NL', valor: 'Florim' }, { iso: 'FR', valor: 'Franco' }, { iso: 'IE', valor: 'Libra' },
    { iso: 'SI', valor: 'Tolar' }, { iso: 'EE', valor: 'Kroon' }, { iso: 'LV', valor: 'Lats' }, { iso: 'LT', valor: 'Litas' }, { iso: 'HR', valor: 'Kuna' },
    { iso: 'SK', valor: 'Koruna' }, { iso: 'BG', valor: 'Lev' }, { iso: 'EC', valor: 'Sucre' }, { iso: 'SV', valor: 'Colón' }, { iso: 'PE', valor: 'Inti' }, { iso: 'AR', valor: 'Austral' },
    { iso: 'UA', valor: 'Karbovanets' }, { iso: 'GN', valor: 'Syli' }, { iso: 'CD', valor: 'Zaire' }, { iso: 'BR', valor: 'Cruzeiro real' },
  ],
  // Usado nos dois sentidos: nome antigo do país e nome atual de cada nome antigo.
  nomesAntigos: [
    { iso: 'LK', valor: 'Ceilão' }, { iso: 'ZW', valor: 'Rodésia do Sul' }, { iso: 'MM', valor: 'Birmânia' }, { iso: 'TH', valor: 'Sião' },
    { iso: 'IR', valor: 'Pérsia' }, { iso: 'GH', valor: 'Costa do Ouro' }, { iso: 'ZM', valor: 'Rodésia do Norte' }, { iso: 'ET', valor: 'Abissínia' },
    { iso: 'BF', valor: 'Alto Volta' }, { iso: 'CD', valor: 'Zaire' }, { iso: 'BJ', valor: 'Daomé' }, { iso: 'LS', valor: 'Basutolândia' },
    { iso: 'BW', valor: 'Bechuanalândia' }, { iso: 'MW', valor: 'Niassalândia' }, { iso: 'VU', valor: 'Novas Hébridas' }, { iso: 'ML', valor: 'Sudão Francês' },
    { iso: 'CF', valor: 'Ubangui-Chari' }, { iso: 'BZ', valor: 'Honduras Britânicas' }, { iso: 'ID', valor: 'Índias Orientais Holandesas' }, { iso: 'BD', valor: 'Paquistão Oriental' },
    { iso: 'NA', valor: 'Sudoeste Africano' }, { iso: 'JO', valor: 'Transjordânia' }, { iso: 'AE', valor: 'Estados da Trégua' }, { iso: 'KI', valor: 'Ilhas Gilbert' },
  ],
  // origem: código de país atual ou nome de país extinto.
  fronteirasMudaram: [
    { iso: 'SK', origem: 'Tchecoslováquia' }, { iso: 'CZ', origem: 'Tchecoslováquia' }, { iso: 'HR', origem: 'Iugoslávia' }, { iso: 'SI', origem: 'Iugoslávia' },
    { iso: 'BA', origem: 'Iugoslávia' }, { iso: 'MK', origem: 'Iugoslávia' }, { iso: 'UA', origem: 'União Soviética' }, { iso: 'KZ', origem: 'União Soviética' },
    { iso: 'BY', origem: 'União Soviética' }, { iso: 'MD', origem: 'União Soviética' }, { iso: 'GE', origem: 'União Soviética' }, { iso: 'AM', origem: 'União Soviética' },
    { iso: 'AZ', origem: 'União Soviética' }, { iso: 'UZ', origem: 'União Soviética' }, { iso: 'TM', origem: 'União Soviética' }, { iso: 'KG', origem: 'União Soviética' },
    { iso: 'TJ', origem: 'União Soviética' }, { iso: 'ER', origem: 'ET' }, { iso: 'TL', origem: 'ID' },
    { iso: 'BD', origem: 'PK' }, { iso: 'SG', origem: 'MY' }, { iso: 'NA', origem: 'ZA' }, { iso: 'SS', origem: 'SD' },
  ],
  pontos: [{"nome":"Torre Eiffel","iso":"FR"},{"nome":"Cristo Redentor","iso":"BR"},{"nome":"Machu Picchu","iso":"PE"},{"nome":"Coliseu","iso":"IT"},{"nome":"Taj Mahal","iso":"IN"},{"nome":"Grande Muralha da China","iso":"CN"},{"nome":"Pirâmides de Gizé","iso":"EG"},{"nome":"Estátua da Liberdade","iso":"US"},{"nome":"Big Ben","iso":"GB"},{"nome":"Sagrada Família","iso":"ES"},{"nome":"Torre de Pisa","iso":"IT"},{"nome":"Acrópole de Atenas","iso":"GR"},{"nome":"Angkor Wat","iso":"KH"},{"nome":"Petra","iso":"JO"},{"nome":"Ópera de Sydney","iso":"AU"},{"nome":"Kremlin de Moscou","iso":"RU"},{"nome":"Chichén Itzá","iso":"MX"},{"nome":"Monte Rushmore","iso":"US"},{"nome":"Stonehenge","iso":"GB"},{"nome":"Torre CN","iso":"CA"},
    // Acrescentados em 2026-12-22, com país conferido na Wikidata.
    { nome: "Portão de Brandemburgo", iso: 'DE' }, { nome: "Castelo de Neuschwanstein", iso: 'DE' }, { nome: "Santa Sofia (Istambul)", iso: 'TR' }, { nome: "Burj Khalifa", iso: 'AE' },
    { nome: "Monte Fuji", iso: 'JP' }, { nome: "Cidade Proibida", iso: 'CN' }, { nome: "Exército de Terracota", iso: 'CN' }, { nome: "Moais", iso: 'CL' },
    { nome: "Ponte Golden Gate", iso: 'US' }, { nome: "Tower Bridge", iso: 'GB' }, { nome: "Museu do Louvre", iso: 'FR' }, { nome: "Monte Saint-Michel", iso: 'FR' },
    { nome: "Torre de Belém", iso: 'PT' }, { nome: "Atomium", iso: 'BE' }, { nome: "Castelo de Praga", iso: 'CZ' }, { nome: "Fontana di Trevi", iso: 'IT' },
    { nome: "Catedral de São Basílio", iso: 'RU' }, { nome: "Palácio de Schönbrunn", iso: 'AT' }, { nome: "Torres Petronas", iso: 'MY' }, { nome: "Marina Bay Sands", iso: 'SG' },
    { nome: "Merlion", iso: 'SG' }, { nome: "Pagode Shwedagon", iso: 'MM' }, { nome: "Wat Arun", iso: 'TH' }, { nome: "Montanha da Mesa", iso: 'ZA' },
    { nome: "Mesquita Hassan II", iso: 'MA' }, { nome: "Obelisco de Buenos Aires", iso: 'AR' }, { nome: "Salar de Uyuni", iso: 'BO' }, { nome: "Pão de Açúcar", iso: 'BR' },
    { nome: "Tikal", iso: 'GT' }, { nome: "Registan", iso: 'UZ' }, { nome: "Falésias de Moher", iso: 'IE' }, { nome: "Uluru", iso: 'AU' },
    { nome: "Milford Sound", iso: 'NZ' }, { nome: "Castelo de Bran", iso: 'RO' }, { nome: "Rijksmuseum", iso: 'NL' }, { nome: "Hallgrímskirkja", iso: 'IS' },
    { nome: "Parlamento de Budapeste", iso: 'HU' }, { nome: "Stari Most (Mostar)", iso: 'BA' }, { nome: "Igrejas de Lalibela", iso: 'ET' },
  ],
  sitios: [{"nome":"Centro Histórico de Ouro Preto","iso":"BR"},{"nome":"Brasília","iso":"BR"},{"nome":"Centro Histórico de Olinda","iso":"BR"},{"nome":"Teotihuacán","iso":"MX"},{"nome":"Petra","iso":"JO"},{"nome":"Centro Histórico de Cuzco","iso":"PE"},{"nome":"Angkor","iso":"KH"},{"nome":"Palácio do Potala","iso":"CN"},{"nome":"Veneza e sua laguna","iso":"IT"},{"nome":"Delos","iso":"GR"},{"nome":"Cidade velha de Edimburgo","iso":"GB"},{"nome":"Ilhas Galápagos","iso":"EC"},{"nome":"Parque Nacional de Yellowstone","iso":"US"},{"nome":"Tebas (Egito)","iso":"EG"},{"nome":"Cidade do Vaticano","iso":"VA"},{"nome":"Cidade velha de Dubrovnik","iso":"HR"},{"nome":"Centro Histórico de São Petersburgo","iso":"RU"},{"nome":"Centro Histórico de Cracóvia","iso":"PL"},{"nome":"Parque Nacional do Serengeti","iso":"TZ"},{"nome":"Centro Histórico de Quito","iso":"EC"},
    // Acrescentados em 2026-12-22, com país conferido na Wikidata. A Argentina tem um parque de mesmo nome do outro lado das cataratas.
    { nome: "Parque Nacional do Iguaçu", iso: 'BR', tambem: ['AR'] }, { nome: "Copán", iso: 'HN' }, { nome: "Palenque", iso: 'MX' }, { nome: "Chan Chan", iso: 'PE' },
    { nome: "Tiwanaku", iso: 'BO' }, { nome: "Parque Nacional Rapa Nui", iso: 'CL' }, { nome: "Havana Velha", iso: 'CU' }, { nome: "Cidade velha de Quebec", iso: 'CA' },
    { nome: "Parque Nacional do Grand Canyon", iso: 'US' }, { nome: "Bryggen", iso: 'NO' }, { nome: "Torre de Londres", iso: 'GB' }, { nome: "Palácio de Versalhes", iso: 'FR' },
    { nome: "Catedral de Chartres", iso: 'FR' }, { nome: "Catedral de Colônia", iso: 'DE' }, { nome: "Ilha dos Museus", iso: 'DE' }, { nome: "Alhambra", iso: 'ES' },
    { nome: "Mosteiro dos Jerônimos", iso: 'PT' }, { nome: "Meteora", iso: 'GR' }, { nome: "Parque Nacional dos Lagos de Plitvice", iso: 'HR' }, { nome: "Auschwitz-Birkenau", iso: 'PL' },
    { nome: "Suomenlinna", iso: 'FI' }, { nome: "Lago Baikal", iso: 'RU' }, { nome: "Éfeso", iso: 'TR' }, { nome: "Palmira", iso: 'SY' },
    { nome: "Baalbek", iso: 'LB' }, { nome: "Biblos", iso: 'LB' }, { nome: "Persépolis", iso: 'IR' }, { nome: "Hatra", iso: 'IQ' },
    { nome: "Mohenjo-daro", iso: 'PK' }, { nome: "Taxila", iso: 'PK' }, { nome: "Cavernas de Ajanta", iso: 'IN' }, { nome: "Sigiriya", iso: 'LK' },
    { nome: "Bagan", iso: 'MM' }, { nome: "Ayutthaya", iso: 'TH' }, { nome: "Luang Prabang", iso: 'LA' }, { nome: "Baía de Ha Long", iso: 'VN' },
    { nome: "Borobudur", iso: 'ID' }, { nome: "Prambanan", iso: 'ID' }, { nome: "Cavernas de Mogao", iso: 'CN' }, { nome: "Castelo de Himeji", iso: 'JP' },
    { nome: "Santuário de Itsukushima", iso: 'JP' }, { nome: "Fortaleza de Hwaseong", iso: 'KR' }, { nome: "Grande Barreira de Coral", iso: 'AU' }, { nome: "Parque Nacional de Tongariro", iso: 'NZ' },
    { nome: "Abu Simbel", iso: 'EG' }, { nome: "Léptis Magna", iso: 'LY' }, { nome: "Timgad", iso: 'DZ' }, { nome: "Aït Ben Haddou", iso: 'MA' },
    { nome: "Volubilis", iso: 'MA' }, { nome: "Timbuktu", iso: 'ML' }, { nome: "Aksum", iso: 'ET' }, { nome: "Cidade velha de Lamu", iso: 'KE' },
    { nome: "Ilha Robben", iso: 'ZA' }, { nome: "Ilha de Goreia", iso: 'SN' }, { nome: "Floresta Impenetrável de Bwindi", iso: 'UG' }, { nome: "Delta do Okavango", iso: 'BW' },
    { nome: "Atol de Aldabra", iso: 'SC' }, { nome: "Mosteiro de Rila", iso: 'BG' }, { nome: "Parque Nacional de Thingvellir", iso: 'IS' }, { nome: "Skellig Michael", iso: 'IE' },
  ],
  extintos: [
    'União Soviética', 'Iugoslávia', 'Tchecoslováquia', 'Alemanha Oriental', 'Iêmen do Sul', 'Império Austro-Húngaro',
    'Império Otomano', 'Prússia', 'República Árabe Unida', 'Vietnã do Sul', 'Sérvia e Montenegro', 'Grã-Colômbia',
    'República do Texas',
  ],
}
writeFileSync('src/data/lote3Memoria.json', JSON.stringify(M) + '\n')
console.log(Object.fromEntries(Object.entries(M).map(([k, v]) => [k, v.length])))
