// Posição dos nomes das cidades no mapa, em px da tela: ao lado do ponto, sem sair do mapa nem cobrir outro nome.
export interface Caixa {
  x: number
  y: number
  w: number
  h: number
}

const FOLGA = 7

const cruza = (a: Caixa, b: Caixa) => a.x < b.x + b.w && b.x < a.x + a.w && a.y < b.y + b.h && b.y < a.y + a.h

// Tenta direita-acima, esquerda-acima, direita-abaixo e esquerda-abaixo. Sem lugar livre: null.
export function lugarDoRotulo(ponto: { x: number; y: number }, w: number, h: number, mapa: Caixa, ocupadas: Caixa[]) {
  for (const [dir, baixo] of [[1, 0], [-1, 0], [1, 1], [-1, 1]]) {
    const caixa = { x: dir > 0 ? ponto.x + FOLGA : ponto.x - FOLGA - w, y: baixo ? ponto.y + FOLGA : ponto.y - FOLGA - h, w, h }
    const dentro = caixa.x >= mapa.x && caixa.x + w <= mapa.x + mapa.w && caixa.y >= mapa.y && caixa.y + h <= mapa.y + mapa.h
    if (dentro && !ocupadas.some((o) => cruza(o, caixa))) {
      return { caixa, dx: dir * FOLGA, dy: baixo ? FOLGA + h * 0.8 : -FOLGA, ancora: dir > 0 ? 'start' : 'end' }
    }
  }
  return null
}

// Mundo repetido: o nome é desenhado uma vez só, na cópia mais perto do meio da tela (na primeira, ficava fora dela).
export function copiaMaisPerto(x: number, meio: number, periodo: number) {
  return periodo > 0 ? Math.round((meio - x) / periodo) * periodo : 0
}

// Leva o ponto (px da tela) para dentro de [min, max] do tamanho, andando só o que falta; fora da tela, leva para o meio.
export function quantoAndar(p: number, tamanho: number, min: number, max: number) {
  if (p < 0 || p > tamanho) return tamanho / 2 - p
  return Math.max(0, min * tamanho - p) - Math.max(0, p - max * tamanho)
}

// Quanto andar para o trecho [a, b] caber em [min, max]; maior que o espaço, fica como está.
export function quantoCaber(a: number, b: number, min: number, max: number) {
  return b - a > max - min ? 0 : Math.max(0, min - a) - Math.max(0, b - max)
}

// Parte do mapa que se vê: no jogo, a barra de cima e a pergunta ficam por cima dele.
export function areaLivre(svg: SVGSVGElement): Caixa {
  const r = svg.getBoundingClientRect()
  const jogo = svg.closest('.jogo-tela')
  const topo = Math.max(r.top, jogo?.querySelector('.clicar-barra, .digitar-barra')?.getBoundingClientRect().bottom ?? r.top)
  const base = Math.min(r.bottom, jogo?.querySelector('.clicar-alvo')?.getBoundingClientRect().top ?? r.bottom)
  // Computador ou celular deitado, com a barra fora do mapa: vale o mapa inteiro.
  return base > topo ? { x: r.left, y: topo, w: r.width, h: base - topo } : { x: r.left, y: r.top, w: r.width, h: r.height }
}

// Menor passo que tira o nome de baixo de tudo o que o cobre, sem sair do mapa. Olha todos juntos: um por vez, a régua e o botão de voltar jogavam o nome um para o outro.
export function desviar(nome: Caixa, tampas: Caixa[], mapa: Caixa): [number, number] {
  const livre = ([x, y]: [number, number]) => !tampas.some((o) => cruza({ ...nome, x: nome.x + x, y: nome.y + y }, o))
  const cabe = ([x, y]: [number, number]) => nome.x + x >= mapa.x && nome.x + x + nome.w <= mapa.x + mapa.w && nome.y + y >= mapa.y && nome.y + y + nome.h <= mapa.y + mapa.h
  if (livre([0, 0])) return [0, 0]
  const lados = [0, ...tampas.flatMap((o) => [o.x - 4 - nome.w - nome.x, o.x + o.w + 4 - nome.x])]
  const alturas = [0, ...tampas.flatMap((o) => [o.y - 4 - nome.h - nome.y, o.y + o.h + 4 - nome.y])]
  const passos = lados.flatMap((x) => alturas.map((y): [number, number] => [x, y]))
  return passos.filter((p) => cabe(p) && livre(p)).sort((a, b) => Math.hypot(...a) - Math.hypot(...b))[0] ?? [0, 0]
}

type RegiaoEm = (x: number, y: number) => string | undefined
// Ponto do lugar que está na tela, o mais perto do meio dele. Procura numa grade de 8 x 12.
function parteVisivel(id: string | undefined, meio: { x: number; y: number }, mapa: Caixa, regiaoEm?: RegiaoEm) {
  if (!id) return undefined
  const pontos = Array.from({ length: 96 }, (_, i) => ({ x: mapa.x + (((i % 8) + 0.5) * mapa.w) / 8, y: mapa.y + ((Math.floor(i / 8) + 0.5) * mapa.h) / 12 }))
  return pontos
    .sort((a, b) => Math.hypot(a.x - meio.x, a.y - meio.y) - Math.hypot(b.x - meio.x, b.y - meio.y))
    .find((p) => regiaoEm ? regiaoEm(p.x, p.y) === id : document.elementsFromPoint(p.x, p.y).some((e) => e.classList.contains('regiao') && (e as SVGElement).dataset.id === id))
}

// Aplica no SVG já desenhado. --px (unidades do desenho por px da tela) é definido pelo GeoMap.
// regiaoEm: o país num ponto da tela, pela malha do WebGL (no celular, as formas do svg não respondem ao toque).
export function arrumarRotulos(svg: SVGSVGElement, regiaoEm?: RegiaoEm) {
  // O grupo dos nomes: o das formas se acerta só depois do gesto.
  const g = svg.querySelector<SVGElement>('.com-medidas.soltas')
  const px = Number(g?.style.getPropertyValue('--px')) || 1
  // No celular, o mapa aparece até o fim da tela, abaixo da caixa do svg.
  const r = (svg.closest('.jogo-tela .geomap') ?? svg).getBoundingClientRect()
  const mapa = areaLivre(svg)
  const naTela = (x: number, y: number) => x >= r.left && x <= r.right && y >= r.top && y <= r.bottom
  const ocupadas: Caixa[] = []
  const tela = svg.closest('.jogo-tela') ?? svg.closest('.geomap')
  // Ficam por cima do mapa e cobriam o nome.
  const tampas = ['.geomap-zoom', '.mini-mapa', '.escala-mapa', '.jogo-voltar'].flatMap((q) => {
    const o = tela?.querySelector(q)?.getBoundingClientRect()
    return o?.width ? [{ x: o.x, y: o.y, w: o.width, h: o.height }] : []
  })

  // O alvo revelado e o erro (nomes centralizados) têm prioridade e só são empurrados para dentro do mapa.
  const respostas: Caixa[] = []
  for (const nome of [...svg.querySelectorAll<SVGTextElement>('.rotulo-revelado'), ...svg.querySelectorAll<SVGTextElement>('.rotulo-errado')]) {
    nome.style.translate = ''
    nome.style.fontSize = ''
    let c = nome.getBoundingClientRect()
    // Nome mais largo que o mapa ("Reino Unido · United Kingdom of Great Britain and Northern Ireland"): letra menor, senão saía cortado.
    if (c.width > mapa.w - 8) {
      nome.style.fontSize = `calc(${(14 * (mapa.w - 8)) / c.width}px * var(--px, 1))`
      c = nome.getBoundingClientRect()
    }
    let dx = 0
    let dy = 0
    const meio = { x: c.left + c.width / 2, y: c.top + c.height / 2 }
    // Tocou na ponta de um país com o meio fora da tela: o nome vai para a parte que se vê.
    const visto = naTela(meio.x, meio.y) ? meio : parteVisivel(nome.dataset.id, meio, mapa, regiaoEm)
    if (visto) {
      c = new DOMRect(c.left + visto.x - meio.x, c.top + visto.y - meio.y, c.width, c.height)
      dx = Math.max(0, mapa.x + 4 - c.left) - Math.max(0, c.right + 4 - mapa.x - mapa.w)
      dy = Math.max(0, mapa.y - c.top) - Math.max(0, c.bottom - mapa.y - mapa.h)
      const subida = nome.classList.contains('com-seta') ? -54 : nome.classList.contains('rotulo-errado') ? -10 : -14
      // O lugar certo fica logo abaixo do nome: "República Democrática do Congo", errado, cobria Uganda inteira.
      if (nome.classList.contains('rotulo-revelado')) respostas.push({ x: c.left + c.width / 2 - 20, y: c.bottom, w: 40, h: 16 - subida })
      // O nome do erro sai de cima do nome certo e do lugar certo.
      const cobre = nome.classList.contains('rotulo-errado') ? respostas : []
      const [fx, fy] = desviar({ x: c.left + dx, y: c.top + dy, w: c.width, h: c.height }, [...tampas, ...ocupadas, ...cobre], mapa)
      dx += fx
      dy += fy
      const [ax, ay] = [dx + visto.x - meio.x, dy + visto.y - meio.y]
      if (ax || ay) nome.style.translate = `${ax * px}px ${(ay + subida) * px}px`
    }
    ocupadas.push({ x: c.left + dx, y: c.top + dy, w: c.width, h: c.height })
  }

  // Cidades e ilhas também não entram embaixo da régua, dos botões e do mini-mapa.
  ocupadas.push(...tampas)

  // Nome de ilha: com o meio na tela, entra inteiro; com o meio fora dela, some em vez de aparecer cortado.
  for (const nome of svg.querySelectorAll<SVGTextElement>('.rotulo-ilha')) {
    nome.style.translate = ''
    const c = nome.getBoundingClientRect()
    const dentro = naTela(c.left + c.width / 2, c.top + c.height / 2)
    nome.style.visibility = dentro ? '' : 'hidden'
    if (!dentro) continue
    const dx = Math.max(0, mapa.x - c.left) - Math.max(0, c.right - mapa.x - mapa.w)
    const dy = Math.max(0, mapa.y - c.top) - Math.max(0, c.bottom - mapa.y - mapa.h)
    const caixa = { x: c.left + dx, y: c.top + dy, w: c.width, h: c.height }
    // "Buru" e "Ceram" saíam um por cima do outro, e "Yos Sudarso" colado em "Nova Guiné": fica o primeiro, e o outro volta ao aproximar.
    if (ocupadas.some((o) => cruza(o, { x: caixa.x - 4, y: caixa.y - 4, w: caixa.w + 8, h: caixa.h + 8 }))) nome.style.visibility = 'hidden'
    else ocupadas.push(caixa)
    if (dx || dy) nome.style.translate = `${dx * px}px ${dy * px}px`
  }

  const pontos = new Map([...svg.querySelectorAll<SVGCircleElement>('circle.ponto')].map((c) => [c.dataset.id, c]))
  // O nome que a pessoa tocou é posicionado primeiro e nunca some.
  const textos = [...svg.querySelectorAll<SVGTextElement>('.rotulo-cidade')].sort((a, b) => Number('tocado' in b.dataset) - Number('tocado' in a.dataset))
  for (const texto of textos) {
    texto.style.visibility = ''
    const c = pontos.get(texto.dataset.id)?.getBoundingClientRect()
    if (!c) continue
    const centro = { x: c.left + c.width / 2, y: c.top + c.height / 2 }
    if (!naTela(centro.x, centro.y)) continue
    const t = texto.getBoundingClientRect()
    const lugar = lugarDoRotulo(centro, t.width, t.height, mapa, ocupadas)
    if (!lugar) {
      if (!('tocado' in texto.dataset)) texto.style.visibility = 'hidden'
      continue
    }
    ocupadas.push(lugar.caixa)
    texto.style.textAnchor = lugar.ancora
    texto.style.translate = `${lugar.dx * px}px ${lugar.dy * px}px`
  }
}

// Ids dos pontos que o ponto tocado cobre (centro dentro dele): sem isso, a cidade de baixo não dá para tocar.
export function pontosSob(tocado: SVGElement): string[] {
  const t = tocado.getBoundingClientRect()
  // Entre as bolinhas sob o dedo, vale só a mais perto do centro do toque.
  const cx = t.left + t.width / 2
  const cy = t.top + t.height / 2
  const sob = [...(tocado.ownerSVGElement?.querySelectorAll<SVGCircleElement>('circle.ponto') ?? [])]
    .map((c) => {
      const r = c.getBoundingClientRect()
      return { id: c.dataset.id!, d: Math.hypot(r.left + r.width / 2 - cx, r.top + r.height / 2 - cy), toque: Math.hypot(r.left - t.left, r.top - t.top) < t.width * 0.6 }
    })
    .filter((x) => x.toque)
    .sort((a, b) => a.d - b.d)
  return sob.slice(0, 1).map((x) => x.id)
}
