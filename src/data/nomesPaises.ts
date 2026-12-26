// Nomes de países por idioma: en e es do i18n-iso-countries (MIT), os outros do CLDR (nomesPaisesCldr.json). O pt-BR usa o nome do próprio dado (world.json).
import countries from 'i18n-iso-countries'
import en from 'i18n-iso-countries/langs/en.json'
import es from 'i18n-iso-countries/langs/es.json'
import pt from 'i18n-iso-countries/langs/pt.json'
import { IDIOMA, porIdioma, type Idioma } from '../i18n/idiomas'
import CAPITAIS_IDIOMAS from './capitaisIdiomas.json'
import { deTexto } from './emTexto'
import CLDR from './nomesPaisesCldr.json'

countries.registerLocale(pt)
countries.registerLocale(en)
countries.registerLocale(es)
// Em en e es, o arquivo traz só os países que o pacote chama pelo nome oficial ("Syrian Arab Republic").
const PACOTE: Partial<Record<string, { countries: Record<string, string | string[]> }>> = { en, es }
for (const [locale, nomes] of Object.entries(CLDR)) countries.registerLocale({ locale, countries: { ...PACOTE[locale]?.countries, ...nomes } })

// Nome de um país no idioma atual. Sem tradução no pacote, cai no nome do dado.
export function nomeDoPais(alpha2: string, nomePt: string, idioma: Idioma = IDIOMA): string {
  if (idioma === 'pt') return nomePt
  return countries.getName(alpha2, idioma) ?? countries.getName(alpha2, 'en') ?? nomePt
}

export { countries }

// Capitais no idioma atual, na ordem do dado. Português vem do dado; en e es vêm de capitaisIdiomas.json.
export function nomesCapitais(p: { alpha2: string; capitais: string[] }, idioma: Idioma = IDIOMA): string[] {
  if (idioma === 'pt') return p.capitais
  const t = deTexto<Partial<Record<Idioma, string[]>> | undefined>((CAPITAIS_IDIOMAS as Record<string, unknown>)[p.alpha2])
  return (t && porIdioma(t, idioma)) ?? p.capitais
}

// Outras grafias em português que também valem no modo digitar (a de Portugal e as que variam no Brasil).
const OUTRAS_GRAFIAS: Record<string, string> = {
  Copenhaga: 'Copenhague', Madrid: 'Madri', 'Helsínquia': 'Helsinque', 'Amesterdão': 'Amsterdã', 'Escópia': 'Skopje', Valletta: 'Valeta', Moscovo: 'Moscou', 'Teerão': 'Teerã',
  Islamabade: 'Islamabad', 'São Salvador': 'San Salvador', Riad: 'Riade', 'Nova Délhi': 'Nova Deli', Banguecoque: 'Bangcoque', 'São Domingos': 'Santo Domingo',
}

// Modo digitar: o nome em inglês da capital vale junto com o do idioma ("Moscow" para "Moscou").
// País com mais de uma capital: só em português, em que a ordem é a mesma do inglês.
export function outrosNomesCapitais(p: { alpha2: string; capitais: string[] }, idioma: Idioma = IDIOMA): Record<string, string> {
  const nomes = nomesCapitais(p, idioma)
  const grafias = idioma === 'pt' ? Object.entries(OUTRAS_GRAFIAS).filter(([, c]) => nomes.includes(c)) : []
  return nomes.length === 1 || idioma === 'pt' ? Object.fromEntries([...nomesCapitais(p, 'en').map((c, i) => [c, nomes[i]]), ...grafias]) : {}
}
