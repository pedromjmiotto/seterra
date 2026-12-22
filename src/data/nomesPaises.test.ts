import { describe, expect, it } from 'vitest'
import { IDIOMAS } from '../i18n/idiomas'
import { PAISES } from './paises'
import { nomeDoPais, nomesCapitais } from './nomesPaises'
import { carregarEstadosLonLat, nomeEstado } from './geo'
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

  it('todo país tem nome próprio em cada idioma, sem repetir', () => {
    for (const idioma of IDIOMAS) {
      const nomes = PAISES.map((p) => nomeDoPais(p.alpha2, '', idioma))
      if (idioma === 'pt') continue
      expect(nomes.every(Boolean), idioma).toBe(true)
      expect(new Set(nomes).size, idioma).toBe(PAISES.length)
    }
  })

  it('o nome sai no idioma pedido, não em inglês', () => {
    expect(nomeDoPais('DE', 'Alemanha', 'fr')).toBe('Allemagne')
    expect(nomeDoPais('US', 'Estados Unidos', 'id')).toBe('Amerika Serikat')
    expect(nomeDoPais('PS', 'Palestina', 'it')).toBe('Palestina')
    // Muitos nomes são iguais ao inglês (em filipino, 84%); se todos forem, o idioma não foi carregado.
    for (const idioma of IDIOMAS.filter((i) => i !== 'pt' && i !== 'en')) {
      const iguais = PAISES.filter((p) => nomeDoPais(p.alpha2, '', idioma) === nomeDoPais(p.alpha2, '', 'en')).length
      expect(iguais / PAISES.length, idioma).toBeLessThan(0.9)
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
    expect(await carregarEstadosLonLat('en')).toHaveLength(50)
    expect(await carregarEstadosLonLat('pt')).toHaveLength(50)
  })
})
