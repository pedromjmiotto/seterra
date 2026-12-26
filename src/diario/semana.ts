import nomesDatas from '../data/nomesDatas.json'
import { IDIOMA } from '../textos'

export const localeData = () => ({ pt: 'pt-BR', es: 'es-ES' } as Record<string, string>)[IDIOMA] ?? IDIOMA

// Idiomas que o navegador não traz: nomes do CLDR guardados no projeto.
export const nomesDeData = () => (nomesDatas as Record<string, { dias: string[]; meses: string[] }>)[IDIOMA]

// Nomes curtos dos dias, de domingo a sábado.
export const diasDaSemana = (): string[] => nomesDeData()?.dias ?? Array.from({ length: 7 }, (_, i) => new Date(2026, 0, 4 + i).toLocaleDateString(localeData(), { weekday: 'short' }))
