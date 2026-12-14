import { geoAzimuthalEqualArea, geoGraticule10, geoPath, type GeoProjection } from 'd3-geo'
import { feature } from 'topojson-client'
import type { GeometryCollection, Topology } from 'topojson-specification'
import terraTopo from 'world-atlas/land-110m.json'
import { CabecalhoTela } from '../components/Cabecalho'
import { TEXTOS } from '../textos'
import './MapaPolar.css'

// Terra firme do world-atlas (já no projeto, o mesmo do globo). Escala e formas vêm dele: sem download.
const topo = terraTopo as unknown as Topology
const TERRA = feature(topo, topo.objects.land as GeometryCollection)
const L = 600
const ALTURA = 600

// Projeção azimutal centrada no polo: as distâncias a partir do polo são verdadeiras.
function projecaoDo(polo: 'norte' | 'sul'): GeoProjection {
  return geoAzimuthalEqualArea()
    .rotate([0, polo === 'norte' ? -90 : 90])
    .fitExtent([[10, 10], [L - 10, ALTURA - 10]], { type: 'Sphere' })
}

export function MapaPolar({ polo, onVoltar }: { polo: 'norte' | 'sul'; onVoltar: () => void }) {
  const caminho = geoPath(projecaoDo(polo))
  const titulo = polo === 'norte' ? TEXTOS.polarNorte : TEXTOS.polarSul
  return (
    <>
      <CabecalhoTela titulo={titulo} onVoltar={onVoltar} />
      <div className="mapa-polar">
        <svg viewBox={`0 0 ${L} ${ALTURA}`} role="img" aria-label={titulo}>
          <path d={caminho({ type: 'Sphere' }) ?? ''} className="polar-mar" />
          <path d={caminho(geoGraticule10()) ?? ''} className="polar-grade" />
          <path d={caminho(TERRA) ?? ''} className="polar-terra" />
        </svg>
        {polo === 'sul' && <p className="polar-aviso">{TEXTOS.avisoEscalaSul}</p>}
      </div>
    </>
  )
}
