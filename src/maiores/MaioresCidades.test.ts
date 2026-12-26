import { expect, it } from 'vitest'
import CIDADES from '../data/maioresCidades.json'
import { normalizar } from '../game/normalizar'
import { aliasesDe, QUANTAS } from './MaioresCidades'

it('são 100 cidades, da maior para a menor, com posição e nome', () => {
  expect(CIDADES).toHaveLength(QUANTAS.at(-1)!)
  expect(new Set(CIDADES.map((c) => c.id)).size).toBe(100)
  CIDADES.forEach((c, i) => {
    expect(c.pop).toBeLessThanOrEqual(CIDADES[i - 1]?.pop ?? Infinity)
    expect(Math.abs(c.lat)).toBeLessThan(65)
    expect(c.nomes.en).toBeTruthy()
  })
})

it('nenhuma grafia aceita serve para duas cidades', () => {
  const dono = new Map<string, string>()
  for (const c of CIDADES) for (const n of Object.values(c.nomes)) {
    const chave = normalizar(n)
    expect(dono.get(chave) ?? c.id, n).toBe(c.id)
    dono.set(chave, c.id)
  }
  expect(aliasesDe(25)['Nova York']).toBe('5128581')
})

it('a capital de país com três capitais não troca de nome', () => {
  const cabo = CIDADES.find((c) => c.pais === 'ZA' && c.nomes.pt === 'Cidade do Cabo')!
  expect(cabo.nomes).toMatchObject({ en: 'Cape Town', de: 'Kapstadt' })
})
