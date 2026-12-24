// @vitest-environment jsdom
import { expect, it } from 'vitest'
import { arrumarRotulos, lugarDoRotulo } from './rotulos'

const mapa = { x: 0, y: 0, w: 300, h: 300 }

it('nome vai para a esquerda na borda direita e desvia de outro nome', () => {
  expect(lugarDoRotulo({ x: 290, y: 150 }, 60, 14, mapa, [])?.ancora).toBe('end')
  const primeiro = lugarDoRotulo({ x: 100, y: 150 }, 60, 14, mapa, [])!
  const segundo = lugarDoRotulo({ x: 102, y: 150 }, 60, 14, mapa, [primeiro.caixa])!
  expect(segundo.ancora).toBe('end')
  expect(lugarDoRotulo({ x: 100, y: 150 }, 60, 14, mapa, [mapa])).toBeNull()
})

it('nome revelado mais largo que o mapa diminui até caber; o que já cabe fica como está', () => {
  document.body.innerHTML = '<svg><g><text class="rotulo-revelado"></text></g></svg>'
  const svg = document.querySelector('svg')!
  const nome = svg.querySelector('text')!
  let largura = 400
  svg.getBoundingClientRect = () => new DOMRect(0, 0, 300, 300)
  nome.getBoundingClientRect = () => {
    const w = nome.style.fontSize ? (largura * parseFloat(nome.style.fontSize.replace('calc(', ''))) / 14 : largura
    return new DOMRect(150 - w / 2, 100, w, 16)
  }
  arrumarRotulos(svg)
  expect(nome.getBoundingClientRect().width).toBeCloseTo(292)
  largura = 200
  arrumarRotulos(svg)
  expect(nome.style.fontSize).toBe('')
})
