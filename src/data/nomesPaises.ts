// Nomes de países por idioma (i18n-iso-countries, licença MIT). O pt-BR usa o nome do próprio dado (world.json).
import countries from 'i18n-iso-countries'
import en from 'i18n-iso-countries/langs/en.json'
import es from 'i18n-iso-countries/langs/es.json'
import pt from 'i18n-iso-countries/langs/pt.json'
import { IDIOMA, type Idioma } from '../i18n/idiomas'

countries.registerLocale(pt)
countries.registerLocale(en)
countries.registerLocale(es)

// Nome de um país no idioma atual. Sem tradução no pacote, cai no nome do dado.
export function nomeDoPais(alpha2: string, nomePt: string, idioma: Idioma = IDIOMA): string {
  if (idioma === 'pt') return nomePt
  return countries.getName(alpha2, idioma) ?? nomePt
}

export { countries }
