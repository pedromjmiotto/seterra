import { createElement, type ReactNode } from 'react'
import { IconeInicio } from './IconesInicio'
import bandeiraEua from '../../node_modules/flag-icons/flags/4x3/us.svg?url'

// Ícone de cada tela e quiz: traço SVG do projeto, sem depender de emoji do sistema.
const ICONES: Record<string, ReactNode> = {
  europa: createElement(IconeInicio, { nome: 'globo' }),
  america: createElement(IconeInicio, { nome: 'globo' }),
  // Bandeira de estado dos EUA: foto da bandeira, porque o Windows não desenha o emoji de bandeira (mostra "US").
  'estados-eua': createElement('img', { src: bandeiraEua, alt: '', className: 'icone-bandeira' }),
  mundo: createElement(IconeInicio, { nome: 'globo' }),
  'cont:Europa': createElement(IconeInicio, { nome: 'globo' }),
  'grupo:norte-central': createElement(IconeInicio, { nome: 'globo' }),
  'grupo:sul-caribe': createElement(IconeInicio, { nome: 'globo' }),
  'cont:África': createElement(IconeInicio, { nome: 'globo' }),
  'cont:Ásia': createElement(IconeInicio, { nome: 'globo' }),
  'cont:Oceania': createElement(IconeInicio, { nome: 'globo' }),
  dominio: createElement(IconeInicio, { nome: 'mapa' }),
  perguntas: createElement(IconeInicio, { nome: 'bandeira' }),
  estudo: createElement(IconeInicio, { nome: 'estudo' }),
  diario: createElement(IconeInicio, { nome: 'diario' }),
  estatisticas: createElement(IconeInicio, { nome: 'grafico' }),
}

export function iconeQuiz(id: string): ReactNode {
  return ICONES[id] ?? createElement(IconeInicio, { nome: 'mapa' })
}
