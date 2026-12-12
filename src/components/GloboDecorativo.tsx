import { geoGraticule10, geoOrthographic, geoPath } from 'd3-geo'
import { feature } from 'topojson-client'
import type { GeometryCollection, Topology } from 'topojson-specification'
import terraTopo from 'world-atlas/land-110m.json'
import './GloboDecorativo.css'

// Globo de enfeite: esfera sombreada em azul e continentes dourados. Usa a terra firme do world-atlas; não é clicável.
const topo = terraTopo as unknown as Topology
const TERRA = feature(topo, topo.objects.land as GeometryCollection)
// Centro na América do Norte, como na tela de referência.
const caminho = geoPath(geoOrthographic().rotate([100, -40]).scale(200).translate([200, 200]).clipAngle(90))

export function GloboDecorativo() {
  return (
    <svg className="globo-fundo" viewBox="0 0 400 400" aria-hidden="true" focusable="false">
      <defs>
        <radialGradient id="globo-esfera" cx="35%" cy="30%" r="75%">
          <stop offset="0%" stopColor="#2f5f9e" />
          <stop offset="55%" stopColor="#13305c" />
          <stop offset="100%" stopColor="#081a33" />
        </radialGradient>
        <linearGradient id="globo-ouro" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#ffe08a" />
          <stop offset="50%" stopColor="#f5b82e" />
          <stop offset="100%" stopColor="#a86a12" />
        </linearGradient>
        <radialGradient id="globo-brilho" cx="32%" cy="26%" r="40%">
          <stop offset="0%" stopColor="#ffffff" stopOpacity="0.35" />
          <stop offset="100%" stopColor="#ffffff" stopOpacity="0" />
        </radialGradient>
      </defs>
      <circle cx="200" cy="200" r="200" fill="url(#globo-esfera)" />
      <path d={caminho(geoGraticule10()) ?? ''} className="globo-grade" />
      <path d={caminho(TERRA) ?? ''} fill="url(#globo-ouro)" className="globo-terra" />
      <circle cx="200" cy="200" r="200" fill="url(#globo-brilho)" />
    </svg>
  )
}
