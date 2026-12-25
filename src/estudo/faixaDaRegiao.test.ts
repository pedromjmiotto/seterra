import { expect, it } from 'vitest'
import { carregarPaises } from '../data/geo'
import { CONTINENTES_ESTUDO } from '../data/study'
import { enquadrarMapa, faixaDaRegiao, larguraDoQuiz } from '../components/mapaGeometria'
import { montarRodada } from '../game/perguntas'
import { paisesDaSub } from './Estudo'

it('o mapa do estudo abre na região, sem ir até territórios distantes', async () => {
  const paises = await carregarPaises('pt')
  const faixa = (nome: string) => {
    const sub = CONTINENTES_ESTUDO.flatMap((c) => c.subregioes).find((s) => s.subregiao === nome)!
    const ids = new Set(sub.paises.map((p) => p.alpha2))
    return faixaDaRegiao(paises.filter((f) => ids.has(f.id)))!
  }
  // A França vai até a Guiana, no equador; a faixa fica só com a parte europeia.
  expect(faixa('Europa Ocidental')[0]).toBeGreaterThan(35)
  expect(faixa('Ásia Central')[0]).toBeGreaterThan(25)
  expect(faixa('Ásia Central')[1]).toBeLessThan(65)
  expect(faixaDaRegiao([])).toBeUndefined()
})

it('Austrália e Nova Zelândia: o mapa abre com as duas', async () => {
  const itens = (await carregarPaises('pt')).filter((f) => ['AU', 'NZ'].includes(f.id))
  const { projecao } = enquadrarMapa(itens, 'continente')
  const [oeste, leste] = larguraDoQuiz(itens, projecao)
  expect(oeste).toBeLessThan(projecao([115, -25])![0])
  expect(leste).toBeGreaterThan(projecao([178, -38])![0])
})

it('o desafio rápido tem três perguntas da própria região em todas elas', () => {
  for (const sub of CONTINENTES_ESTUDO.flatMap((c) => c.subregioes)) {
    const rodada = montarRodada(paisesDaSub(sub), 'misto', 3)
    expect(rodada, sub.subregiao).toHaveLength(Math.min(3, sub.paises.length))
    expect(rodada.every((p) => sub.paises.some((x) => x.alpha2 === p.alvo.alpha2)), sub.subregiao).toBe(true)
  }
})
