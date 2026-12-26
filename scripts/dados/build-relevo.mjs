// Fundo do mapa realista: Natural Earth I com relevo (NE1_HR_LC_SR_W.tif, 21600 x 10800, domínio público) reduzido para 4096 x 2048,
// só com os pontos de terra (a ilha menor que um ponto da imagem final guarda o terreno dela) e com as áreas urbanas em cinza.
// O app recorta o mar pelos contornos; por baixo dele fica a cor da terra mais próxima, senão o litoral saía azul.
// Uso: node scripts/dados/build-relevo.mjs <caminho do NE1_HR_LC_SR_W.tif>
import { closeSync, openSync, readFileSync, readSync, writeFileSync } from 'node:fs'
import { Resvg } from '@resvg/resvg-js'
import { c, ev, fim, z } from '../../ferramentas/robo.mjs'

const DESTINO = 'src/assets/relevo.jpg'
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
const base = new Float32Array(W * H * 4)
for (let y = 0; y < A; y++) {
  const linha = ler(faixas[Math.floor(y / porFaixa)] + (y % porFaixa) * L * 3, L * 3)
  const j = Math.floor((y * H) / A)
  for (let x = 0; x < L; x++) {
    const [r, g, b] = [linha[3 * x], linha[3 * x + 1], linha[3 * x + 2]]
    const cinza = cr * r + cv * g + ca * b
    const cor = [(cinza + s * r) * k + d, (cinza + s * g) * k + d, (cinza + s * b) * k + d].map((v) => Math.min(255, Math.max(0, v)))
    // Quanto do ponto é terra. Só vale o que é quase todo terra: nos misturados, a conta dava turquesa e preto.
    const a = Math.min(1, Math.max(0, 1 - (cor[2] - cor[0] - 45) / 125))
    const p = Math.max(0, (a - 0.92) / 0.08) ** 2
    if (!p) continue
    const o = (j * W + Math.floor((x * W) / L)) * 4
    for (let q = 0; q < 3; q++) base[o + q] += Math.min(255, Math.max(0, (cor[q] - (1 - a) * MAR[q]) / a)) * p
    base[o + 3] += p
  }
}
closeSync(arquivo)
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
const cinza = new Resvg(`<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}"><path d="${cidades}" fill="#fff" fill-opacity="${210 / 255}" fill-rule="evenodd"/></svg>`).render().pixels
const rgb = Buffer.alloc(W * H * 3)
for (let i = 0; i < W * H; i++) {
  const a = cinza[4 * i + 3] / 255
  for (let q = 0; q < 3; q++) rgb[3 * i + q] = Math.round((base[4 * i + q] / (base[4 * i + 3] || 1)) * (1 - a) + [112, 112, 120][q] * a)
}

// O navegador do robô grava o JPEG.
const texto = rgb.toString('base64')
await c('Page.navigate', { url: 'about:blank' })
await z(300)
await ev(`window.partes=[]`)
for (let i = 0; i < texto.length; i += 1e6) await ev(`partes.push('${texto.slice(i, i + 1e6)}')`)
const saida = await ev(`
const b = Uint8Array.from(atob(partes.join('')), (l) => l.charCodeAt(0)), id = new ImageData(${W}, ${H})
for (let i = 0; i < ${W * H}; i++) { id.data.set(b.subarray(3 * i, 3 * i + 3), 4 * i); id.data[4 * i + 3] = 255 }
const tela = document.createElement('canvas'); tela.width = ${W}; tela.height = ${H}
tela.getContext('2d').putImageData(id, 0, 0)
return tela.toDataURL('image/jpeg', 0.8).split(',')[1]`)
writeFileSync(DESTINO, Buffer.from(saida, 'base64'))
console.log(DESTINO, Math.round((saida.length * 0.75) / 1024), 'KB')
await fim()
