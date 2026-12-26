// Vizinhos dos países pequenos e médios com a costa detalhada: no 50m, a Malásia em volta de Singapura era uma linha reta.
// Fonte: world-atlas/countries-10m.json (Natural Earth 10m). Gera src/data/vizinhosPerto/XX.json: { país: geometria }, com o próprio país junto.
// `chao`: terra sem linha, por baixo dos países de FORA que só aparecem ao arrastar; a divisa deles, do 50m, não casa com a do 10m e deixaria frestas de mar.
// O detalhe cai com a distância do país do quiz. Os arcos são os da fonte, divididos entre os vizinhos: a fronteira continua igual dos dois lados.
import { mkdirSync, readdirSync, readFileSync, writeFileSync } from 'node:fs'
import { geoArea } from 'd3-geo'
import countries from 'i18n-iso-countries'
import { feature, merge } from 'topojson-client'

// O desenho destes segue uma escolha sobre território disputado (docs/dados): eles continuam os do mapa de sempre, e quem está perto deles também.
const FORA = ['CY', 'PS', 'IL', 'SY', 'EH', 'MA', 'UA', 'RU', 'IN', 'PK', 'CN']
const NOMES = { Kosovo: 'XK', Somaliland: 'SO' }
// Até este tamanho, em graus, a costa do 50m aparece reta na tela.
const MAIOR = 20
// Acima deste, metade do detalhe: ainda menos de um ponto na tela do celular ao abrir.
const MEDIO = 10
const LONGE = ['PT', 'NL', 'ES', 'FR', 'NO', 'EC', 'CL']
const topo = JSON.parse(readFileSync('node_modules/world-atlas/countries-10m.json', 'utf8'))
const [sx, sy] = topo.transform.scale
const [tx, ty] = topo.transform.translate
const arcos = topo.arcs.map((a) => { let x = 0, y = 0; return a.map(([dx, dy]) => [(x += dx) * sx + tx, (y += dy) * sy + ty]) })
const porId = new Map()
for (const g of topo.objects.countries.geometries) {
  const id = NOMES[g.properties.name] ?? (g.id && countries.numericToAlpha2(String(g.id).padStart(3, '0')))
  if (id) porId.set(id, [...(porId.get(id) ?? []), g])
}
const partes = (g) => (g.type === 'Polygon' ? [g.coordinates] : g.coordinates)
const caixa = (pontos) => pontos.reduce((c, [x, y]) => [Math.min(c[0], x), Math.min(c[1], y), Math.max(c[2], x), Math.max(c[3], y)], [Infinity, Infinity, -Infinity, -Infinity])
// Mais de meio mundo de largura: passa da linha de data (Fiji) e pareceria perto de todos.
const cruza = (a, b) => a[2] - a[0] < 180 && a[0] < b[2] && a[2] > b[0] && a[1] < b[3] && a[3] > b[1]
const pontosDeFora = FORA.flatMap((id) => porId.get(id) ?? []).flatMap((g) => g.arcs.flat(Infinity)).flatMap((a) => arcos[a < 0 ? ~a : a])
const inteiros = new Map([...porId].map(([id, gs]) => [id, partes(gs.length > 1 ? merge(topo, gs) : feature(topo, gs[0]).geometry).map((p) => caixa(p[0]))]))

mkdirSync('src/data/vizinhosPerto', { recursive: true })
let total = 0
for (const pais of readdirSync('src/data/estadosAmerica').map((f) => f.slice(0, 2))) {
  if (!inteiros.has(pais) || FORA.includes(pais)) continue
  const medida = ([a, b, d, e]) => Math.max(d - a, e - b)
  const todo = caixa(inteiros.get(pais).flatMap(([a, b, d, e]) => [[a, b], [d, e]]))
  // Portugal, Espanha, França e outros têm ilhas longe: conta a parte maior.
  const c = LONGE.includes(pais) ? inteiros.get(pais).reduce((m, p) => (medida(p) > medida(m) ? p : m)) : todo
  const lado = medida(c)
  if (lado > MAIOR) continue
  // O que o jogador alcança arrastando fica dentro de três vezes o país, para cada lado.
  const alcance = [c[0] - 3 * lado, c[1] - 3 * lado, c[2] + 3 * lado, c[3] + 3 * lado]
  const perto = [...inteiros].filter(([, l]) => l.some((p) => cruza(p, alcance))).map(([id]) => id)
  const aoLado = [c[0] - lado / 5, c[1] - lado / 5, c[2] + lado / 5, c[3] + lado / 5]
  // A Espanha só encosta no Marrocos em Ceuta e Melilla: a costa dele continua a de sempre.
  if (perto.length < 2 || pais !== 'ES' && pontosDeFora.some(([x, y]) => x > aoLado[0] && x < aoLado[2] && y > aoLado[1] && y < aoLado[3])) continue
  // Os médios guardam o detalhe dos de 6 graus: nos mapas de cidades eles aparecem de perto.
  const tolerancia = ([x, y]) => ((lado > MEDIO ? 12 : Math.min(lado, 6)) / 600) * Math.max(1, (4 * Math.hypot(Math.max(c[0] - x, 0, x - c[2]), Math.max(c[1] - y, 0, y - c[3]))) / lado)
  const casas = Math.max(3, Math.ceil(-Math.log10(lado / 1000)))
  const leve = (pontos) => {
    const fica = new Set([0, pontos.length - 1])
    const pilha = [[0, pontos.length - 1]]
    while (pilha.length) {
      const [a, b] = pilha.pop()
      const [x, y] = pontos[a]
      const [dx, dy] = [pontos[b][0] - x, pontos[b][1] - y]
      const d2 = dx * dx + dy * dy
      let [maior, qual] = [1, -1]
      for (let i = a + 1; i < b; i++) {
        const t = d2 ? Math.max(0, Math.min(1, ((pontos[i][0] - x) * dx + (pontos[i][1] - y) * dy) / d2)) : 0
        const d = Math.hypot(pontos[i][0] - x - t * dx, pontos[i][1] - y - t * dy) / tolerancia(pontos[i])
        if (d > maior) [maior, qual] = [d, i]
      }
      if (qual >= 0) { fica.add(qual); pilha.push([a, qual], [qual, b]) }
    }
    return pontos.filter((_, i) => fica.has(i)).map((p) => p.map((v) => +v.toFixed(casas)))
  }
  const topoPerto = { ...topo, transform: undefined, arcs: arcos.map(leve) }
  const saida = {}
  const chao = []
  for (const id of perto) {
    const gs = porId.get(id)
    const coordinates = partes(gs.length > 1 ? merge(topoPerto, gs) : feature(topoPerto, gs[0]).geometry)
      .filter((p) => p[0].length > 3 && cruza(caixa(p[0]), alcance))
      .map((p) => p.filter((r) => r.length > 3))
      .map((p) => (geoArea({ type: 'Polygon', coordinates: p }) > 2 * Math.PI ? p.map((r) => [...r].reverse()) : p))
    if (FORA.includes(id)) chao.push(...coordinates)
    else if (coordinates.length) saida[id] = { type: 'MultiPolygon', coordinates }
  }
  if (chao.length) saida.chao = { type: 'MultiPolygon', coordinates: chao }
  const texto = JSON.stringify(saida)
  total += texto.length
  writeFileSync(`src/data/vizinhosPerto/${pais}.json`, texto + '\n')
  console.log(pais, lado.toFixed(1), Object.keys(saida).join(' '), Math.round(texto.length / 1024) + ' KB')
}
console.log('total', Math.round(total / 1024) + ' KB')
