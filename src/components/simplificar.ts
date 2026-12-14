// Contornos leves para o mapa afastado (Douglas-Peucker). Simplifica os arcos do TopoJSON, que os vizinhos dividem:
// a divisa continua igual dos dois lados, sem buraco entre eles.
import { geoArea } from 'd3-geo'
import { feature } from 'topojson-client'
import type { Geometry } from 'geojson'
import type { GeometryCollection, Topology } from 'topojson-specification'

type P = number[]

function simplificarArco(pontos: P[], tolerancia: number): P[] {
  const fica = new Set([0, pontos.length - 1])
  const pilha: [number, number][] = [[0, pontos.length - 1]]
  while (pilha.length) {
    const [a, b] = pilha.pop()!
    const [x, y] = pontos[a]
    const dx = pontos[b][0] - x
    const dy = pontos[b][1] - y
    const d2 = dx * dx + dy * dy
    let maior = tolerancia * tolerancia
    let qual = -1
    for (let i = a + 1; i < b; i++) {
      // Distância até o segmento; em arco fechado (ilha), até o ponto de partida.
      const t = d2 ? Math.max(0, Math.min(1, ((pontos[i][0] - x) * dx + (pontos[i][1] - y) * dy) / d2)) : 0
      const d = (pontos[i][0] - x - t * dx) ** 2 + (pontos[i][1] - y - t * dy) ** 2
      if (d > maior) [maior, qual] = [d, i]
    }
    if (qual < 0) continue
    fica.add(qual)
    pilha.push([a, qual], [qual, b])
  }
  return pontos.filter((_, i) => fica.has(i))
}

// Coordenadas absolutas (desfaz a quantização).
function arcos({ arcs, transform }: Topology): P[][] {
  if (!transform) return arcs as P[][]
  const [sx, sy] = transform.scale
  const [tx, ty] = transform.translate
  return arcs.map((arco) => {
    let x = 0
    let y = 0
    return arco.map(([dx, dy]) => [(x += dx) * sx + tx, (y += dy) * sy + ty])
  })
}

// Uma geometria leve por item do objeto, na mesma ordem. null: ficou estranha ao simplificar, use a original.
export function geometriasSimples(topo: Topology, objeto: string, tolerancia: number): (Geometry | null)[] {
  const originais = arcos(topo)
  // Ilha que sumiria (menos de 4 pontos num anel fechado) fica como está.
  const leves = originais.map((a) => {
    const s = simplificarArco(a, tolerancia)
    const fechado = a[0][0] === a[a.length - 1][0] && a[0][1] === a[a.length - 1][1]
    return (fechado && s.length < 4) || s.length < 2 ? a : s
  })
  const de = (lista: P[][]) => {
    const t = { type: 'Topology', arcs: lista, objects: topo.objects } as Topology
    const f = feature(t, t.objects[objeto] as GeometryCollection)
    return f.features
  }
  const antes = de(originais)
  return de(leves).map((f, i) => {
    if (!f.geometry) return null
    // Anel que virou do avesso cobriria o globo: área muito diferente da original denuncia.
    const area = geoArea(f)
    const certa = geoArea(antes[i])
    return Math.abs(area - certa) <= certa * 0.2 ? f.geometry : null
  })
}
