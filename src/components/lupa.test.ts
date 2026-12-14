import { expect, it } from 'vitest'
import { ampliar, separarMiudos } from './mapaGeometria'

it('amplia em volta do centro', () => {
  expect(ampliar('M9,9L11,11Z', [10, 10], 3)).toBe('M7.000,7.000L13.000,13.000Z')
})

it('separa os anéis miúdos', () => {
  expect(separarMiudos('M0,0L50,0L50,50ZM60,60L61,60L61,61Z', 8)).toEqual(['M0,0L50,0L50,50Z', 'M60,60L61,60L61,61Z'])
})
