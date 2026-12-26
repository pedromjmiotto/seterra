// Nome certo da divisão de cada país (província, cantão...). O tipo vem do Natural Earth
// (src/data/tiposDivisao.json); aqui só a tradução, com o gênero para a frase concordar.
import TIPOS from '../data/tiposDivisao.json'
import { porIdioma, type Idioma } from '../i18n/idiomas'

type Termo = { um: string; varios: string; f: boolean }
const t = (um: string, varios: string, f = false): Termo => ({ um, varios, f })

const TERMOS: Record<string, Partial<Record<Idioma, Termo>>> = {
  State: { pt: t('estado', 'estados'), en: t('state', 'states'), es: t('estado', 'estados'), fr: t('état', 'états') },
  'Administrative State': { pt: t('estado', 'estados'), en: t('state', 'states'), es: t('estado', 'estados'), fr: t('état', 'états') },
  Province: { pt: t('província', 'províncias', true), en: t('province', 'provinces'), es: t('provincia', 'provincias', true), fr: t('province', 'provinces') },
  'Autonomous Province': { pt: t('província', 'províncias', true), en: t('province', 'provinces'), es: t('provincia', 'provincias', true), fr: t('province', 'provinces') },
  Region: { pt: t('região', 'regiões', true), en: t('region', 'regions'), es: t('región', 'regiones', true), fr: t('région', 'régions') },
  'Regional Council': { pt: t('região', 'regiões', true), en: t('region', 'regions'), es: t('región', 'regiones', true), fr: t('région', 'régions') },
  District: { pt: t('distrito', 'distritos'), en: t('district', 'districts'), es: t('distrito', 'distritos'), fr: t('district', 'districts') },
  Department: { pt: t('departamento', 'departamentos'), en: t('department', 'departments'), es: t('departamento', 'departamentos'), fr: t('département', 'départements') },
  County: { pt: t('condado', 'condados'), en: t('county', 'counties'), es: t('condado', 'condados'), fr: t('comté', 'comtés') },
  'Urban county': { pt: t('condado', 'condados'), en: t('county', 'counties'), es: t('condado', 'condados'), fr: t('comté', 'comtés') },
  Prefecture: { pt: t('prefeitura', 'prefeituras', true), en: t('prefecture', 'prefectures'), es: t('prefectura', 'prefecturas', true), fr: t('préfecture', 'préfectures') },
  Governorate: { pt: t('governadoria', 'governadorias', true), en: t('governorate', 'governorates'), es: t('gobernación', 'gobernaciones', true), fr: t('gouvernorat', 'gouvernorats') },
  Parish: { pt: t('paróquia', 'paróquias', true), en: t('parish', 'parishes'), es: t('parroquia', 'parroquias', true), fr: t('paroisse', 'paroisses') },
  Municipality: { pt: t('município', 'municípios'), en: t('municipality', 'municipalities'), es: t('municipio', 'municipios'), fr: t('municipalité', 'municipalités') },
  Canton: { pt: t('cantão', 'cantões'), en: t('canton', 'cantons'), es: t('cantón', 'cantones'), fr: t('canton', 'cantons') },
  Division: { pt: t('divisão', 'divisões', true), en: t('division', 'divisions'), es: t('división', 'divisiones', true), fr: t('division', 'divisions') },
  Emirate: { pt: t('emirado', 'emirados'), en: t('emirate', 'emirates'), es: t('emirato', 'emiratos'), fr: t('émirat', 'émirats') },
  Voivodeship: { pt: t('voivodia', 'voivodias', true), en: t('voivodeship', 'voivodeships'), es: t('voivodato', 'voivodatos'), fr: t('voïvodie', 'voïvodies') },
  Atoll: { pt: t('atol', 'atóis'), en: t('atoll', 'atolls'), es: t('atolón', 'atolones'), fr: t('atoll', 'atolls') },
}
// Nos outros idiomas os textos só usam o plural. Sem isto, saía em inglês no meio da frase ("Quiz: states").
const ORDEM = ['State', 'Province', 'Region', 'District', 'Department', 'County', 'Prefecture', 'Governorate', 'Parish', 'Municipality', 'Canton', 'Division', 'Emirate', 'Voivodeship', 'Atoll']
const PLURAIS: Partial<Record<Idioma, string>> = {
  az: 'ştatlar, əyalətlər, regionlar, rayonlar, departamentlər, qraflıqlar, prefekturalar, mühafəzələr, icmalar, bələdiyyələr, kantonlar, dairələr, əmirliklər, voyevodluqlar, atollar',
  cs: 'státy, provincie, regiony, distrikty, departementy, hrabství, prefektury, guvernoráty, farnosti, obce, kantony, oblasti, emiráty, vojvodství, atoly',
  de: 'Bundesstaaten, Provinzen, Regionen, Distrikte, Departements, Grafschaften, Präfekturen, Gouvernements, Gemeinden, Gemeinden, Kantone, Divisionen, Emirate, Woiwodschaften, Atolle',
  fil: 'mga estado, mga lalawigan, mga rehiyon, mga distrito, mga departamento, mga kondado, mga prepektura, mga gobernorado, mga parokya, mga munisipalidad, mga kanton, mga dibisyon, mga emirato, mga boybodato, mga atol',
  ha: 'jihohi, larduna, yankuna, gundumomi, sassa, ƙananan hukumomi, larduna, larduna, gundumomi, ƙananan hukumomi, yankuna, sassa, masarautu, larduna, tsibirai',
  hu: 'államok, tartományok, régiók, körzetek, megyék, megyék, prefektúrák, kormányzóságok, egyházközségek, községek, kantonok, kerületek, emírségek, vajdaságok, atollok',
  id: 'negara bagian, provinsi, wilayah, distrik, departemen, kabupaten, prefektur, kegubernuran, paroki, kotamadya, kanton, divisi, emirat, provinsi, atol',
  it: 'stati, province, regioni, distretti, dipartimenti, contee, prefetture, governatorati, parrocchie, comuni, cantoni, divisioni, emirati, voivodati, atolli',
  nl: "staten, provincies, regio's, districten, departementen, graafschappen, prefecturen, gouvernementen, parochies, gemeenten, kantons, divisies, emiraten, woiwodschappen, atollen",
  pl: 'stany, prowincje, regiony, dystrykty, departamenty, hrabstwa, prefektury, gubernatorstwa, parafie, gminy, kantony, okręgi, emiraty, województwa, atole',
  ro: 'state, provincii, regiuni, districte, departamente, comitate, prefecturi, guvernorate, parohii, municipalități, cantoane, diviziuni, emirate, voievodate, atoli',
  sv: 'delstater, provinser, regioner, distrikt, departement, län, prefekturer, guvernement, socknar, kommuner, kantoner, divisioner, emirat, vojvodskap, atoller',
  sw: 'majimbo, mikoa, mikoa, wilaya, idara, kaunti, wilaya, mikoa, parokia, manispaa, majimbo, tarafa, falme, mikoa, atoli',
  uz: 'shtatlar, viloyatlar, mintaqalar, tumanlar, departamentlar, okruglar, prefekturalar, muhofazalar, okruglar, munitsipalitetlar, kantonlar, okruglar, amirliklar, voyevodaliklar, atollar',
  yo: 'ìpínlẹ̀, ìgbèríko, ẹkùn, àgbègbè, ẹ̀ka, ìjọba ìbílẹ̀, ẹkùn, ìgbèríko, àgbègbè, ìjọba ìbílẹ̀, ẹkùn, ẹkùn, ẹ́míréètì, ìgbèríko, erékùṣù',
}
const IGUAIS: Record<string, string> = { 'Administrative State': 'State', 'Autonomous Province': 'Province', 'Regional Council': 'Region', 'Urban county': 'County' }

export function divisao(pais: string, idioma: Idioma): Termo {
  const lido = pais === 'US' ? 'State' : (TIPOS as Record<string, string>)[pais]
  const tipo = lido in TERMOS ? (IGUAIS[lido] ?? lido) : 'Region'
  const plural = PLURAIS[idioma]?.split(', ')[ORDEM.indexOf(tipo)]
  return plural ? t(plural, plural) : porIdioma(TERMOS[tipo], idioma)!
}
