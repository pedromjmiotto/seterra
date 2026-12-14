import { salvar } from './game/salvar'
// Preferências visuais e de idioma. Ficam no localStorage; o tema e o daltonismo viram atributos no <html>, lidos pelo CSS.
import type { Dificuldade } from './components/GeoMap'
import { definirIdioma, type Idioma } from './i18n/idiomas'

export type Tema = 'automatico' | 'claro' | 'escuro'
export interface Config {
  tema: Tema
  daltonico: boolean
  realista: boolean
  lupa: boolean
  tamanhoTexto: 'normal' | 'grande'
  mapaEscuro: boolean
  idioma: Idioma
  som: boolean
  dificuldade: Dificuldade
}

const CHAVE = 'seterra:config'
const PADRAO: Config = { tema: 'automatico', daltonico: false, realista: false, lupa: true, tamanhoTexto: 'normal', mapaEscuro: false, idioma: 'pt', som: false, dificuldade: 'fronteiras' }

export function lerConfig(): Config {
  try {
    return { ...PADRAO, ...(JSON.parse(localStorage.getItem(CHAVE) ?? '{}') as Partial<Config>) }
  } catch {
    return PADRAO
  }
}

export function aplicarConfig(c: Config): void {
  const el = document.documentElement
  definirIdioma(c.idioma)
  el.lang = c.idioma
  if (c.tema === 'automatico') delete el.dataset.tema
  else el.dataset.tema = c.tema
  if (c.daltonico) el.dataset.daltonico = 'sim'
  else delete el.dataset.daltonico
  if (c.realista) el.dataset.realista = 'sim'
  else delete el.dataset.realista
  if (c.lupa) el.dataset.lupa = 'sim'
  else delete el.dataset.lupa
  if (c.tamanhoTexto === 'grande') el.dataset.texto = 'grande'
  else delete el.dataset.texto
  if (c.mapaEscuro) el.dataset.mapaEscuro = 'sim'
  else delete el.dataset.mapaEscuro
}

export function salvarConfig(c: Config): void {
  try {
    salvar(CHAVE, JSON.stringify(c))
  } catch {
    // armazenamento indisponível: a preferência vale só nesta sessão
  }
}
