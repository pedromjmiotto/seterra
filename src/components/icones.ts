import { createElement, type ReactNode } from 'react'
import { IconeContinente } from './IconeContinente'
import CONTORNOS from '../data/iconesContinentes.json'
import { IconeInicio } from './IconesInicio'
import bandeiraEua from '../../node_modules/flag-icons/flags/4x3/us.svg?url'

// Ícone de cada tela e quiz: traço SVG do projeto, sem depender de emoji do sistema.
const ICONES: Record<string, ReactNode> = {
  // Bandeira de estado dos EUA: foto da bandeira, porque o Windows não desenha o emoji de bandeira (mostra "US").
  'estados-eua': createElement('img', { src: bandeiraEua, alt: '', className: 'icone-bandeira' }),
  mundo: createElement(IconeInicio, { nome: 'globo' }),
  dominio: createElement(IconeInicio, { nome: 'mapa' }),
  perguntas: createElement(IconeInicio, { nome: 'bandeira' }),
  estudo: createElement(IconeInicio, { nome: 'estudo' }),
  diario: createElement(IconeInicio, { nome: 'diario' }),
  estatisticas: createElement(IconeInicio, { nome: 'grafico' }),
}

// Quiz de continente ou sub-região: o contorno dele.
const CONTINENTE_DE = new Map<string, string>(Object.entries(CONTORNOS).flatMap(([nome, { subs }]) => [`cont:${nome}`, ...Object.keys(subs)].map((s): [string, string] => [s, nome])))
CONTINENTE_DE.set('cont:Américas', 'América')

export function iconeQuiz(id: string): ReactNode {
  const nome = CONTINENTE_DE.get(id)
  if (nome) return createElement(IconeContinente, { nome, sub: id.startsWith('cont:') ? undefined : id })
  // Quizzes de perguntas e de capitais, na lista das estatísticas.
  const outro = /^extra:/.test(id) ? 'quebraCabeca' : /^(perg:)?bandeiras:/.test(id) ? 'bandeira' : /:capitais:/.test(id) ? 'predio' : /^(cidades:|dom:(am|eua):)/.test(id) ? 'marcador' : 'mapa'
  return ICONES[id] ?? createElement(IconeInicio, { nome: outro })
}
