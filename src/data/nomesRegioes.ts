import { IDIOMA, TEXTOS } from '../i18n/idiomas'
import NOMES from './nomesRegioes.json'

// Nome de continente, sub-região ou grupo no idioma atual; `nome` é o dos dados, em português.
export function nomeRegiao(nome: string): string {
  if (IDIOMA === 'pt') return nome
  const [norteCentral, sul, caribe] = TEXTOS.gruposRegiao
  const reaproveitados: Record<string, string> = {
    América: TEXTOS.regioes.Américas, Caribe: caribe, 'América do Norte e Central': norteCentral, 'América do Sul e Caribe': `${sul} + ${caribe}`,
  }
  return TEXTOS.regioes[nome] ?? reaproveitados[nome] ?? (NOMES as Record<string, Partial<Record<string, string>>>)[nome]?.[IDIOMA] ?? nome
}
