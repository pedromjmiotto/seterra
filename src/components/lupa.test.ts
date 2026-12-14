import { expect, it } from 'vitest'
import { ampliar } from './mapaGeometria'

it('amplia em volta do centro', () => {
  expect(ampliar('M9,9L11,11Z', [10, 10], 3)).toBe('M7.000,7.000L13.000,13.000Z')
})
