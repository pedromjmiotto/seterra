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

// Parte do mapa que se vê: no jogo, a barra de cima e a pergunta ficam por cima dele.
export function areaLivre(svg: SVGSVGElement): Caixa {
  const r = svg.getBoundingClientRect()
  const jogo = svg.closest('.jogo-tela')
  const topo = Math.max(r.top, jogo?.querySelector('.clicar-barra, .digitar-barra')?.getBoundingClientRect().bottom ?? r.top)
  const base = Math.min(r.bottom, jogo?.querySelector('.clicar-alvo')?.getBoundingClientRect().top ?? r.bottom)
  // Computador ou celular deitado, com a barra fora do mapa: vale o mapa inteiro.
  return base > topo ? { x: r.left, y: topo, w: r.width, h: base - topo } : { x: r.left, y: r.top, w: r.width, h: r.height }
}

// Aplica no SVG já desenhado. --px (unidades do desenho por px da tela) é definido pelo GeoMap.
export function arrumarRotulos(svg: SVGSVGElement) {
  const g = svg.querySelector<SVGElement>('.com-medidas')
  const px = Number(g?.style.getPropertyValue('--px')) || 1
  const r = svg.getBoundingClientRect()
  const mapa = areaLivre(svg)
  const naTela = (x: number, y: number) => x >= r.left && x <= r.right && y >= r.top && y <= r.bottom
  const ocupadas: Caixa[] = []
  const geomap = svg.closest('.geomap')
  const regua = geomap?.querySelector('.escala-mapa')?.getBoundingClientRect()
  const zoom = geomap?.querySelector('.geomap-zoom')?.getBoundingClientRect()

  // O alvo revelado e o erro (nomes centralizados) têm prioridade e só são empurrados para dentro do mapa.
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
    if (naTela(c.left + c.width / 2, c.top + c.height / 2)) {
      dx = Math.max(0, mapa.x + 4 - c.left) - Math.max(0, c.right + 4 - mapa.x - mapa.w)
      dy = Math.max(0, mapa.y - c.top) - Math.max(0, c.bottom - mapa.y - mapa.h)
      const bate = (o?: DOMRect) => !!o && cruza({ x: o.x, y: o.y, w: o.width, h: o.height }, { x: c.left + dx, y: c.top + dy, w: c.width, h: c.height })
      // A régua e os botões de zoom ficam por cima do mapa e cobriam o nome: ele passa para o lado de dentro da régua e à esquerda dos botões.
      if (bate(zoom) && zoom!.left - 4 - c.width >= mapa.x) dx = zoom!.left - 4 - c.right
      if (bate(regua)) dy = regua!.top < mapa.y + mapa.h / 2 ? regua!.bottom + 2 - c.top : regua!.top - 2 - c.bottom
      // O nome do erro sai de cima do nome certo: logo abaixo dele.
      const certo = ocupadas.find((o) => cruza(o, { x: c.left + dx, y: c.top + dy, w: c.width, h: c.height }))
      if (certo) dy = certo.y + certo.h - c.top
      const subida = nome.classList.contains('com-seta') ? -54 : nome.classList.contains('rotulo-errado') ? -10 : -14
      if (dx || dy) nome.style.translate = `${dx * px}px ${(dy + subida) * px}px`
    }
    ocupadas.push({ x: c.left + dx, y: c.top + dy, w: c.width, h: c.height })
  }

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
