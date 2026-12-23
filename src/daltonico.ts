import { lerConfig } from './config'
import { IDIOMA } from './textos'
import type { Idioma } from './i18n/idiomas'

// No modo daltonismo o mapa troca verde por azul e vermelho por laranja (index.css): os textos que citam essas cores acompanham.
export const TROCAS: Record<Idioma, [verde: [string, string], vermelho: [string, string]]> = {
  pt: [['verde', 'azul'], ['Vermelho:', 'Laranja:']],
  en: [['green', 'blue'], ['Red:', 'Orange:']],
  es: [['verde', 'azul'], ['Rojo:', 'Naranja:']],
  fr: [['vert', 'bleu'], ['Rouge :', 'Orange :']],
  it: [['verde', 'blu'], ['Rosso:', 'Arancione:']],
  de: [['grün', 'blau'], ['Rot:', 'Orange:']],
  nl: [['groen', 'blauw'], ['Rood:', 'Oranje:']],
  sv: [['grön', 'blå'], ['Rött:', 'Orange:']],
  pl: [['zielony', 'niebieski'], ['Czerwony:', 'Pomarańczowy:']],
  cs: [['zelená', 'modrá'], ['Červená:', 'Oranžová:']],
  hu: [['zöld', 'kék'], ['Piros:', 'Narancssárga:']],
  ro: [['verde', 'albastru'], ['Roșu:', 'Portocaliu:']],
  id: [['hijau', 'biru'], ['Merah:', 'Oranye:']],
  fil: [['berde', 'asul'], ['Pula:', 'Kahel:']],
  az: [['yaşıl', 'mavi'], ['Qırmızı:', 'Narıncı:']],
  uz: [['yashil', 'ko‘k'], ['Qizil:', 'To‘q sariq:']],
  sw: [['kijani', 'bluu'], ['Nyekundu:', 'Rangi ya machungwa:']],
  ha: [['kore', 'shuɗi'], ['Ja:', 'Launin lemu:']],
  yo: [['aláwọ̀ ewé', 'búlúù'], ['Pupa:', 'Àwọ̀ ọsàn:']],
}

export const trocarCores = (texto: string, idioma: Idioma): string => TROCAS[idioma].reduce((t, [de, para]) => t.replace(de, para), texto)

export const textoComCores = (texto: string): string => (lerConfig().daltonico ? trocarCores(texto, IDIOMA) : texto)
