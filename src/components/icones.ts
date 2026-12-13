import { createElement, type ReactNode } from 'react'
import bandeiraEua from '../../node_modules/flag-icons/flags/4x3/us.svg?url'

// Ícone de cada tela e quiz: emoji do sistema, então funciona offline e sem arquivos extras.
const ICONES: Record<string, ReactNode> = {
  europa: '🌍',
  america: '🌎',
  // O Windows não desenha o emoji de bandeira (mostra "US").
  'estados-eua': createElement('img', { src: bandeiraEua, alt: '', className: 'icone-bandeira' }),
  mundo: '🌐',
  'cont:África': '🌍',
  'cont:Ásia': '🌏',
  'cont:Oceania': '🌏',
  dominio: '🗺️',
  perguntas: '🏳️',
  estudo: '📚',
  diario: '📅',
  estatisticas: '📊',
}

export function iconeQuiz(id: string): ReactNode {
  return ICONES[id] ?? '🗺️'
}
