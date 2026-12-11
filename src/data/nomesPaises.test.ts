import { describe, expect, it } from 'vitest'
import { PAISES } from './paises'
import { nomeDoPais, nomesCapitais } from './nomesPaises'
import { carregarEstados, carregarEstadosLonLat, nomeEstado } from './geo'
import estadosEn from './estadosEua.json'

describe('nomes em cada idioma', () => {
  it('todo país com capital tem o mesmo número de capitais em en e es', () => {
    for (const p of PAISES) {
      expect(nomesCapitais(p, 'en'), p.alpha2).toHaveLength(p.capitais.length)
      expect(nomesCapitais(p, 'es'), p.alpha2).toHaveLength(p.capitais.length)
      for (const c of nomesCapitais(p, 'es')) expect(c.trim(), p.alpha2).not.toBe('')
    }
  })

  it('português mantém o nome do dado', () => {
    const br = PAISES.find((p) => p.alpha2 === 'BR')!
    expect(nomeDoPais(br.alpha2, br.nome, 'pt')).toBe(br.nome)
    expect(nomesCapitais(br, 'pt')).toEqual(br.capitais)
  })

  it('todo país tem nome em en e es diferente do vazio', () => {
    for (const p of PAISES) {
      expect(nomeDoPais(p.alpha2, p.nome, 'en').trim(), p.alpha2).not.toBe('')
      expect(nomeDoPais(p.alpha2, p.nome, 'es').trim(), p.alpha2).not.toBe('')
    }
  })

  it('os 50 estados têm nome nos três idiomas', () => {
    for (const id of Object.keys(estadosEn)) {
      for (const idioma of ['pt', 'en', 'es'] as const) expect(nomeEstado(id, idioma), `${id} ${idioma}`).not.toBe('')
    }
  })
})

describe('mapa dos estados', () => {
  it('traz só os 50 estados, sem DC nem territórios', async () => {
    expect(await carregarEstados('en')).toHaveLength(50)
    expect(await carregarEstadosLonLat('pt')).toHaveLength(50)
  })
})
