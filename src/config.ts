// Preferências visuais (tema e daltonismo). Ficam no localStorage e viram atributos no <html>, lidos pelo CSS.
export type Tema = 'automatico' | 'claro' | 'escuro'
export interface Config {
  tema: Tema
  daltonico: boolean
}

const CHAVE = 'seterra:config'
const PADRAO: Config = { tema: 'automatico', daltonico: false }

export function lerConfig(): Config {
  try {
    return { ...PADRAO, ...(JSON.parse(localStorage.getItem(CHAVE) ?? '{}') as Partial<Config>) }
  } catch {
    return PADRAO
  }
}

export function aplicarConfig(c: Config): void {
  const el = document.documentElement
  if (c.tema === 'automatico') delete el.dataset.tema
  else el.dataset.tema = c.tema
  if (c.daltonico) el.dataset.daltonico = 'sim'
  else delete el.dataset.daltonico
}

export function salvarConfig(c: Config): void {
  try {
    localStorage.setItem(CHAVE, JSON.stringify(c))
  } catch {
    // armazenamento indisponível: a preferência vale só nesta sessão
  }
}
