// Nome certo da divisão de cada país (província, cantão...). O tipo vem do Natural Earth
// (src/data/tiposDivisao.json); aqui só a tradução, com o gênero para a frase concordar.
import TIPOS from '../data/tiposDivisao.json'
import type { Idioma } from '../i18n/idiomas'

type Termo = { um: string; varios: string; f: boolean }
const t = (um: string, varios: string, f = false): Termo => ({ um, varios, f })

const TERMOS: Record<string, Record<Idioma, Termo>> = {
  State: { pt: t('estado', 'estados'), en: t('state', 'states'), es: t('estado', 'estados') },
  'Administrative State': { pt: t('estado', 'estados'), en: t('state', 'states'), es: t('estado', 'estados') },
  Province: { pt: t('província', 'províncias', true), en: t('province', 'provinces'), es: t('provincia', 'provincias', true) },
  'Autonomous Province': { pt: t('província', 'províncias', true), en: t('province', 'provinces'), es: t('provincia', 'provincias', true) },
  Region: { pt: t('região', 'regiões', true), en: t('region', 'regions'), es: t('región', 'regiones', true) },
  'Regional Council': { pt: t('região', 'regiões', true), en: t('region', 'regions'), es: t('región', 'regiones', true) },
  District: { pt: t('distrito', 'distritos'), en: t('district', 'districts'), es: t('distrito', 'distritos') },
  Department: { pt: t('departamento', 'departamentos'), en: t('department', 'departments'), es: t('departamento', 'departamentos') },
  County: { pt: t('condado', 'condados'), en: t('county', 'counties'), es: t('condado', 'condados') },
  'Urban county': { pt: t('condado', 'condados'), en: t('county', 'counties'), es: t('condado', 'condados') },
  Prefecture: { pt: t('prefeitura', 'prefeituras', true), en: t('prefecture', 'prefectures'), es: t('prefectura', 'prefecturas', true) },
  Governorate: { pt: t('governadoria', 'governadorias', true), en: t('governorate', 'governorates'), es: t('gobernación', 'gobernaciones', true) },
  Parish: { pt: t('paróquia', 'paróquias', true), en: t('parish', 'parishes'), es: t('parroquia', 'parroquias', true) },
  Municipality: { pt: t('município', 'municípios'), en: t('municipality', 'municipalities'), es: t('municipio', 'municipios') },
  Canton: { pt: t('cantão', 'cantões'), en: t('canton', 'cantons'), es: t('cantón', 'cantones') },
  Division: { pt: t('divisão', 'divisões', true), en: t('division', 'divisions'), es: t('división', 'divisiones', true) },
  Emirate: { pt: t('emirado', 'emirados'), en: t('emirate', 'emirates'), es: t('emirato', 'emiratos') },
  Voivodeship: { pt: t('voivodia', 'voivodias', true), en: t('voivodeship', 'voivodeships'), es: t('voivodato', 'voivodatos') },
  Atoll: { pt: t('atol', 'atóis'), en: t('atoll', 'atolls'), es: t('atolón', 'atolones') },
}
const PADRAO = TERMOS.Region

export function divisao(pais: string, idioma: Idioma): Termo {
  return (TERMOS[pais === 'US' ? 'State' : (TIPOS as Record<string, string>)[pais]] ?? PADRAO)[idioma]
}
