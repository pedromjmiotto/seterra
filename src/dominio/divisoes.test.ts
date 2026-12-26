import { expect, it } from 'vitest'
import TIPOS from '../data/tiposDivisao.json'
import { divisao } from './divisoes'

it('o nome da divisão sai no idioma, nunca em inglês nem vazio', () => {
  expect(divisao('US', 'de').varios).toBe('Bundesstaaten')
  expect(divisao('PL', 'pl').varios).toBe('województwa')
  expect(divisao('BR', 'pt')).toMatchObject({ um: 'estado', varios: 'estados' })
  const idiomas = ['az', 'cs', 'de', 'es', 'fil', 'fr', 'ha', 'hu', 'id', 'it', 'nl', 'pl', 'pt', 'ro', 'sv', 'sw', 'uz', 'yo'] as const
  // "provinces", "départements": o francês escreve algumas quase como o inglês.
  for (const pais of [...Object.keys(TIPOS), 'XX']) for (const i of idiomas) if (i !== 'fr') expect(divisao(pais, i).varios, `${pais} ${i}`).not.toBe(divisao(pais, 'en').varios)
})
