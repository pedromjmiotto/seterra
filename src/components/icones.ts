// Ícone de cada tela e quiz: emoji do sistema, então funciona offline e sem arquivos extras.
const ICONES: Record<string, string> = {
  europa: '🌍',
  america: '🌎',
  'estados-eua': '🇺🇸',
  mundo: '🌐',
  dominio: '🗺️',
  perguntas: '🏳️',
  estudo: '📚',
  diario: '📅',
  estatisticas: '📊',
}

export function iconeQuiz(id: string): string {
  return ICONES[id] ?? '🗺️'
}
