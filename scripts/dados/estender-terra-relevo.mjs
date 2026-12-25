// Mapa realista: tira o azul do mar da imagem e estende a cor da terra mais próxima por baixo dele.
// O app já recorta o mar pelos contornos; sem isto, ilhas menores que um ponto da imagem (10 km) e o litoral saíam azuis.
// Rodar uma vez, depois do build-relevo.ps1: node scripts/dados/estender-terra-relevo.mjs [entrada.jpg]
import { readFileSync, writeFileSync } from 'node:fs'
import { c, ev, fim, z } from '../../ferramentas/robo.mjs'

const DESTINO = 'src/assets/relevo.jpg'
const dados = readFileSync(process.argv[2] ?? DESTINO).toString('base64')
await c('Page.navigate', { url: 'about:blank' })
await z(300)
await ev(`window.partes=[]`)
for (let i = 0; i < dados.length; i += 500000) await ev(`partes.push('${dados.slice(i, i + 500000)}')`)
const saida = await ev(`
const img = new Image(); img.src = 'data:image/jpeg;base64,' + partes.join(''); await img.decode()
const W = img.width, H = img.height
const tela = document.createElement('canvas'); tela.width = W; tela.height = H
const x = tela.getContext('2d', { willReadFrequently: true }); x.drawImage(img, 0, 0)
const id = x.getImageData(0, 0, W, H), d = id.data
const MAR = [76, 178, 248]
// Nível 0: cor da terra já sem a parte de mar, multiplicada pelo peso (quanto do ponto é terra).
const base = new Float32Array(W * H * 4)
let mar = 0
for (let i = 0; i < W * H; i++) {
  const a = Math.min(1, Math.max(0, 1 - (d[4*i+2] - d[4*i] - 45) / 125))
  if (a < 0.05) mar++
  // Só vale o ponto que é quase todo terra: nos mais misturados, a conta dava turquesa e preto.
  const p = Math.max(0, (a - 0.8) / 0.2) ** 2
  if (p) for (let k = 0; k < 3; k++) base[4*i+k] = Math.min(255, Math.max(0, (d[4*i+k] - (1 - a) * MAR[k]) / a)) * p
  base[4*i+3] = p
}
if (mar < W * H / 2) throw Error('a imagem já não tem mar: rode o build-relevo.ps1 antes')
// Pirâmide: cada nível soma 2 x 2 pontos; na volta, onde falta terra vale a média do nível de cima.
const niveis = [{ w: W, h: H, v: base }]
while (niveis.at(-1).w > 1) {
  const { w, h, v } = niveis.at(-1), w2 = Math.max(1, w >> 1), h2 = Math.max(1, h >> 1), n = new Float32Array(w2 * h2 * 4)
  for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) { const o = (Math.min(h2-1, j>>1) * w2 + Math.min(w2-1, i>>1)) * 4, q = (j * w + i) * 4; for (let k = 0; k < 4; k++) n[o+k] += v[q+k] }
  niveis.push({ w: w2, h: h2, v: n })
}
for (let t = niveis.length - 2; t >= 0; t--) {
  const { w, h, v } = niveis[t], c = niveis[t+1]
  for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) {
    const q = (j * w + i) * 4, p = v[q+3]
    if (p >= 1) continue
    const fx = (i + 0.5) / 2 - 0.5, fy = Math.min(c.h - 1, Math.max(0, (j + 0.5) / 2 - 0.5)), xi = Math.floor(fx), yi = Math.floor(fy), ux = fx - xi, uy = fy - yi
    const s = [0, 0, 0, 0]
    for (const [a, b, g] of [[0,0,(1-ux)*(1-uy)],[1,0,ux*(1-uy)],[0,1,(1-ux)*uy],[1,1,ux*uy]]) { const o = (Math.min(c.h-1, yi+b) * c.w + (xi + a + c.w) % c.w) * 4, m = c.v[o+3] || 1; for (let k = 0; k < 3; k++) s[k] += g * c.v[o+k] / m; s[3] += g * (c.v[o+3] > 0 ? 1 : 0) }
    if (s[3] <= 0) continue
    for (let k = 0; k < 3; k++) v[q+k] += (1 - p) * s[k] / s[3]
    v[q+3] = 1
  }
  if (t) for (let i = 0; i < v.length; i += 4) if (v[i+3] > 1) { const m = v[i+3]; for (let k = 0; k < 4; k++) v[i+k] /= m }
}
for (let i = 0; i < W * H; i++) for (let k = 0; k < 3; k++) d[4*i+k] = base[4*i+k] / (base[4*i+3] || 1)
x.putImageData(id, 0, 0)
return tela.toDataURL('image/jpeg', 0.8).split(',')[1]`)
writeFileSync(DESTINO, Buffer.from(saida, 'base64'))
console.log(DESTINO, Math.round((saida.length * 0.75) / 1024), 'KB')
await fim()
