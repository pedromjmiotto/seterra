// Itens 249 e 250 (pontos e sítios, de memória, conferidos em verificar249) e 253 a 260 do lote 3: dados escritos a partir do conhecimento do modelo (exceção do usuário, 2026-12-14).
// Não vêm de arquivo de fonte. Todos estão marcados para revisão em DATA_SOURCES.md.
// Gera src/data/lote3Memoria.json.
import { writeFileSync } from 'node:fs'
const M = {
  esportes: [
    { iso: 'BR', valor: 'Futebol' }, { iso: 'JP', valor: 'Sumô' }, { iso: 'CA', valor: 'Hóquei no gelo' },
    { iso: 'US', valor: 'Beisebol' }, { iso: 'IN', valor: 'Hóquei sobre grama' }, { iso: 'NZ', valor: 'Rúgbi' },
    { iso: 'KR', valor: 'Taekwondo' }, { iso: 'FI', valor: 'Pesäpallo' }, { iso: 'PH', valor: 'Sepak takraw' },
    { iso: 'AF', valor: 'Buzkashi' }, { iso: 'TR', valor: 'Luta com óleo' }, { iso: 'MN', valor: 'Luta mongol (bökh)' },
  ],
  instrumentos: [
    { iso: 'GB', valor: 'Gaita de foles' }, { iso: 'JP', valor: 'Koto' }, { iso: 'IN', valor: 'Sitar' },
    { iso: 'IE', valor: 'Bodhrán' }, { iso: 'AR', valor: 'Bandoneón' }, { iso: 'MN', valor: 'Morin khuur' },
    { iso: 'ID', valor: 'Gamelão' }, { iso: 'EG', valor: 'Oud' }, { iso: 'PE', valor: 'Charango' },
    { iso: 'RU', valor: 'Balalaica' }, { iso: 'GR', valor: 'Bouzouki' }, { iso: 'UA', valor: 'Bandura' },
  ],
  dancas: [
    { iso: 'AR', valor: 'Tango' }, { iso: 'BR', valor: 'Samba' }, { iso: 'ES', valor: 'Flamenco' },
    { iso: 'IN', valor: 'Kathak' }, { iso: 'GR', valor: 'Syrtaki' },
    { iso: 'IE', valor: 'Sapateado irlandês' }, { iso: 'MX', valor: 'Jarabe tapatío' },
  ],
  moedas: [
    { iso: 'ZW', valor: 'Dólar rodesiano' }, { iso: 'LK', valor: 'Rúpia do Ceilão' }, { iso: 'GH', valor: 'Libra da Costa do Ouro' },
    { iso: 'CD', valor: 'Zaire' },
  ],
  nomesAntigos: [
    { iso: 'LK', valor: 'Ceilão' }, { iso: 'ZW', valor: 'Rodésia do Sul' }, { iso: 'MM', valor: 'Birmânia' },
    { iso: 'TH', valor: 'Sião' }, { iso: 'IR', valor: 'Pérsia' }, { iso: 'GH', valor: 'Costa do Ouro' },
    { iso: 'ZM', valor: 'Rodésia do Norte' }, { iso: 'ET', valor: 'Abissínia' }, { iso: 'BF', valor: 'Alto Volta' },
    { iso: 'CD', valor: 'Zaire' }, { iso: 'BJ', valor: 'Daomé' }, { iso: 'LS', valor: 'Basutolândia' }, { iso: 'BW', valor: 'Bechuanalândia' },
  ],
  mudouNome: [
    { antigo: 'Rodésia do Sul', atual: 'Zimbábue' }, { antigo: 'Birmânia', atual: 'Mianmar' },
    { antigo: 'Suazilândia', atual: 'Eswatini' }, { antigo: 'Macedônia', atual: 'Macedônia do Norte' },
    { antigo: 'Alto Volta', atual: 'Burkina Faso' },
    { antigo: 'Ceilão', atual: 'Sri Lanka' }, { antigo: 'Pérsia', atual: 'Irã' }, { antigo: 'Sião', atual: 'Tailândia' },
    { antigo: 'Costa do Ouro', atual: 'Gana' }, { antigo: 'Rodésia do Norte', atual: 'Zâmbia' }, { antigo: 'Daomé', atual: 'Benim' },
    { antigo: 'Zaire', atual: 'República Democrática do Congo' }, { antigo: 'Basutolândia', atual: 'Lesoto' }, { antigo: 'Bechuanalândia', atual: 'Botsuana' },
  ],
  fronteirasMudaram: [
    { novo: 'Eslováquia', origem: 'Tchecoslováquia' }, { novo: 'Tchéquia', origem: 'Tchecoslováquia' },
    { novo: 'Croácia', origem: 'Iugoslávia' }, { novo: 'Eslovênia', origem: 'Iugoslávia' },
    { novo: 'Ucrânia', origem: 'União Soviética' }, { novo: 'Cazaquistão', origem: 'União Soviética' },
    { novo: 'Eritreia', origem: 'Etiópia' }, { novo: 'Timor-Leste', origem: 'Indonésia' },
    { novo: 'Sudão do Sul', origem: 'Sudão' },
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
    'União Soviética', 'Iugoslávia', 'Tchecoslováquia', 'Alemanha Oriental', 'Iêmen do Sul', 'Zaire', 'Império Austro-Húngaro',
  ],
}
writeFileSync('src/data/lote3Memoria.json', JSON.stringify(M) + '\n')
console.log(Object.fromEntries(Object.entries(M).map(([k, v]) => [k, v.length])))
