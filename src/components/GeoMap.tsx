import { useEffect, useMemo, useRef, useState } from 'react'
import { geoAlbersUsa, geoIdentity, geoNaturalEarth1, geoPath } from 'd3-geo'
import { select } from 'd3-selection'
import { zoom, zoomIdentity, type ZoomBehavior, type ZoomTransform } from 'd3-zoom'
import type { FeatureCollection } from 'geojson'
import type { Item } from '../data/geo'
import { TEXTOS } from '../textos'
import './GeoMap.css'

export type EstadoRegiao = 'neutro' | 'destacado' | 'correto' | 'errado' | 'revelado'

// 'mundo': Natural Earth ajustada aos itens. 'identidade': dado já projetado (EUA, Albers).
// 'eua': projeção Albers dos EUA a partir de longitude/latitude (estados e cidades na mesma projeção).
export type Enquadramento = 'mundo' | 'identidade' | 'eua'

// Ponto fixo sobre a posição real (capital de país sem forma, ou cidade dos EUA).
export interface Ponto {
  id: string
  nome: string
  lon: number
  lat: number
}

interface GeoMapProps {
  features: Item[]
  enquadramento: Enquadramento
  // Centro da projeção [lon, lat]; sem ele, a projeção centraliza nos próprios itens.
  centro?: [number, number]
  pontos?: Ponto[]
  // Contorno só para enquadrar e desenhar (não clicável), ex.: o estado de um quiz de cidades.
  contorno?: Item[]
  estados?: Record<string, EstadoRegiao>
  // Cor fixa por região (ex.: domínio de cada estado), sobrepõe a cor padrão.
  cores?: Record<string, string>
  onClique?: (id: string) => void
}

const LARGURA = 960
const ALTURA = 600
const MARGEM = 20
// Regiões menores que isto (px no enquadramento base) ganham marcador clicável.
const LIMITE_PEQUENA = 10
const RAIO_MARCADOR = 6
// Pontos crescem com o zoom: raio na tela = RAIO_PONTO * raiz(zoom).
const RAIO_PONTO = 4

export function GeoMap({ features, enquadramento, centro, pontos = [], contorno = [], estados = {}, cores, onClique }: GeoMapProps) {
  const svgRef = useRef<SVGSVGElement>(null)
  const zoomRef = useRef<ZoomBehavior<SVGSVGElement, unknown> | null>(null)
  const arrastou = useRef(false)
  const [transformacao, setTransformacao] = useState<ZoomTransform>(zoomIdentity)
  const [hover, setHover] = useState<string | null>(null)

  const { path, marcadores, pontosXY, contornoPath } = useMemo(() => {
    const colecao: FeatureCollection = { type: 'FeatureCollection', features: [...features, ...contorno] }
    const projecao =
      enquadramento === 'mundo'
        ? centro
          ? geoNaturalEarth1().rotate([-centro[0], -centro[1]])
          : geoNaturalEarth1()
        : enquadramento === 'eua'
          ? geoAlbersUsa()
          : geoIdentity()
    projecao.fitExtent(
      [
        [MARGEM, MARGEM],
        [LARGURA - MARGEM, ALTURA - MARGEM],
      ],
      colecao,
    )
    const caminho = geoPath(projecao)
    // Centroide vem do próprio dado projetado, nunca de coordenadas fixas.
    const pequenas = features.flatMap((f) => {
      const [[x0, y0], [x1, y1]] = caminho.bounds(f)
      if (!(x1 - x0 < LIMITE_PEQUENA && y1 - y0 < LIMITE_PEQUENA)) return []
      const c = caminho.centroid(f)
      return Number.isFinite(c[0]) ? [{ id: f.id, cx: c[0], cy: c[1] }] : []
    })
    const xy = pontos.flatMap((p) => {
      const q = projecao([p.lon, p.lat])
      return q && Number.isFinite(q[0]) ? [{ ...p, cx: q[0], cy: q[1] }] : []
    })
    const contornoCaminho = contorno.map((f) => ({ id: f.id, d: caminho(f) ?? '' }))
    return { path: caminho, marcadores: pequenas, pontosXY: xy, contornoPath: contornoCaminho }
  }, [features, enquadramento, centro, pontos, contorno])

  useEffect(() => {
    if (!svgRef.current) return
    const svg = select(svgRef.current)
    const comportamento = zoom<SVGSVGElement, unknown>()
      .scaleExtent([1, 40])
      .translateExtent([
        [-LARGURA, -ALTURA],
        [2 * LARGURA, 2 * ALTURA],
      ])
      .on('start', () => {
        arrastou.current = false
      })
      .on('zoom', (e) => {
        arrastou.current = true
        setTransformacao(e.transform)
      })
    svg.call(comportamento)
    zoomRef.current = comportamento
    return () => {
      svg.on('.zoom', null)
    }
  }, [])

  function resetar() {
    if (!svgRef.current || !zoomRef.current) return
    select(svgRef.current).call(zoomRef.current.transform, zoomIdentity)
  }

  function clicar(id: string) {
    // Um arraste termina em clique no navegador; ignora para não marcar sem querer.
    if (arrastou.current) return
    onClique?.(id)
  }

  function classe(id: string) {
    const estado = estados[id] ?? 'neutro'
    return estado === 'neutro' ? '' : `estado-${estado}`
  }

  const k = transformacao.k
  const raioPonto = (RAIO_PONTO * Math.sqrt(k)) / k

  return (
    <div className="geomap">
      <button type="button" className="geomap-reset" onClick={resetar}>
        {TEXTOS.resetarZoom}
      </button>
      <svg
        ref={svgRef}
        className="geomap-svg"
        viewBox={`0 0 ${LARGURA} ${ALTURA}`}
        role="img"
        aria-label={TEXTOS.mapaInterativo}
      >
        <g transform={transformacao.toString()}>
          {features.map((f) => (
            <path
              key={f.id}
              d={path(f) ?? ''}
              style={cores?.[f.id] ? { fill: cores[f.id] } : undefined}
              className={`regiao ${classe(f.id)} ${hover === f.id ? 'hover' : ''}`}
              onMouseEnter={() => setHover(f.id)}
              onMouseLeave={() => setHover(null)}
              onClick={() => clicar(f.id)}
            >
              <title>{f.properties.name}</title>
            </path>
          ))}
          {contornoPath.map((c) => (
            <path key={`c-${c.id}`} d={c.d} className="contorno" />
          ))}
          {marcadores.map((m) => {
            const f = features.find((x) => x.id === m.id)
            return (
              <circle
                key={`m-${m.id}`}
                cx={m.cx}
                cy={m.cy}
                r={RAIO_MARCADOR / k}
                strokeWidth={1 / k}
                className={`regiao ${classe(m.id)} ${hover === m.id ? 'hover' : ''}`}
                stroke="#111827"
                onMouseEnter={() => setHover(m.id)}
                onMouseLeave={() => setHover(null)}
                onClick={() => clicar(m.id)}
              >
                <title>{f?.properties.name ?? m.id}</title>
              </circle>
            )
          })}
          {pontosXY.map((p) => (
            <circle
              key={`p-${p.id}`}
              cx={p.cx}
              cy={p.cy}
              r={raioPonto}
              strokeWidth={1 / k}
              className={`regiao ponto ${classe(p.id)} ${hover === p.id ? 'hover' : ''}`}
              stroke="#111827"
              onMouseEnter={() => setHover(p.id)}
              onMouseLeave={() => setHover(null)}
              onClick={() => clicar(p.id)}
            >
              <title>{p.nome}</title>
            </circle>
          ))}
          {/* Rótulo só no hover e depois do acerto: em áreas densas não polui o mapa. */}
          {pontosXY
            .filter((p) => hover === p.id || estados[p.id] === 'correto')
            .map((p) => (
              <text
                key={`t-${p.id}`}
                x={p.cx + raioPonto + 2 / k}
                y={p.cy - raioPonto}
                fontSize={11 / k}
                className="rotulo"
                strokeWidth={3 / k}
              >
                {p.nome}
              </text>
            ))}
        </g>
      </svg>
    </div>
  )
}
