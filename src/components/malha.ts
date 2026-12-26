// Contorno em texto (o mesmo do SVG) virando pontos e triângulos para a placa de vídeo.
import earcut from 'earcut'

export interface Malha {
  // Por ponto: x, y, distância desde o começo do anel (para os tracejados) e o número da peça. Na ilhota (anel que não é o maior da peça), a fração do número guarda o tamanho dela (ver `fracaoDoTamanho`).
  pontos: Float32Array<ArrayBuffer>
  triangulos: Uint32Array<ArrayBuffer>
  // Por peça: começo e quantidade de pontos, começo e quantidade de índices, e a caixa (x0, y0, x1, y1).
  pecas: Float64Array<ArrayBuffer>
}

export const CAMPOS_PECA = 8

function lerAneis(d: string): { xy: number[]; fechado: boolean }[] {
  const aneis: { xy: number[]; fechado: boolean }[] = []
  let atual: number[] = []
  let i = 0
  const n = d.length
  while (i < n) {
    const c = d.charCodeAt(i)
    if (c === 77 /* M */) aneis.push({ xy: (atual = []), fechado: false })
    else if (c === 90 /* Z */) aneis[aneis.length - 1].fechado = true
    if (c === 45 || c === 46 || (c >= 48 && c <= 57)) {
      const inicio = i++
      while (i < n) {
        const q = d.charCodeAt(i)
        if (q === 44 || q === 76 || q === 77 || q === 90 || (q === 45 && d.charCodeAt(i - 1) !== 101)) break
        i++
      }
      atual.push(+d.slice(inicio, i))
    } else i++
  }
  return aneis
}

export const areaDoAnel = (xy: number[]) => {
  let s = 0
  for (let i = 0, j = xy.length - 2; i < xy.length; j = i, i += 2) s += (xy[j] - xy[i]) * (xy[j + 1] + xy[i + 1])
  return s / 2
}

function dentroDoAnel(x: number, y: number, xy: number[]) {
  let dentro = false
  for (let i = 0, j = xy.length - 2; i < xy.length; j = i, i += 2)
    if (xy[i + 1] > y !== xy[j + 1] > y && x < ((xy[j] - xy[i]) * (y - xy[i + 1])) / (xy[j + 1] - xy[i + 1]) + xy[i]) dentro = !dentro
  return dentro
}

// Tamanho t de uma ilhota (o diâmetro do círculo de mesma área), em unidades do desenho, numa fração de 0,001 a 0,99: a placa desfaz com q / (0.99 - q).
const fracaoDoTamanho = (t: number) => Math.max(0.001, (0.99 * t) / (1 + t))

// `emendas`: os x em que o mapa é cortado para se repetir. O corte não é fronteira: a distância volta a zero e o traço pula o trecho, como entre dois anéis.
// Sem isso, um risco atravessava a Rússia, a China e a Antártida na tela larga.
export function malhar(ds: string[], primeira = 0, emendas: number[] = []): Malha {
  const naEmenda = (a: number, b: number) => emendas.some((x) => Math.abs(a - x) < 0.005 && Math.abs(b - x) < 0.005)
  const pontos: number[] = []
  const triangulos: number[] = []
  const pecas = new Float64Array(ds.length * CAMPOS_PECA)
  ds.forEach((d, n) => {
    const [p0, t0] = [pontos.length / 4, triangulos.length]
    let [x0, y0, x1, y1] = [Infinity, Infinity, -Infinity, -Infinity]
    const aneis = lerAneis(d)
    const fechados: { xy: number[]; base: number; area: number }[] = []
    for (const { xy, fechado } of aneis) {
      const base = pontos.length / 4
      let l = 0
      for (let i = 0; i < xy.length; i += 2) {
        const [x, y] = [xy[i], xy[i + 1]]
        if (i) l = naEmenda(x, xy[i - 2]) ? 0 : l + Math.hypot(x - xy[i - 2], y - xy[i - 1])
        pontos.push(x, y, l, primeira + n)
        if (x < x0) x0 = x
        if (x > x1) x1 = x
        if (y < y0) y0 = y
        if (y > y1) y1 = y
      }
      if (!fechado) continue
      if (xy.length > 2) pontos.push(xy[0], xy[1], naEmenda(xy[0], xy[xy.length - 2]) ? 0 : l + Math.hypot(xy[0] - xy[xy.length - 2], xy[1] - xy[xy.length - 1]), primeira + n)
      if (xy.length >= 6) fechados.push({ xy, base, area: areaDoAnel(xy) })
    }
    const maior = Math.max(...fechados.map((a) => Math.abs(a.area)))
    // O furo gira ao contrário do contorno, que é o maior anel. O D3 escreve o furo antes do contorno cortado pela borda da tela:
    // a Itália, com San Marino dentro, virava mar no mapa da Áustria.
    const sentido = Math.sign(fechados.reduce((m, { area }) => (Math.abs(area) > Math.abs(m) ? area : m), 0))
    const contornos = fechados.filter((a) => Math.sign(a.area) === sentido).map((a) => ({ ...a, furos: [] as typeof fechados }))
    for (const a of fechados) {
      if (Math.sign(a.area) === sentido) continue
      const dono = contornos.find((c) => Math.abs(c.area) > Math.abs(a.area) && dentroDoAnel(a.xy[0], a.xy[1], c.xy))
      if (dono) dono.furos.push(a)
    }
    // Só ilha solta: o furo e o maior pedaço são fronteira e levam sempre o traço inteiro.
    for (const { xy, base, area } of contornos) {
      if (Math.abs(area) === maior) continue
      const fracao = fracaoDoTamanho(2 * Math.sqrt(Math.abs(area) / Math.PI))
      for (let i = 0; i <= xy.length / 2; i++) pontos[4 * (base + i) + 3] = primeira + n + fracao
    }
    for (const c of contornos) {
      const partes = [c, ...c.furos]
      const xy = c.furos.length ? partes.flatMap((a) => a.xy) : c.xy
      const mapa = partes.flatMap((a) => Array.from({ length: a.xy.length / 2 }, (_, i) => a.base + i))
      const furos: number[] = []
      let n = c.xy.length / 2
      for (const f of c.furos) {
        furos.push(n)
        n += f.xy.length / 2
      }
      for (const t of earcut(xy, furos)) triangulos.push(mapa[t])
    }
    pecas.set([p0, pontos.length / 4 - p0, t0, triangulos.length - t0, x0, y0, x1, y1], n * CAMPOS_PECA)
  })
  return { pontos: new Float32Array(pontos), triangulos: new Uint32Array(triangulos), pecas }
}
