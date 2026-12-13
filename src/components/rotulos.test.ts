import { expect, it } from 'vitest'
import { lugarDoRotulo } from './rotulos'

const mapa = { x: 0, y: 0, w: 300, h: 300 }

it('nome vai para a esquerda na borda direita e desvia de outro nome', () => {
  expect(lugarDoRotulo({ x: 290, y: 150 }, 60, 14, mapa, [])?.ancora).toBe('end')
  const primeiro = lugarDoRotulo({ x: 100, y: 150 }, 60, 14, mapa, [])!
  const segundo = lugarDoRotulo({ x: 102, y: 150 }, 60, 14, mapa, [primeiro.caixa])!
  expect(segundo.ancora).toBe('end')
  expect(lugarDoRotulo({ x: 100, y: 150 }, 60, 14, mapa, [mapa])).toBeNull()
})
