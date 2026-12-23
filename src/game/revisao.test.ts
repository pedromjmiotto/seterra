import { describe, expect, it } from 'vitest'
import { estadosDaCidade, fipsECidade, separarVencidos } from './revisao'

describe('revisão', () => {
  it('separa países e capitais das cidades', () => {
    expect(separarVencidos(['pais:BR', 'capital:BR', 'cidade:06:Los Angeles'])).toEqual({
      paisesECapitais: ['pais:BR', 'capital:BR'],
      cidades: ['cidade:06:Los Angeles'],
    })
  })

  it('deixa de fora cidade guardada sem o estado de verdade', () => {
    expect(separarVencidos(['cidade:PT-pequenas:Horta', 'cidade:PRT-1:Horta']).cidades).toEqual(['cidade:PRT-1:Horta'])
  })

  it('lê o FIPS e o nome da cidade, mesmo com dois-pontos no nome', () => {
    expect(fipsECidade('cidade:48:Dallas: Norte')).toEqual({ fips: '48', nome: 'Dallas: Norte' })
  })
  it('cidade de nome repetido vale para todos os estados do país que a têm', () => {
    expect(estadosDaCidade('US', '29', 'Springfield')).toEqual(expect.arrayContaining(['17', '25', '29', '39']))
    expect(estadosDaCidade('US', '29', 'Springfield')[0]).toBe('29')
    expect(estadosDaCidade('US', '06', 'Los Angeles')).toEqual(['06'])
    expect(estadosDaCidade(undefined, 'XX', 'Springfield')).toEqual(['XX'])
  })
})
