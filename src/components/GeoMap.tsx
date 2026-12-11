import { useEffect, useMemo, useRef, type CSSProperties } from 'react'
import { geoAlbersUsa, geoCentroid, geoIdentity, geoNaturalEarth1, geoPath } from 'd3-geo'
import { select } from 'd3-selection'
import { zoom, zoomIdentity, type ZoomBehavior } from 'd3-zoom'
import type { FeatureCollection } from 'geojson'
import type { Item } from '../data/geo'
import { TEXTOS } from '../textos'
import './GeoMap.css'

// 'parcial': acertou depois de errar. 'piscar': alvo revelado após 3 erros, pisca até ser clicado.
export type EstadoRegiao = 'neutro' | 'destacado' | 'correto' | 'parcial' | 'errado' | 'revelado' | 'piscar'

// 'mundo': Natural Earth ajustada aos itens. 'identidade': dado já projetado (EUA, Albers).
// 'eua': projeção Albers dos EUA a partir de longitude/latitude (estados e cidades na mesma projeção).
// 'mundo': mapa-múndi com rolagem horizontal infinita. 'continente': mesmo mapa, mas o arraste fica limitado aos países do quiz.
export type Enquadramento = 'mundo' | 'continente' | 'identidade' | 'eua'

// Níveis de dificuldade do mapa: fronteiras visíveis; sem fronteiras; sem pistas (nada de destaque no hover nem nome depois do acerto).
export type Dificuldade = 'fronteiras' | 'sem-fronteiras' | 'sem-pistas'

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
  dificuldade?: Dificuldade
  // Id cujo nome aparece na frente da região (alvo revelado).
  mostrarNome?: string
  onClique?: (id: string) => void
}

const LARGURA = 960
const ALTURA = 600
const MARGEM = 20
// Margem menor nos continentes: o quiz ocupa mais da tela.
const MARGEM_CONTINENTE = 10
// Regiões menores que isto (px no enquadramento base) ganham marcador clicável.
const LIMITE_PEQUENA = 10

export function GeoMap({ features, enquadramento, centro, pontos = [], contorno = [], estados = {}, cores, dificuldade = 'fronteiras', mostrarNome, onClique }: GeoMapProps) {
  const svgRef = useRef<SVGSVGElement>(null)
  const gRef = useRef<SVGGElement>(null)
  const zoomRef = useRef<ZoomBehavior<SVGSVGElement, unknown> | null>(null)
  const arrastou = useRef(false)
  const periodoRef = useRef(0)

  // Caminhos calculados uma vez por dado; o zoom não recalcula nada.
  const { regioes, marcadores, pontosXY, contornoPath, rotulo, periodo, limites, vbW, vbH } = useMemo(() => {
    const colecao: FeatureCollection = { type: 'FeatureCollection', features: [...features, ...contorno] }
    // Sem centro definido (quiz de continente), o mapa abre no meio dos países: cada país pesa igual, e a Rússia não puxa o centro.
    const centroMapa = centro ?? geoCentroid({ type: 'MultiPoint', coordinates: features.map((ft) => geoCentroid(ft)) })
    const ehMapa = enquadramento === 'mundo' || enquadramento === 'continente'
    const projecao =
      ehMapa
        ? geoNaturalEarth1().rotate([-centroMapa[0], -centroMapa[1]])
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
    // Continente: a área de desenho acompanha a forma dos países, para o quiz inteiro caber na tela com mais tamanho.
    let vbW = LARGURA
    let vbH = ALTURA
    if (enquadramento === 'continente') {
      const [[x0, y0], [x1, y1]] = geoPath(projecao).bounds(colecao)
      vbW = x1 - x0 + 2 * MARGEM_CONTINENTE
      vbH = y1 - y0 + 2 * MARGEM_CONTINENTE
      projecao.fitExtent(
        [
          [MARGEM_CONTINENTE, MARGEM_CONTINENTE],
          [vbW - MARGEM_CONTINENTE, vbH - MARGEM_CONTINENTE],
        ],
        colecao,
      )
    }
    const caminho = geoPath(projecao)
    // Largura de uma volta do globo na tela: o desenho se repete a cada volta (rolagem infinita).
    const semGiro = geoNaturalEarth1().scale(projecao.scale())
    const periodo = ehMapa ? Math.abs(semGiro([180, 0])![0] - semGiro([-180, 0])![0]) : 0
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
    // Nome do alvo revelado: no centroide da região, ou no ponto da cidade.
    const regiao = features.find((f) => f.id === mostrarNome)
    const c = regiao ? caminho.centroid(regiao) : undefined
    const ponto = xy.find((p) => p.id === mostrarNome)
    const rotulo =
      regiao && c && Number.isFinite(c[0])
        ? { x: c[0], y: c[1], nome: regiao.properties.name }
        : ponto
          ? { x: ponto.cx, y: ponto.cy, nome: ponto.nome }
          : undefined
    return {
      regioes: features.map((f) => ({ id: f.id, d: caminho(f) ?? '' })),
      marcadores: pequenas,
      pontosXY: xy,
      contornoPath: contorno.map((f) => ({ id: f.id, d: caminho(f) ?? '' })),
      rotulo,
      periodo,
      vbW,
      vbH,
      // Continente: o arraste não sai da área de desenho, que já é o próprio quiz.
      limites: [[0, 0], [vbW, vbH]] as [[number, number], [number, number]],
    }
  }, [features, enquadramento, centro, pontos, contorno, mostrarNome])
  useEffect(() => {
    periodoRef.current = periodo
  }, [periodo])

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
        // Sem re-render do React: só muda o transform do grupo e a variável --k (tamanhos no CSS).
        arrastou.current = true
        const k = e.transform.k
        // Com o mapa repetido, a posição horizontal volta para uma volta: o desenho é igual.
        const volta = periodoRef.current * k
        const x = volta > 0 ? ((((e.transform.x % volta) + volta) % volta) - volta) : e.transform.x
        gRef.current?.setAttribute('transform', `translate(${x} ${e.transform.y}) scale(${k})`)
        gRef.current?.style.setProperty('--k', String(k))
      })
    svg.call(comportamento)
    zoomRef.current = comportamento
    return () => {
      svg.on('.zoom', null)
    }
  }, [])

  // Limite de arraste: no mundo é infinito na horizontal; no continente, fica na área dos países do quiz.
  useEffect(() => {
    if (!zoomRef.current) return
    zoomRef.current.translateExtent(
      enquadramento === 'mundo'
        ? [[-1e7, -ALTURA], [1e7, 2 * ALTURA]]
        : enquadramento === 'continente'
          ? limites
          : [[-LARGURA, -ALTURA], [2 * LARGURA, 2 * ALTURA]],
    )
  }, [enquadramento, limites])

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

  return (
    // Altura limitada pela tela: no computador, um continente alto não ocupa a página inteira.
    <div className={`geomap ${dificuldade === 'fronteiras' ? '' : dificuldade}`} style={{ maxWidth: `min(100%, ${((vbW / vbH) * 72).toFixed(1)}vh)` }}>
      <button type="button" className="geomap-reset" onClick={resetar}>
        {TEXTOS.resetarZoom}
      </button>
      <svg ref={svgRef} className="geomap-svg" viewBox={`0 0 ${vbW} ${vbH}`} role="img" aria-label={TEXTOS.mapaInterativo}>
        <g ref={gRef} style={{ '--k': 1 } as CSSProperties}>
          {/* Mapa-múndi e continentes: cópias lado a lado para o que cruza a linha de data aparecer inteiro. */}
          {(periodo > 0 ? [-1, 0, 1, 2] : [0]).map((j) => (
            <g key={j} transform={`translate(${j * periodo} 0)`}>
              {regioes.map((r) => (
                <path key={r.id} d={r.d} style={cores?.[r.id] ? { fill: cores[r.id] } : undefined} className={`regiao ${classe(r.id)}`} onClick={() => clicar(r.id)} />
              ))}
              {contornoPath.map((c) => (
                <path key={`c-${c.id}`} d={c.d} className="contorno" />
              ))}
            </g>
          ))}
          {marcadores.map((m) => (
            <circle key={`m-${m.id}`} cx={m.cx} cy={m.cy} className={`regiao marcador ${classe(m.id)}`} onClick={() => clicar(m.id)} />
          ))}
          {pontosXY.map((p) => (
            <circle key={`p-${p.id}`} cx={p.cx} cy={p.cy} className={`regiao ponto ${classe(p.id)}`} onClick={() => clicar(p.id)} />
          ))}
          {/* Nome só depois do acerto (cidades) e no alvo revelado. Nunca no hover, para não entregar a resposta. */}
          {pontosXY
            .filter((p) => dificuldade !== 'sem-pistas' && (estados[p.id] === 'correto' || estados[p.id] === 'parcial'))
            .map((p) => (
              <text key={`t-${p.id}`} x={p.cx} y={p.cy} className="rotulo rotulo-cidade">
                {p.nome}
              </text>
            ))}
          {rotulo && (
            <text x={rotulo.x} y={rotulo.y} className="rotulo rotulo-revelado" textAnchor="middle">
              {rotulo.nome}
            </text>
          )}
        </g>
      </svg>
    </div>
  )
}
