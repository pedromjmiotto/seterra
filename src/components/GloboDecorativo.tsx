import { geoGraticule10, geoOrthographic, geoPath } from 'd3-geo'
import { feature } from 'topojson-client'
import type { GeometryCollection, Topology } from 'topojson-specification'
import terraTopo from 'world-atlas/land-110m.json'
import './GloboDecorativo.css'

// Globo de enfeite com a terra firme do world-atlas (mesma fonte do mapa). Não é clicável.
const topo = terraTopo as unknown as Topology
const TERRA = feature(topo, topo.objects.land as GeometryCollection)
// Centro na América do Norte, como na tela de referência.
const caminho = geoPath(geoOrthographic().rotate([100, -40]).scale(200).translate([200, 200]).clipAngle(90))

export function GloboDecorativo() {
  return (
    <svg className="globo-fundo" viewBox="0 0 400 400" aria-hidden="true" focusable="false">
      <path d={caminho({ type: 'Sphere' }) ?? ''} className="globo-mar" />
      <path d={caminho(TERRA) ?? ''} className="globo-terra" />
      <path d={caminho(geoGraticule10()) ?? ''} className="globo-grade" />
    </svg>
  )
}
