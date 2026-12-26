// O mapa desenhado pela placa de vídeo (WebGL). O SVG fica por cima, transparente, só com nomes, cidades, toque e teclado.
// O SVG repintava o mapa inteiro a cada zoom e a cada dedo solto: 16 quadros por segundo no celular do usuário.
import { CAMPOS_PECA, type Malha } from './malha'
import type { Relevo, Trecho } from './relevo'
import MalhaWorker from './malha.worker?worker&inline'

export interface Peca {
  // Contorno de longe e de perto; iguais quando só há um.
  readonly d: string
  readonly dLeve: string
  // Elemento de onde vêm as cores e os traços: o visual continua todo no CSS.
  elemento: () => SVGElement | null | undefined
  // Ilha aumentada no próprio lugar (ver `tf`, no GeoMap).
  lupa?: { cx: number; cy: number; fator: number; cheio: number }
  // Região que responde ao toque.
  id?: string
  // O relevo do mapa realista aparece por dentro.
  comRelevo?: boolean
  // Traço pintado com o terreno do lugar, e não com uma cor só (ponto que marca a ilha minúscula).
  tracoDeTerra?: boolean
  // Na camada dela, cada ponto da tela é pintado uma vez só (vale o da primeira peça).
  umaVez?: boolean
  // Sem cópia ao lado.
  unica?: boolean
}

export interface Vista {
  // Zoom e posição do desenho, e a passagem do desenho para a tela (px do CSS, a partir do canto do canvas).
  k: number
  x: number
  y: number
  escala: number
  ex: number
  ey: number
  // Tamanho do canvas, em px do CSS: perguntar ao navegador a cada quadro refaz o layout.
  largura: number
  altura: number
  lupa: number
  deLonge: boolean
  // Desenho abaixo do polo Sul: só o fundo da página.
  polo?: number
}

const VERTICE_COMUM = `#version 300 es
precision highp float;
precision highp sampler2D;
uniform vec2 u_meio; uniform vec2 u_tela; uniform float u_k; uniform vec4 u_lupa; uniform float u_copia;
uniform sampler2D u_cores;
vec2 naTela(vec2 p) { return ((p - u_lupa.xy) * u_lupa.z + (u_lupa.xy - u_meio) + vec2(u_copia, 0.0)) * u_k; }
vec4 paraClip(vec2 q) { return vec4(q.x / u_tela.x * 2.0, -q.y / u_tela.y * 2.0, 0.0, 1.0); }
`
const FS_COR = `#version 300 es
precision mediump float; flat in vec4 v_cor; out vec4 cor; void main() { cor = v_cor; }`
const VS_AREA = `${VERTICE_COMUM}
layout(location=0) in vec4 a; flat out vec4 v_cor;
void main() { vec4 c = texelFetch(u_cores, ivec2(int(a.w), 0), 0); v_cor = vec4(c.rgb * c.a, c.a); gl_Position = c.a == 0.0 ? vec4(2.0) : paraClip(naTela(a.xy)); }`
const VS_RELEVO = `${VERTICE_COMUM}
layout(location=0) in vec4 a; uniform vec4 u_caixa; out vec2 v_uv;
// O terreno é o do lugar verdadeiro, também na ilha aumentada: pelo lugar na tela, ela mostrava a cor lisa do mar em volta.
void main() { v_uv = (a.xy - u_caixa.xy) / u_caixa.zw; gl_Position = paraClip(naTela(a.xy)); }`
const FS_RELEVO = `#version 300 es
precision highp float; in vec2 v_uv; uniform sampler2D u_relevo; uniform float u_forca; out vec4 cor;
// Trecho à vista, mais nítido, e onde ele fica no relevo inteiro (largura 0: nenhum). A beirada se mistura.
uniform sampler2D u_nitido; uniform vec4 u_onde;
void main() {
  vec3 c = texture(u_relevo, v_uv).rgb;
  if (u_onde.z > 0.0) {
    vec2 q = (v_uv - u_onde.xy) / u_onde.zw, m = min(q, 1.0 - q);
    c = mix(c, texture(u_nitido, q).rgb, smoothstep(0.0, 0.04, min(m.x, m.y)));
  }
  cor = vec4(c * u_forca, u_forca);
}`
const VS_TRACO = `${VERTICE_COMUM}
layout(location=0) in vec4 a; layout(location=1) in vec4 b; uniform float u_px;
// O relevo tem outro nome aqui: o mesmo, com precisão diferente da do outro programa, não compila.
uniform vec4 u_caixa; uniform sampler2D u_terreno; uniform float u_forca;
flat out vec4 v_cor; flat out vec2 v_traco; out float v_l;
void main() {
  int n = int(a.w);
  vec4 c = texelFetch(u_cores, ivec2(n, 1), 0);
  vec4 m = texelFetch(u_cores, ivec2(n, 2), 0) * 255.0;
  // Ilhota de poucos pontos na tela: traço na cor da terra. Escuros e encostados, os de um arquipélago viravam um borrão preto, mais grosso que as fronteiras.
  // O traço largo dos países de ilhas minúsculas fica como está.
  float q = m.x < 40.0 ? fract(a.w) : 0.0;
  if (q > 0.0) {
    vec4 terra = texelFetch(u_cores, ivec2(n, 0), 0);
    // No realista, a cor do terreno do lugar por baixo da do país: só a do país saía num verde escuro liso.
    if (u_forca > 0.0) terra = vec4(mix(textureLod(u_terreno, (a.xy - u_caixa.xy) / u_caixa.zw, 0.0).rgb, terra.rgb, terra.a), 1.0);
    else if (terra.a == 0.0) terra = vec4(c.rgb, c.a * 0.4);
    c = mix(terra, c, smoothstep(3.0, 5.0, q / (0.99 - q) * u_k * u_lupa.z / u_px));
  }
  float larga = m.x / 20.0 * u_px;
  // Comprimento menor que o anterior: o ponto b já é de outro anel.
  if (c.a == 0.0 || larga == 0.0 || b.z <= a.z || a.w != b.w) { gl_Position = vec4(2.0); v_l = 0.0; v_cor = vec4(0.0); v_traco = vec2(0.0); return; }
  // Nunca mais fino que um ponto da tela. Mais claro não: a costa, pintada uma vez, ficava mais fraca que a fronteira, pintada pelos dois países.
  larga = max(1.0, larga);
  vec2 A = naTela(a.xy), B = naTela(b.xy), r = B - A;
  float l = length(r); r = l > 0.0 ? r / l : vec2(1.0, 0.0);
  float fim = float(gl_VertexID & 1), lado = float(gl_VertexID >> 1) * 2.0 - 1.0;
  float ponta = m.z == 0.0 ? larga * 0.35 : 0.0;
  vec2 p = mix(A - r * ponta, B + r * ponta, fim) + vec2(-r.y, r.x) * lado * larga * 0.5;
  v_l = mix(a.z, b.z, fim) * u_k * u_lupa.z / u_px; v_traco = m.yz / 10.0; v_cor = vec4(c.rgb * c.a, c.a);
  gl_Position = paraClip(p);
}`
const FS_TRACO = `#version 300 es
precision highp float; flat in vec4 v_cor; flat in vec2 v_traco; in float v_l; out vec4 cor;
void main() { if (v_traco.y > 0.0 && mod(v_l, v_traco.x + v_traco.y) > v_traco.x) discard; cor = v_cor; }`

// O traço das ilhas minúsculas com o terreno de cada trecho: Andros e Samoa saíam numa cor só.
const VS_TRACO_TERRA = VS_TRACO.replace('out float v_l;', 'out float v_l; out vec2 v_uv;').replace(/gl_Position = paraClip\(p\);\n}$/, 'v_uv = (mix(a.xy, b.xy, fim) - u_caixa.xy) / u_caixa.zw;\n  gl_Position = paraClip(p);\n}')

const tinta = typeof document === 'undefined' ? null : document.createElement('canvas').getContext('2d', { willReadFrequently: true })
const lidas = new Map<string, [number, number, number, number]>()
// Qualquer cor do CSS em quatro números de 0 a 255.
function lerCor(texto: string): [number, number, number, number] {
  let cor = lidas.get(texto)
  if (!cor) {
    if (!tinta || !texto || texto === 'none') return [0, 0, 0, 0]
    tinta.clearRect(0, 0, 1, 1)
    tinta.fillStyle = texto
    tinta.fillRect(0, 0, 1, 1)
    const [r, g, b, a] = tinta.getImageData(0, 0, 1, 1).data
    lidas.set(texto, (cor = [r, g, b, a]))
  }
  return cor
}

interface Bloco {
  vao: WebGLVertexArrayObject
  linhas: WebGLVertexArrayObject
  buffers: WebGLBuffer[]
  pontos: WebGLBuffer
  pecas: Float64Array
}

// Linhas do relevo mandadas à placa de cada vez.
const FAIXA = 256

// A primeira ligação da placa de vídeo para a página por até 0,07 s; as seguintes, 0,005 s. Feita antes, com a tela parada, o primeiro mapa abre sem ela.
export function aquecerPlaca() {
  document.createElement('canvas').getContext('webgl2', { powerPreference: 'high-performance' })?.getExtension('WEBGL_lose_context')?.loseContext()
}

// Camadas de baixo para cima; a primeira fica embaixo até do relevo. Em cada uma, primeiro as áreas e depois os traços.
export function criarMapaGl(canvas: HTMLCanvasElement, camadas: Peca[][], copias: number[], emendas: number[], aoFicarPronto: () => void, aoPerder: () => void) {
  const contexto = canvas.getContext('webgl2', { alpha: false, antialias: true, depth: false, stencil: true, powerPreference: 'high-performance' })
  const pecas = camadas.flat()
  if (!contexto || contexto.isContextLost() || pecas.length > (contexto.getParameter(contexto.MAX_TEXTURE_SIZE) as number)) return undefined
  const gl = contexto
  const programa = (vs: string, fs: string) => {
    const p = gl.createProgram()
    for (const [tipo, fonte] of [[gl.VERTEX_SHADER, vs], [gl.FRAGMENT_SHADER, fs]] as const) {
      const s = gl.createShader(tipo)!
      gl.shaderSource(s, fonte)
      gl.compileShader(s)
      gl.attachShader(p, s)
    }
    gl.linkProgram(p)
    return p
  }
  const lugares = (p: WebGLProgram) => {
    if (!gl.getProgramParameter(p, gl.LINK_STATUS)) return undefined
    const u = (nome: string) => gl.getUniformLocation(p, nome)
    return { p, meio: u('u_meio'), tela: u('u_tela'), k: u('u_k'), lupa: u('u_lupa'), copia: u('u_copia'), cores: u('u_cores'), px: u('u_px'), caixa: u('u_caixa'), relevo: u('u_relevo'), terreno: u('u_terreno'), forca: u('u_forca'), nitido: u('u_nitido'), onde: u('u_onde') }
  }
  // Compilados enquanto o trabalhador faz os contornos: perguntar o resultado logo depois de pedir parava a página à espera da placa.
  const programas = [programa(VS_AREA, FS_COR), programa(VS_TRACO, FS_TRACO), programa(VS_RELEVO, FS_RELEVO)]
  let [area, traco, terra]: (ReturnType<typeof lugares> | undefined)[] = []
  const comRelevo = camadas.some((l) => l.some((p) => p.comRelevo))
  const comTracoDeTerra = camadas.some((l) => l.some((p) => p.tracoDeTerra))
  let tracoTerra: ReturnType<typeof lugares>
  let relevo: { textura: WebGLTexture; caixa: Relevo; elemento: () => Element | null; forca: number } | undefined
  let nitido: { textura: WebGLTexture; caixa: Trecho } | undefined

  const inicios: number[] = []
  camadas.reduce((n, c) => (inicios.push(n), n + c.length), 0)
  const cores = new Uint8Array(pecas.length * 3 * 4)
  const textura = gl.createTexture()
  gl.bindTexture(gl.TEXTURE_2D, textura)
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.NEAREST)
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.NEAREST)
  gl.enable(gl.BLEND)
  gl.stencilFunc(gl.EQUAL, 0, 1)
  gl.stencilOp(gl.KEEP, gl.KEEP, gl.INCR)
  gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA)

  let vivo = true
  let longe: Bloco | undefined
  const perto: (Bloco | undefined)[] = []
  // Contornos de perto ainda no trabalhador; começa em 1 até o último ser enviado.
  let faltam = 1
  const menosUm = () => { if (!--faltam) trabalhador.terminate() }
  let ultima: Vista | undefined
  let mar: number[] = [0, 0, 0]
  let fundo: number[] = [0, 0, 0]

  const guardar = (m: Malha): Bloco => {
    const vao = gl.createVertexArray()
    const linhas = gl.createVertexArray()
    const [pontos, indices] = [gl.createBuffer(), gl.createBuffer()]
    gl.bindVertexArray(vao)
    gl.bindBuffer(gl.ARRAY_BUFFER, pontos)
    gl.bufferData(gl.ARRAY_BUFFER, m.pontos, gl.STATIC_DRAW)
    gl.enableVertexAttribArray(0)
    gl.vertexAttribPointer(0, 4, gl.FLOAT, false, 16, 0)
    gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, indices)
    gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, m.triangulos, gl.STATIC_DRAW)
    gl.bindVertexArray(linhas)
    for (const local of [0, 1]) {
      gl.enableVertexAttribArray(local)
      gl.vertexAttribDivisor(local, 1)
    }
    gl.bindVertexArray(null)
    return { vao, linhas, buffers: [pontos, indices], pontos, pecas: m.pecas }
  }

  const trabalhador = new MalhaWorker()
  trabalhador.onmessage = (e: MessageEvent<{ n: number; malha: Malha }>) => {
    if (!vivo) return
    const { n, malha } = e.data
    if (n >= 0) {
      perto[n] = guardar(malha)
      menosUm()
      if (ultima && !ultima.deLonge) desenhar()
      return
    }
    ;[area, traco, terra] = programas.map(lugares)
    if (!area || !traco || !terra) return aoPerder()
    longe = guardar(malha)
    aoFicarPronto()
    adiantarPerto()
  }
  trabalhador.onerror = () => vivo && aoPerder()
  // Em fatias: os contornos de um país que ainda não abriu, todos de uma vez, paravam a tela por 50 ms (4x mais lento).
  const ds: string[] = []
  const juntar = () => {
    if (!vivo) return
    const fim = performance.now() + 6
    while (ds.length < pecas.length && performance.now() < fim) ds.push(pecas[ds.length].dLeve)
    if (ds.length < pecas.length) setTimeout(juntar)
    else trabalhador.postMessage({ n: -1, ds, primeira: 0, emendas })
  }
  setTimeout(juntar)

  // Contornos de perto, um a um, nas folgas.
  let folga = 0
  const pedirFolga = (f: (prazo: { timeRemaining(): number }) => void) => (window.requestIdleCallback ? window.requestIdleCallback(f) : window.setTimeout(() => f({ timeRemaining: () => 6 }), 16))
  const cancelarFolga = () => (window.cancelIdleCallback ? window.cancelIdleCallback(folga) : clearTimeout(folga))
  function adiantarPerto() {
    let n = 0
    folga = pedirFolga(function passo(prazo) {
      while (vivo && n < pecas.length && prazo.timeRemaining() > 5) {
        const p = pecas[n]
        if (p.d !== p.dLeve) {
          faltam++
          trabalhador.postMessage({ n, ds: [p.d], primeira: n, emendas })
        }
        n++
      }
      if (!vivo) return
      if (n < pecas.length) folga = pedirFolga(passo)
      else menosUm()
    })
  }

  // Cores e traços lidos do CSS: um elemento por conjunto de classes basta, menos o que está com o dedo, o mouse ou o foco.
  function pintar(soltos: ReadonlySet<Element> = new Set()) {
    if (!vivo) return
    const raiz = getComputedStyle(canvas)
    mar = lerCor(raiz.getPropertyValue('--mar').trim()).map((v) => v / 255)
    fundo = lerCor(raiz.getPropertyValue('--cor-fundo').trim()).map((v) => v / 255)
    if (relevo) relevo.forca = parseFloat(getComputedStyle(relevo.elemento() ?? canvas).opacity)
    const porClasse = new Map<string, number>()
    const N = pecas.length
    pecas.forEach((p, n) => {
      const el = p.elemento()
      if (!el) return
      const chave = `${el.getAttribute('class')}|${el.style.fill}|${el.style.stroke}`
      const igual = soltos.has(el) ? undefined : porClasse.get(chave)
      if (igual !== undefined) {
        for (let l = 0; l < 3; l++) cores.copyWithin((l * N + n) * 4, (l * N + igual) * 4, (l * N + igual) * 4 + 4)
        return
      }
      if (!soltos.has(el)) porClasse.set(chave, n)
      const e = getComputedStyle(el)
      const por = (linha: number, v: number[]) => cores.set(v.map((q) => Math.max(0, Math.min(255, Math.round(q)))), (linha * N + n) * 4)
      const comOpacidade = (cor: number[], o: string) => [cor[0], cor[1], cor[2], cor[3] * (parseFloat(o) || 0)]
      por(0, comOpacidade(lerCor(e.fill), e.fillOpacity))
      por(1, comOpacidade(lerCor(e.stroke), e.strokeOpacity))
      let [sim, nao] = e.strokeDasharray === 'none' ? [0, 0] : e.strokeDasharray.split(/[ ,]+/).map(parseFloat)
      // Ponta redonda: o pontinho cresce a largura do traço para os dois lados.
      if (sim && e.strokeLinecap === 'round') [sim, nao] = [(sim + nao) / 2, (sim + nao) / 2]
      por(2, [parseFloat(e.strokeWidth) * 20, sim * 10, (nao ?? 0) * 10, 0])
    })
    gl.bindTexture(gl.TEXTURE_2D, textura)
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA8, N, 3, 0, gl.RGBA, gl.UNSIGNED_BYTE, cores)
    desenhar()
  }

  function desenhar(v = ultima) {
    ultima = v
    if (!vivo || !v || !longe) return
    const px = Math.min(window.devicePixelRatio || 1, 3)
    const [w, h] = [Math.round(v.largura * px), Math.round(v.altura * px)]
    if (!w || !h) return
    if (canvas.width !== w || canvas.height !== h) [canvas.width, canvas.height] = [w, h]
    gl.viewport(0, 0, w, h)
    gl.clearColor(mar[0], mar[1], mar[2], 1)
    gl.clear(gl.COLOR_BUFFER_BIT | gl.STENCIL_BUFFER_BIT)
    const k = v.k * v.escala * px
    // Centro da tela em unidades do desenho: contas a partir dele não perdem precisão de perto.
    const meio = [(w / 2 - (v.ex + v.x * v.escala) * px) / k, (h / 2 - (v.ey + v.y * v.escala) * px) / k]
    if (v.polo !== undefined) {
      const y = Math.round((v.polo - meio[1]) * k + h / 2)
      if (y < h) {
        gl.enable(gl.SCISSOR_TEST)
        gl.scissor(0, 0, w, h - Math.max(0, y))
        gl.clearColor(fundo[0], fundo[1], fundo[2], 1)
        gl.clear(gl.COLOR_BUFFER_BIT)
        gl.disable(gl.SCISSOR_TEST)
      }
    }
    const [vx, vy] = [w / 2 / k, h / 2 / k]
    const [esquerda, direita, cima, baixo] = [meio[0] - vx, meio[0] + vx, meio[1] - vy, meio[1] + vy]
    // Roda milhares de vezes por quadro: nada de criar listas aqui, a limpeza da memória trava o gesto.
    const naTela = (b: Bloco, i: number, dx: number, r = 1) => {
      const q = i * CAMPOS_PECA
      const x0 = b.pecas[q + 4]
      const y0 = b.pecas[q + 5]
      const x1 = b.pecas[q + 6]
      const y1 = b.pecas[q + 7]
      const mx = ((x1 - x0) * (r - 1)) / 2 + 6 / k
      const my = ((y1 - y0) * (r - 1)) / 2 + 6 / k
      return x1 + dx + mx > esquerda && x0 + dx - mx < direita && y1 + my > cima && y0 - my < baixo
    }
    for (const p of [area, traco, terra, tracoTerra]) {
      if (!p) continue
      gl.useProgram(p!.p)
      gl.uniform2f(p!.meio, meio[0], meio[1])
      gl.uniform2f(p!.tela, w, h)
      gl.uniform1f(p!.k, k)
      gl.uniform1i(p!.cores, 0)
      gl.uniform4f(p!.lupa, 0, 0, 1, 0)
      if (p!.px) gl.uniform1f(p!.px, px)
    }
    gl.bindTexture(gl.TEXTURE_2D, textura)
    // Trechos seguidos do mesmo bloco viram uma chamada só.
    const lote = (tipo: 'relevo' | 'area' | 'traco', b: Bloco, de: number, ate: number) => {
      const p = de * CAMPOS_PECA
      const q = ate * CAMPOS_PECA
      if (tipo !== 'traco') {
        const n = b.pecas[q + 2] + b.pecas[q + 3] - b.pecas[p + 2]
        if (!n) return
        gl.bindVertexArray(b.vao)
        gl.drawElements(gl.TRIANGLES, n, gl.UNSIGNED_INT, b.pecas[p + 2] * 4)
        return
      }
      const n = b.pecas[q] + b.pecas[q + 1] - b.pecas[p] - 1
      if (n < 1) return
      gl.bindVertexArray(b.linhas)
      gl.bindBuffer(gl.ARRAY_BUFFER, b.pontos)
      gl.vertexAttribPointer(0, 4, gl.FLOAT, false, 16, b.pecas[p] * 16)
      gl.vertexAttribPointer(1, 4, gl.FLOAT, false, 16, b.pecas[p] * 16 + 16)
      gl.drawArraysInstanced(gl.TRIANGLE_STRIP, 0, 4, n)
    }
    const passar = (c: number, tipos: readonly ('relevo' | 'area' | 'traco')[]) => {
      const camada = camadas[c]
      const inicio = inicios[c]
      for (const dx of camada[0]?.unica ? [0] : copias) {
        for (const tipo of tipos) {
          // As fitas que tapam os vãos passam umas por cima das outras: pintadas duas vezes, viravam manchas escuras no realista.
          if (tipo === 'area' && camada[0]?.umaVez) gl.enable(gl.STENCIL_TEST)
          else gl.disable(gl.STENCIL_TEST)
          let p = tipo === 'relevo' ? terra! : tipo === 'area' ? area! : traco!
          gl.useProgram(p.p)
          gl.uniform1f(p.copia, dx)
          let de = -1
          const soltar = (ate: number) => {
            if (de >= 0) lote(tipo, longe!, de, ate)
            de = -1
          }
          for (let i = 0; i < camada.length; i++) {
            const n = inicio + i
            const lupa = camada[i].lupa
            const certo = tipo === 'traco' ? (camada[i].tracoDeTerra && relevo && tracoTerra ? tracoTerra : traco!) : p
            if (certo !== p) {
              soltar(n - 1)
              p = certo
              gl.useProgram(p.p)
              gl.uniform1f(p.copia, dx)
            }
            const r = lupa ? Math.max(1, Math.min(lupa.fator, lupa.cheio * v.lupa)) : 1
            if ((tipo === 'relevo' && !camada[i].comRelevo) || !naTela(longe!, n, dx, r)) {
              soltar(n - 1)
              continue
            }
            const detalhada = v.deLonge ? undefined : perto[n]
            if (!lupa && !detalhada) {
              if (de < 0) de = n
              continue
            }
            soltar(n - 1)
            if (lupa) gl.uniform4f(p.lupa, lupa.cx, lupa.cy, r, 0)
            if (detalhada) lote(tipo, detalhada, 0, 0)
            else lote(tipo, longe!, n, n)
            if (lupa) gl.uniform4f(p.lupa, 0, 0, 1, 0)
          }
          soltar(inicio + camada.length - 1)
        }
      }
    }
    if (relevo) {
      const { x, y, width, height } = relevo.caixa
      for (const p of [comRelevo && terra, traco, tracoTerra]) {
        if (!p) continue
        gl.useProgram(p.p)
        gl.uniform4f(p.caixa, x, y, width, height)
        gl.uniform1i(p.relevo, 1)
        gl.uniform1i(p.terreno, 1)
        gl.uniform1f(p.forca, relevo.forca)
        gl.uniform1i(p.nitido, 2)
        const n = nitido?.caixa
        gl.uniform4f(p.onde, n ? (n.x - x) / width : 0, n ? (n.y - y) / height : 0, n ? n.width / width : 0, n ? n.height / height : 0)
      }
    }
    passar(0, ['traco'])
    // O relevo de cada camada cobre a de baixo: a linha do vizinho não aparece ao lado da linha do estado, que vem de outra fonte.
    camadas.forEach((l, c) => c && passar(c, relevo && l.some((p) => p.comRelevo) ? ['relevo', 'area', 'traco'] : ['area', 'traco']))
    gl.bindVertexArray(null)
  }

  const caminhos = new Map<Peca, Path2D>()
  // A região de cima num ponto da tela (a partir do canto do canvas) e o tamanho dela em pixels.
  function regiaoEm(px: number, py: number): { id: string; tamanho: number } | undefined {
    if (!ultima || !longe || !tinta) return undefined
    const { k, x, y, escala, ex, ey } = ultima
    const [mx, my] = [((px - ex) / escala - x) / k, ((py - ey) / escala - y) / k]
    for (let c = camadas.length - 1; c >= 0; c--) {
      for (let i = camadas[c].length - 1; i >= 0; i--) {
        const p = camadas[c][i]
        if (!p.id) continue
        const q = (inicios[c] + i) * CAMPOS_PECA
        const r = p.lupa ? Math.max(1, Math.min(p.lupa.fator, p.lupa.cheio * ultima.lupa)) : 1
        for (const dx of copias) {
          const lx = p.lupa ? (mx - dx - p.lupa.cx) / r + p.lupa.cx : mx - dx
          const ly = p.lupa ? (my - p.lupa.cy) / r + p.lupa.cy : my
          if (lx < longe.pecas[q + 4] || ly < longe.pecas[q + 5] || lx > longe.pecas[q + 6] || ly > longe.pecas[q + 7]) continue
          let caminho = caminhos.get(p)
          if (!caminho) caminhos.set(p, (caminho = new Path2D(p.d)))
          if (tinta.isPointInPath(caminho, lx, ly)) return { id: p.id, tamanho: Math.max(longe.pecas[q + 6] - longe.pecas[q + 4], longe.pecas[q + 7] - longe.pecas[q + 5]) * r * k * escala }
        }
      }
    }
    return undefined
  }

  const perdeu = (e: Event) => {
    e.preventDefault()
    if (vivo) aoPerder()
  }
  canvas.addEventListener('webglcontextlost', perdeu)
  // Manda uma imagem à placa, em faixas, com um respiro entre elas: inteira de uma vez, parava a tela por 35 ms num celular lento. Nada, se o mapa saiu da tela.
  const mandar = async (unidade: number, blob: Blob, atual: () => WebGLTexture | undefined) => {
    const imagem = await createImageBitmap(blob)
    if (!vivo) return
    const t = gl.createTexture()
    const { width, height } = imagem
    const usar = (textura: WebGLTexture | null, fazer: () => void) => {
      gl.activeTexture(gl.TEXTURE0 + unidade)
      gl.bindTexture(gl.TEXTURE_2D, t)
      fazer()
      // O desenho e as outras texturas contam com o estado de sempre.
      gl.bindTexture(gl.TEXTURE_2D, textura)
      gl.activeTexture(gl.TEXTURE0)
    }
    usar(atual() ?? null, () => gl.texStorage2D(gl.TEXTURE_2D, 1 + Math.floor(Math.log2(Math.max(width, height))), gl.RGBA8, width, height))
    for (let y = 0; y < height; y += FAIXA) {
      usar(atual() ?? null, () => {
        gl.pixelStorei(gl.UNPACK_SKIP_ROWS, y)
        gl.texSubImage2D(gl.TEXTURE_2D, 0, 0, y, width, Math.min(FAIXA, height - y), gl.RGBA, gl.UNSIGNED_BYTE, imagem)
        gl.pixelStorei(gl.UNPACK_SKIP_ROWS, 0)
      })
      await new Promise((ok) => setTimeout(ok))
      if (!vivo) return
    }
    imagem.close()
    usar(t, () => {
      gl.generateMipmap(gl.TEXTURE_2D)
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR)
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE)
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE)
    })
    return t
  }

  return {
    pintar,
    desenhar,
    regiaoEm,
    // A imagem entra na placa antes de as regiões ficarem transparentes: sem isso, piscava a cor do mar.
    async porRelevo(r: Relevo, elemento: () => Element | null) {
      const t = await mandar(1, r.blob, () => relevo?.textura)
      if (!t) return
      if (comTracoDeTerra && !tracoTerra) {
        const p = programa(VS_TRACO_TERRA, FS_RELEVO)
        programas.push(p)
        // Um instante para a placa compilar: perguntar logo em seguida parava a página.
        await new Promise((ok) => setTimeout(ok, 50))
        if (!vivo) return
        tracoTerra = lugares(p)
      }
      if (relevo) gl.deleteTexture(relevo.textura)
      relevo = { textura: t, caixa: r, elemento, forca: 1 }
    },
    async porNitido(r: Trecho) {
      const t = await mandar(2, r.blob, () => nitido?.textura)
      if (!t) return
      if (nitido) gl.deleteTexture(nitido.textura)
      nitido = { textura: t, caixa: r }
    },
    destruir() {
      vivo = false
      cancelarFolga()
      trabalhador.terminate()
      canvas.removeEventListener('webglcontextlost', perdeu)
      for (const b of [longe, ...perto]) {
        if (!b) continue
        for (const q of b.buffers) gl.deleteBuffer(q)
        gl.deleteVertexArray(b.vao)
        gl.deleteVertexArray(b.linhas)
      }
      gl.deleteTexture(textura)
      if (relevo) gl.deleteTexture(relevo.textura)
      if (nitido) gl.deleteTexture(nitido.textura)
      for (const p of programas) gl.deleteProgram(p)
      // Só ao sair da tela: o navegador guarda poucos contextos ao mesmo tempo.
      if (!canvas.isConnected) gl.getExtension('WEBGL_lose_context')?.loseContext()
    },
  }
}
export type MapaGl = NonNullable<ReturnType<typeof criarMapaGl>>
