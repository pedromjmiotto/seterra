import { expect, it } from 'vitest'
import { carregarPaises } from '../data/geo'
import { CONTINENTES_ESTUDO } from '../data/study'
import { faixaDaRegiao } from './Estudo'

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
