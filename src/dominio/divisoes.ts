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
const PADRAO = TERMOS.Region

export function divisao(pais: string, idioma: Idioma): Termo {
  return porIdioma(TERMOS[pais === 'US' ? 'State' : (TIPOS as Record<string, string>)[pais]] ?? PADRAO, idioma) ?? PADRAO.en!
}
