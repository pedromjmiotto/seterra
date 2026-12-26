// @vitest-environment jsdom
import { expect, it } from 'vitest'
import { areaLivre, arrumarRotulos, copiaMaisPerto, desviar, lugarDoRotulo, quantoAndar, quantoCaber } from './rotulos'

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

it('o nome do país errado não cobre o lugar certo, logo abaixo do nome revelado', () => {
  document.body.innerHTML = '<svg><g><text class="rotulo-revelado"></text><text class="rotulo-errado"></text></g></svg>'
  const svg = document.querySelector('svg')!
  svg.getBoundingClientRect = () => new DOMRect(0, 0, 300, 300)
  const [certo, errado] = [...svg.querySelectorAll('text')]
  certo.getBoundingClientRect = () => new DOMRect(130, 100, 40, 16)
  errado.getBoundingClientRect = () => new DOMRect(50, 120, 200, 16)
  arrumarRotulos(svg)
  // A base do nome certo está em 116, e o lugar vai até 146: o errado, com a folga de 4, desce para 150 (30 a mais que os 120, menos os 10 do estilo).
  expect(errado.style.translate).toBe('0px 20px')
})

it('nome de ilha na borda entra inteiro no mapa; com o meio fora da tela, some', () => {
  document.body.innerHTML = '<svg><g><text class="rotulo-ilha"></text></g></svg>'
  const svg = document.querySelector('svg')!
  const nome = svg.querySelector('text')!
  let x = -20
  svg.getBoundingClientRect = () => new DOMRect(0, 0, 300, 300)
  nome.getBoundingClientRect = () => new DOMRect(x, 100, 60, 12)
  arrumarRotulos(svg)
  expect(nome.style.translate).toBe('20px')
  expect(nome.style.visibility).toBe('')
  x = -40
  arrumarRotulos(svg)
  expect(nome.style.visibility).toBe('hidden')
})

it('nomes de ilhas vizinhas não ficam um por cima do outro', () => {
  document.body.innerHTML = '<svg><g><text class="rotulo-ilha"></text><text class="rotulo-ilha"></text></g></svg>'
  const svg = document.querySelector('svg')!
  svg.getBoundingClientRect = () => new DOMRect(0, 0, 300, 300)
  const nomes = [...svg.querySelectorAll('text')]
  nomes.forEach((n, i) => (n.getBoundingClientRect = () => new DOMRect(100 + 20 * i, 100, 40, 12)))
  arrumarRotulos(svg)
  expect(nomes.map((n) => n.style.visibility)).toEqual(['', 'hidden'])
})

it('o nome vai para a cópia do mundo no meio da tela, e o mapa anda só o que falta', () => {
  expect(copiaMaisPerto(100, 1150, 1000)).toBe(1000)
  expect(copiaMaisPerto(100, 150, 1000)).toBe(0)
  expect(copiaMaisPerto(100, 5000, 0)).toBe(0)
  expect(quantoAndar(10, 100, 0.2, 0.8)).toBe(10)
  expect(quantoAndar(50, 100, 0.2, 0.8)).toBe(0)
  expect(quantoAndar(90, 100, 0.2, 0.8)).toBe(-10)
  expect(quantoAndar(-300, 100, 0.2, 0.8)).toBe(350)
})

it('o nome revelado não fica atrás da barra de cima do jogo', () => {
  document.body.innerHTML = '<div class="jogo-tela"><div class="clicar-barra"></div><svg><g><text class="rotulo-revelado"></text></g></svg><div class="clicar-alvo"></div></div>'
  const svg = document.querySelector('svg')!
  const caixa = (seletor: string, r: DOMRect) => { document.querySelector(seletor)!.getBoundingClientRect = () => r }
  caixa('svg', new DOMRect(0, 0, 300, 700))
  caixa('.clicar-barra', new DOMRect(0, 0, 300, 40))
  caixa('.clicar-alvo', new DOMRect(50, 640, 200, 50))
  caixa('text', new DOMRect(100, 10, 80, 16))
  expect(areaLivre(svg)).toEqual({ x: 0, y: 40, w: 300, h: 600 })
  arrumarRotulos(svg)
  // 30 px para baixo, menos os 14 que o nome já sobe no CSS.
  expect(svg.querySelector('text')!.style.translate).toBe('0px 16px')
})

it('o nome revelado sai de baixo da régua e dos botões de zoom, e não encosta na borda', () => {
  document.body.innerHTML = '<div class="geomap"><svg><g><text class="rotulo-revelado"></text></g></svg><div class="escala-mapa"></div><div class="geomap-zoom"></div><div class="mini-mapa"></div></div>'
  const svg = document.querySelector('svg')!
  const caixa = (seletor: string, r: DOMRect) => { document.querySelector(seletor)!.getBoundingClientRect = () => r }
  const nome = svg.querySelector('text')!
  caixa('svg', new DOMRect(0, 0, 300, 700))
  caixa('.escala-mapa', new DOMRect(8, 10, 60, 14))
  caixa('.geomap-zoom', new DOMRect(250, 500, 40, 120))
  // -20 encosta na borda (24 para entrar) e cai na régua: desce 16, menos os 14 px que já sobe no CSS.
  caixa('text', new DOMRect(-20, 12, 100, 16))
  arrumarRotulos(svg)
  expect(nome.style.translate).toBe('24px 2px')
  caixa('text', new DOMRect(190, 550, 80, 16))
  arrumarRotulos(svg)
  expect(nome.style.translate).toBe('-24px -14px')
  // Sob o mini-mapa, desce: o passo para a esquerda é maior.
  caixa('.mini-mapa', new DOMRect(190, 20, 100, 50))
  caixa('text', new DOMRect(200, 50, 90, 16))
  arrumarRotulos(svg)
  expect(nome.style.translate).toBe('0px 10px')
})

it('país com o meio fora da tela: o nome do erro vai para a parte que se vê', () => {
  document.body.innerHTML = '<svg><g><path class="regiao" data-id="US"></path><text class="rotulo-errado" data-id="US"></text></g></svg>'
  const svg = document.querySelector('svg')!
  const nome = svg.querySelector('text')!
  svg.getBoundingClientRect = () => new DOMRect(0, 0, 320, 480)
  nome.getBoundingClientRect = () => new DOMRect(360, 100, 80, 20)
  // Só a faixa da direita (x > 280) é do país.
  document.elementsFromPoint = (x: number) => (x > 280 ? [svg.querySelector('path')!] : [])
  arrumarRotulos(svg)
  // Encosta na direita, com 4 px de folga: 440 vira 316.
  expect(nome.style.translate).toBe('-124px -20px')
  document.elementsFromPoint = () => []
  arrumarRotulos(svg)
  expect(nome.style.translate).toBe('')
  // Com o WebGL no celular, o navegador não acha a forma: vale a malha.
  arrumarRotulos(svg, (x) => (x > 280 ? 'US' : undefined))
  expect(nome.style.translate).toBe('-124px -20px')
})

it('nome de cidade não entra embaixo da régua', () => {
  document.body.innerHTML = '<div class="geomap"><svg><g><circle class="ponto" data-id="a"></circle><text class="rotulo-cidade" data-id="a"></text></g></svg><div class="escala-mapa"></div></div>'
  const svg = document.querySelector('svg')!
  const caixa = (seletor: string, r: DOMRect) => { document.querySelector(seletor)!.getBoundingClientRect = () => r }
  caixa('svg', new DOMRect(0, 0, 300, 700))
  caixa('.ponto', new DOMRect(80, 40, 10, 10))
  caixa('text', new DOMRect(85, 30, 60, 14))
  caixa('.escala-mapa', new DOMRect(8, 14, 120, 14))
  arrumarRotulos(svg)
  // Em cima, a régua: vai para baixo do ponto.
  expect(parseFloat(svg.querySelector('text')!.style.translate.split(' ')[1])).toBeGreaterThan(0)
})

it('entre o botão de voltar e a régua, o nome passa dos dois', () => {
  const [voltar, regua] = [{ x: 10, y: 10, w: 44, h: 44 }, { x: 8, y: 72, w: 100, h: 14 }]
  // Colado na régua: para cima bateria no botão, então desce.
  expect(desviar({ x: 5, y: 60, w: 70, h: 17 }, [voltar, regua], { x: 0, y: 40, w: 360, h: 600 })).toEqual([0, 30])
  expect(desviar({ x: 5, y: 300, w: 70, h: 17 }, [voltar, regua], { x: 0, y: 40, w: 360, h: 600 })).toEqual([0, 0])
})

it('o lugar revelado anda até caber inteiro, e só o necessário', () => {
  expect(quantoCaber(-50, 40, 0, 360)).toBe(50)
  expect(quantoCaber(300, 400, 0, 360)).toBe(-40)
  expect(quantoCaber(10, 100, 0, 360)).toBe(0)
  // Maior que a tela: não anda por causa dele.
  expect(quantoCaber(-50, 400, 0, 360)).toBe(0)
})
