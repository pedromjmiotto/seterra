import { expect, it } from 'vitest'
import { aliasesCidades, aliasesSemTipo } from '../game/dominio'
import { juntarPequenas } from '../game/pequenas'
import { concluido, iniciarDigitar, tentar } from '../game/typeMode'
import { IDIOMAS } from '../i18n/idiomas'
import { aliasesDe } from './aliases'
import { CIDADES_POR_FIPS } from './cidadesEua'
import NOMES_CIDADES from './nomesCidades.json'
import { nomeEstadoAmerica } from './nomesEstadosAmerica'
import { carregarPaises } from './geo'
import { CONTINENTES, QUIZ_MUNDO, QUIZZES_AMERICAS } from './quizzesMundo'

type Cidade = { nome: string; a?: string; u?: string; pop: number; lat: number; lon: number }
type Itens = { id: string; nome: string }[]
const arquivos = import.meta.glob<{ estados: { id: string; nome: string; cidades: Cidade[] }[] }>('./estadosAmerica/*.json', { eager: true, import: 'default' })

// Digita o nome de cada item, como na tela: o quiz tem de acabar.
function sobra(itens: Itens, aliases: Record<string, string>): string {
  let e = iniciarDigitar(itens, aliases)
  for (const i of itens) e = tentar(e, i.nome).estado
  return concluido(e) ? '' : `${e.encontrados.length}/${itens.length}: ${itens.filter((i) => !e.encontrados.includes(i.id)).map((i) => i.nome).join(', ') || 'id repetido'}`
}

it('quem digita todos os países termina o quiz, em todo idioma', async () => {
  const presos: string[] = []
  for (const idioma of IDIOMAS) {
    const paises = await carregarPaises(idioma)
    for (const q of [QUIZ_MUNDO, ...QUIZZES_AMERICAS, ...CONTINENTES.flatMap((c) => [c.quiz, ...c.subregioes])]) {
      const itens = paises.filter((f) => q.itens.includes(f.id)).map((f) => ({ id: f.id, nome: f.properties.name }))
      const s = itens.length === q.itens.length ? sobra(itens, aliasesDe(idioma)) : `${itens.length} de ${q.itens.length} no mapa`
      if (s) presos.push(`${idioma} ${q.id} ${s}`)
    }
  }
  expect(presos).toEqual([])
}, 120_000)

it('quem digita todos os estados ou cidades termina o quiz, em todo idioma', () => {
  const presos: string[] = []
  const nomes = NOMES_CIDADES as Record<string, Partial<Record<string, string>>>
  const quizzes = [...CIDADES_POR_FIPS].map(([id, e]) => ({ id, cidades: e.cidades as { nome: string; a?: string; u?: string }[] }))
  for (const { estados } of Object.values(arquivos)) {
    quizzes.push(...estados, { id: estados[0].id, cidades: juntarPequenas(estados)?.cidades ?? [] })
    for (const idioma of IDIOMAS) {
      const itens = estados.map((e) => ({ id: e.id, nome: nomeEstadoAmerica(e.id, idioma), ingles: nomeEstadoAmerica(e.id, 'en') }))
      const s = sobra(itens, aliasesSemTipo(itens))
      if (s) presos.push(`${idioma} ${estados[0].id} ${s}`)
    }
  }
  for (const { id, cidades } of quizzes)
    for (const idioma of new Set(cidades.flatMap((c) => ['-', ...Object.keys(nomes[`${c.u ?? id}:${c.nome}`] ?? {})]))) {
      const itens = cidades.map((c) => ({ id: c.nome, nome: nomes[`${c.u ?? id}:${c.nome}`]?.[idioma] ?? c.nome, outros: [c.nome, ...(c.a ? [c.a] : [])] }))
      try {
        const s = sobra(itens, aliasesCidades(itens))
        if (s) presos.push(`${idioma} ${id} ${s}`)
      } catch (erro) {
        presos.push(`${idioma} ${id} ${(erro as Error).message}`)
      }
    }
  expect(presos).toEqual([])
}, 120_000)
