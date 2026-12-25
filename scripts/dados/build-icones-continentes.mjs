// Ícones dos continentes e das sub-regiões do modo estudo: contorno real, em traçado SVG de 48 x 48.
// Fonte: countries-110m e countries-50m do world-atlas (Natural Earth). Rodar: node scripts/dados/build-icones-continentes.mjs
import { readFileSync, readdirSync, writeFileSync } from 'node:fs'
import { geoArea, geoAzimuthalEqualArea, geoCentroid, geoPath } from 'd3-geo'
import countries from 'i18n-iso-countries'
import { feature, merge } from 'topojson-client'

const ler = (r) => JSON.parse(readFileSync(`node_modules/world-atlas/countries-${r}.json`, 'utf8'))
const topo = ler('110m')
const alpha = (g) => countries.numericToAlpha2(String(g.id).padStart(3, '0'))
// Pedaços sem código na fonte, juntados ao país como em src/components/mapaLeve.ts.
const PEDACOS = { Somaliland: 'SO', 'N. Cyprus': 'CY' }
const formas = topo.objects.countries.geometries
const topo50 = ler('50m')
const finos = new Map(feature(topo50, topo50.objects.countries).features.map((f) => [alpha(f), f.geometry]))
const partes = (g) => (g.type === 'Polygon' ? [g.coordinates] : g.coordinates)
const maior = (g) => partes(g).map((c) => ({ type: 'Polygon', coordinates: c })).sort((a, b) => geoArea(b) - geoArea(a))[0]

// Rússia: Europa até os Urais (60° L), Ásia depois. Corta cada anel na linha do meridiano.
const URAIS = 60
function cortar(geo, europa) {
  const dentro = ([x]) => (x < -100 ? !europa : europa ? x <= URAIS : x >= URAIS)
  const anel = (r) => {
    const s = []
    for (let i = 0; i < r.length - 1; i++) {
      const [a, b] = [r[i], r[i + 1]]
      if (dentro(a)) s.push(a)
      if (dentro(a) !== dentro(b)) s.push([URAIS, a[1] + ((b[1] - a[1]) * (URAIS - a[0])) / (b[0] - a[0])])
    }
    return s.length > 2 ? [...s, s[0]] : null
  }
  return { type: 'MultiPolygon', coordinates: partes(geo).map((p) => p.map(anel).filter(Boolean)).filter((p) => p.length) }
}

// Só a parte do país que fica no continente: a Guiana Francesa vem dentro da França.
const VISTA = { América: [85, -15], Europa: [-15, -52], África: [-18, -2], Ásia: [-90, -35], Oceania: [-150, 22] }
const naVista = (c, p) => { const [x, y] = geoCentroid({ type: 'Polygon', coordinates: p }); return c !== 'Europa' || (x > -30 && y > 30) }

// O ícone tem uns 40 pixels: ponto a menos de 0,6 do anterior e ilhota menor que isso não aparecem, só pesam no app.
const area = (r) => Math.abs(r.reduce((s, [x, y], i) => { const [a, b] = r[(i + 1) % r.length]; return s + x * b - a * y }, 0) / 2)
const enxugar = (d) => (d ?? '').split('Z').filter(Boolean).map((r) => r.slice(1).split('L').map((p) => p.split(',').map(Number)))
  .filter((r) => area(r) > 0.12)
  .map((r) => r.reduce((s, p) => (s.length && Math.hypot(p[0] - s.at(-1)[0], p[1] - s.at(-1)[1]) < 0.6 ? s : [...s, p]), []))
  .filter((r) => r.length > 2).map((r) => `M${r.map((p) => p.join(',')).join('L')}Z`).join('')

const subs = readdirSync('src/data/study').map((a) => JSON.parse(readFileSync(`src/data/study/${a}`, 'utf8')))
// Quizzes que não seguem a divisão do estudo: sub-regiões do mapa do mundo e grupos das Américas.
const mundo = JSON.parse(readFileSync('src/data/world.json', 'utf8'))
const grupos = JSON.parse(readFileSync('src/data/gruposRegiao.json', 'utf8'))
const doGrupo = (...g) => Object.keys(grupos).filter((a) => g.includes(grupos[a]))
const quizzes = (cont) => [
  ...mundo.filter((c) => c.continente.replace('Américas', 'América') === cont && c.subregioes.length > 1).flatMap((c) => c.subregioes.map((s) => [`sub:${s.nome}`, s.paises.map((p) => p.alpha2)])),
  ...(cont === 'América' ? [['grupo:norte-central', doGrupo(1)], ['grupo:sul-caribe', doGrupo(2, 3)], ['grupo:2', doGrupo(2)], ['grupo:3', doGrupo(3)]] : []),
]

const saida = {}
for (const [cont, rotacao] of Object.entries(VISTA)) {
  const doCont = subs.filter((s) => s.continente === cont)
  const juntar = (ids) => {
    const g = merge(topo, formas.filter((f) => ids.includes(PEDACOS[f.properties.name] ?? alpha(f)) && alpha(f) !== 'RU'))
    const coordinates = g.coordinates.filter((p) => naVista(cont, p))
    if (ids.includes('RU')) coordinates.push(...cortar(feature(topo, formas.find((f) => alpha(f) === 'RU')).geometry, cont === 'Europa').coordinates)
    return { type: 'MultiPolygon', coordinates }
  }
  const ids = doCont.flatMap((s) => s.paises.map((p) => p.alpha2))
  // A Groenlândia não é país do jogo, mas faz parte do desenho da América; a Sibéria, do da Ásia.
  const extra = { América: ['GL'], Ásia: ['RU'] }[cont] ?? []
  const tudo = juntar([...ids, ...extra])
  // País pequeno demais para o desenho de 110m vira um ponto no lugar dele.
  const ponto = (id) => geoCentroid(maior(finos.get(id)))
  const semForma = (lista) => lista.filter((id) => !formas.some((f) => alpha(f) === id) && finos.has(id))
  const pontos = (lista) => ({ type: 'MultiPoint', coordinates: semForma(lista).map(ponto) })
  const desenhar = (geometries) => geoPath(geoAzimuthalEqualArea().rotate(rotacao).fitExtent([[1.5, 1.5], [46.5, 46.5]], { type: 'GeometryCollection', geometries })).digits(1).pointRadius(1.1)
  // As ilhas do Pacífico ficam longe: só nos ícones das sub-regiões o quadro abre até elas.
  const caminho = desenhar(cont === 'Oceania' ? [tudo, pontos(ids)] : [tudo])
  saida[cont] = {
    terra: enxugar(desenhar([tudo])(tudo)),
    ...(cont === 'Oceania' && { fundo: enxugar(caminho(tudo)) }),
    subs: Object.fromEntries([...doCont.map((s) => [s.subregiao, s.paises.map((p) => p.alpha2)]), ...quizzes(cont)].map(([nome, lista]) => {
      return [nome, enxugar(caminho(juntar(lista))) + (semForma(lista).length ? caminho(pontos(lista)) : '')]
    })),
  }
  for (const [n, d] of [[cont, saida[cont].terra], ...Object.entries(saida[cont].subs)]) {
    if (!d || /NaN/.test(d)) throw new Error(`ícone vazio: ${n}`)
    console.log(n, d.length)
  }
}
writeFileSync('src/data/iconesContinentes.json', JSON.stringify(saida) + '\n')
