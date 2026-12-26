// Fundo do mapa realista: Natural Earth I com relevo (NE1_HR_LC_SR_W.tif, 21600 x 10800, domínio público) reduzido para 4096 x 2048,
// só com os pontos de terra (a ilha menor que um ponto da imagem final guarda o terreno dela) e com as áreas urbanas em cinza.
// O app recorta o mar pelos contornos; por baixo dele fica a cor da terra mais próxima, senão o litoral saía azul.
// Uso: node scripts/dados/build-relevo.mjs <caminho do NE1_HR_LC_SR_W.tif>
import { closeSync, mkdirSync, openSync, readFileSync, readSync, writeFileSync } from 'node:fs'
import { Resvg } from '@resvg/resvg-js'
import { c, ev, fim, z } from '../../ferramentas/robo.mjs'

const DESTINO = 'src/assets/relevo.jpg'
// Quadrados de 10 graus na nitidez da fonte (60 pontos por grau), só os que têm terra: o mapa de um país pequeno usa os dele. Nome: coluna-linha, a partir de 180° oeste e 90° norte.
const PASTA = 'src/assets/relevo'
const LADO = 600
const [W, H] = [4096, 2048]

// TIFF sem compressão, 8 bits, RGB: basta achar onde começa cada faixa de linhas.
const arquivo = openSync(process.argv[2], 'r')
const ler = (onde, quanto) => { const b = Buffer.alloc(quanto); readSync(arquivo, b, 0, quanto, onde); return b }
const cab = ler(0, 8)
const menor = cab.toString('latin1', 0, 2) === 'II'
const u16 = (b, o) => (menor ? b.readUInt16LE(o) : b.readUInt16BE(o))
const u32 = (b, o) => (menor ? b.readUInt32LE(o) : b.readUInt32BE(o))
const inicio = u32(cab, 4)
const campos = {}
const n = u16(ler(inicio, 2), 0)
const lista = ler(inicio + 2, n * 12)
for (let i = 0; i < n; i++) {
  const [tipo, quantos] = [u16(lista, i * 12 + 2), u32(lista, i * 12 + 4)]
  const tam = tipo === 3 ? 2 : 4
  const b = tam * quantos > 4 ? ler(u32(lista, i * 12 + 8), tam * quantos) : lista.subarray(i * 12 + 8, i * 12 + 12)
  if (tipo === 3 || tipo === 4) campos[u16(lista, i * 12)] = Array.from({ length: quantos }, (_, k) => (tam === 2 ? u16(b, k * 2) : u32(b, k * 4)))
}
const [L, A, compressao, faixas, canais, porFaixa] = [campos[256][0], campos[257][0], campos[259]?.[0] ?? 1, campos[273], campos[277][0], campos[278]?.[0] ?? campos[257][0]]
if (compressao !== 1 || canais !== 3) throw Error(`TIFF inesperado: compressão ${compressao}, ${canais} canais`)

// O original é muito claro: mais saturação (1,8) e um pouco mais de contraste (1,15).
const [s, k, d] = [1.8, 1.15, -0.12 * 255]
const [cr, cv, ca] = [0.3086 * (1 - s), 0.6094 * (1 - s), 0.082 * (1 - s)]
const MAR = [76, 178, 248]
// Cor (já sem a parte de mar) e peso de terra de um ponto da fonte.
const cor = [0, 0, 0]
function pesoDaTerra(linha, i) {
  const [r, g, b] = [linha[i], linha[i + 1], linha[i + 2]]
  const cinza = cr * r + cv * g + ca * b
  for (let q = 0; q < 3; q++) cor[q] = Math.min(255, Math.max(0, (cinza + s * linha[i + q]) * k + d))
  // Só vale o que é quase todo terra: nos misturados, a conta dava turquesa e preto.
  const a = Math.min(1, Math.max(0, 1 - (cor[2] - cor[0] - 45) / 125))
  const p = Math.max(0, (a - 0.92) / 0.08) ** 2
  if (p) for (let q = 0; q < 3; q++) cor[q] = Math.min(255, Math.max(0, (cor[q] - (1 - a) * MAR[q]) / a))
  return p
}
const lerLinha = (y) => ler(faixas[Math.floor(y / porFaixa)] + (y % porFaixa) * L * 3, L * 3)
const base = new Float32Array(W * H * 4)
for (let y = 0; y < A; y++) {
  const linha = lerLinha(y)
  const j = Math.floor((y * H) / A)
  for (let x = 0; x < L; x++) {
    const p = pesoDaTerra(linha, 3 * x)
    if (!p) continue
    const o = (j * W + Math.floor((x * W) / L)) * 4
    for (let q = 0; q < 3; q++) base[o + q] += cor[q] * p
    base[o + 3] += p
  }
}
// Um ponto inteiro de terra na imagem grande já basta para o terreno ser o do lugar.
for (let i = 0; i < base.length; i += 4) if (base[i + 3] > 1) { const m = base[i + 3]; for (let q = 0; q < 4; q++) base[i + q] /= m }

// Pirâmide: cada nível soma 2 x 2 pontos; na volta, onde falta terra vale a média do nível de cima.
const niveis = [{ w: W, h: H, v: base }]
while (niveis.at(-1).w > 1) {
  const { w, h, v } = niveis.at(-1)
  const [w2, h2] = [Math.max(1, w >> 1), Math.max(1, h >> 1)]
  const m = new Float32Array(w2 * h2 * 4)
  for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) {
    const [o, q] = [(Math.min(h2 - 1, j >> 1) * w2 + Math.min(w2 - 1, i >> 1)) * 4, (j * w + i) * 4]
    for (let t = 0; t < 4; t++) m[o + t] += v[q + t]
  }
  niveis.push({ w: w2, h: h2, v: m })
}
for (let t = niveis.length - 2; t >= 0; t--) {
  const [{ w, h, v }, cima] = [niveis[t], niveis[t + 1]]
  for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) {
    const q = (j * w + i) * 4
    const p = v[q + 3]
    if (p >= 1) continue
    const [fx, fy] = [(i + 0.5) / 2 - 0.5, Math.min(cima.h - 1, Math.max(0, (j + 0.5) / 2 - 0.5))]
    const [xi, yi] = [Math.floor(fx), Math.floor(fy)]
    const [ux, uy] = [fx - xi, fy - yi]
    const soma = [0, 0, 0, 0]
    for (const [a, b, g] of [[0, 0, (1 - ux) * (1 - uy)], [1, 0, ux * (1 - uy)], [0, 1, (1 - ux) * uy], [1, 1, ux * uy]]) {
      const o = (Math.min(cima.h - 1, yi + b) * cima.w + ((xi + a + cima.w) % cima.w)) * 4
      const m = cima.v[o + 3] || 1
      for (let c4 = 0; c4 < 3; c4++) soma[c4] += (g * cima.v[o + c4]) / m
      soma[3] += cima.v[o + 3] ? g : 0
    }
    if (soma[3] <= 0) continue
    for (let c4 = 0; c4 < 3; c4++) v[q + c4] += ((1 - p) * soma[c4]) / soma[3]
    v[q + 3] = 1
  }
  if (t) for (let i = 0; i < v.length; i += 4) if (v[i + 3] > 1) { const m = v[i + 3]; for (let q = 0; q < 4; q++) v[i + q] /= m }
}

const urbano = JSON.parse(readFileSync('data/fontes/ne_50m_urban_areas.geojson', 'utf8'))
const cidades = urbano.features.flatMap((f) => (f.geometry.type === 'Polygon' ? [f.geometry.coordinates] : f.geometry.coordinates))
  .map((p) => p.map((anel) => 'M' + anel.map(([x, y]) => `${(((x + 180) / 360) * W).toFixed(2)},${(((90 - y) / 180) * H).toFixed(2)}`).join('L') + 'Z').join('')).join('')
const pintarCidades = (rgb, w, h, vista, forca) => {
  const px = new Resvg(`<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="${vista}"><path d="${cidades}" fill="#fff" fill-opacity="${forca}" fill-rule="evenodd"/></svg>`).render().pixels
  for (let i = 0; i < w * h; i++) {
    const a = px[4 * i + 3] / 255
    if (a) for (let q = 0; q < 3; q++) rgb[3 * i + q] = Math.round(rgb[3 * i + q] * (1 - a) + [112, 112, 120][q] * a)
  }
}

// O navegador do robô grava as imagens.
await c('Page.navigate', { url: 'about:blank' })
await z(300)
async function gravar(rgb, w, h, tipo, qualidade, destino) {
  const texto = rgb.toString('base64')
  await ev(`window.partes=[]`)
  for (let i = 0; i < texto.length; i += 1e6) await ev(`partes.push('${texto.slice(i, i + 1e6)}')`)
  const saida = await ev(`
const b = Uint8Array.from(atob(partes.join('')), (l) => l.charCodeAt(0)), id = new ImageData(${w}, ${h})
for (let i = 0; i < ${w * h}; i++) { id.data.set(b.subarray(3 * i, 3 * i + 3), 4 * i); id.data[4 * i + 3] = 255 }
const tela = document.createElement('canvas'); tela.width = ${w}; tela.height = ${h}
tela.getContext('2d').putImageData(id, 0, 0)
return tela.toDataURL('${tipo}', ${qualidade}).split(',')[1]`)
  const dados = Buffer.from(saida, 'base64')
  writeFileSync(destino, dados)
  return dados.length
}

const corDaBase = (x, y, q) => {
  const [xi, yi] = [Math.floor(x), Math.max(0, Math.min(H - 2, Math.floor(y)))]
  const [fx, fy] = [x - xi, Math.min(1, Math.max(0, y - yi))]
  const v = (i, j) => base[(j * W + ((i + W) % W)) * 4 + q]
  return (v(xi, yi) * (1 - fx) + v(xi + 1, yi) * fx) * (1 - fy) + (v(xi, yi + 1) * (1 - fx) + v(xi + 1, yi + 1) * fx) * fy
}
mkdirSync(PASTA, { recursive: true })
let [quantos, bytes] = [0, 0]
// Sem a Antártida: nenhum mapa de perto chega lá.
for (let lin = 0; lin < 15; lin++) {
  const linhas = Array.from({ length: LADO }, (_, j) => lerLinha(lin * LADO + j))
  for (let col = 0; col < L / LADO; col++) {
    const rgb = Buffer.alloc(LADO * LADO * 3)
    let terra = 0
    for (let j = 0; j < LADO; j++) for (let i = 0; i < LADO; i++) {
      const x = col * LADO + i
      const p = pesoDaTerra(linhas[j], 3 * x)
      if (p > 0.5) terra++
      for (let q = 0; q < 3; q++) rgb[3 * (j * LADO + i) + q] = Math.round(cor[q] * p + (p < 1 ? corDaBase(((x + 0.5) * W) / L - 0.5, ((lin * LADO + j + 0.5) * H) / A - 0.5, q) * (1 - p) : 0))
    }
    if (terra < 4) continue
    // Mais leves de perto: no cinza cheio, Singapura inteira era uma mancha.
    pintarCidades(rgb, LADO, LADO, `${(col * LADO * W) / L} ${(lin * LADO * H) / A} ${(LADO * W) / L} ${(LADO * H) / A}`, 0.4)
    bytes += await gravar(rgb, LADO, LADO, 'image/webp', 0.6, `${PASTA}/${col}-${lin}.webp`)
    quantos++
  }
}
closeSync(arquivo)
console.log(PASTA, quantos, 'quadrados', Math.round(bytes / 1024), 'KB')

const rgb = Buffer.alloc(W * H * 3)
for (let i = 0; i < W * H; i++) for (let q = 0; q < 3; q++) rgb[3 * i + q] = Math.round(base[4 * i + q] / (base[4 * i + 3] || 1))
pintarCidades(rgb, W, H, `0 0 ${W} ${H}`, 210 / 255)
console.log(DESTINO, Math.round((await gravar(rgb, W, H, 'image/jpeg', 0.8, DESTINO)) / 1024), 'KB')
await fim()
