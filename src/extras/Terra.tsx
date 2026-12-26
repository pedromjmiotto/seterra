// A terra dos mapas de pergunta (rio, montanha, país marcado). No modo realista mostra o relevo, como os mapas grandes: antes era um verde liso.
import type { GeoProjection } from 'd3-geo'
import { useEffect, useId, useMemo, useState } from 'react'
import { gerarRelevo, type Relevo } from '../components/relevo'

// O desenho para pouco além do quadro de 300 x 220: o Canadá inteiro para mostrar um lago deixava cada pergunta lenta.
// A folga cobre o quadro mais largo do celular baixo, que mostra um pouco dos lados.
export const CORTE: [[number, number], [number, number]] = [[-60, -60], [360, 280]]

const pedidos = new Map<GeoProjection, Promise<Relevo | undefined>>()
const prontos = new WeakMap<GeoProjection, Relevo>()
// Pede o relevo antes de o mapa aparecer, para a pergunta seguinte já abrir com ele.
export function adiantarRelevo(projecao: GeoProjection): Promise<Relevo | undefined> {
  if (typeof document === 'undefined' || document.documentElement.dataset.realista !== 'sim') return Promise.resolve(undefined)
  let pedido = pedidos.get(projecao)
  if (!pedido) {
    pedido = gerarRelevo(projecao, CORTE, [], [], 2.5).then(({ relevo }) => {
      prontos.set(projecao, relevo)
      return relevo
    }, () => undefined)
    pedidos.set(projecao, pedido)
  }
  return pedido
}
// Fim da rodada: as imagens saem da memória.
export function soltarRelevos() {
  for (const [projecao, pedido] of pedidos) {
    void pedido.then((r) => {
      prontos.delete(projecao)
      if (r) URL.revokeObjectURL(r.href)
    })
  }
  pedidos.clear()
}

// Ilhota de menos de 4 unidades do quadro fica sem contorno: o traço branco a cobria, e um arquipélago virava riscos soltos no mar.
export function separarIlhotas(d: string): { linha: string; ilhotas: string } {
  let [linha, ilhotas] = ['', '']
  for (const anel of d.match(/M[^M]*/g) ?? []) {
    let [x0, y0, x1, y1] = [Infinity, Infinity, -Infinity, -Infinity]
    for (const ponto of anel.slice(1).replace('Z', '').split('L')) {
      const [x, y] = ponto.split(',').map(Number)
      x0 = Math.min(x0, x)
      x1 = Math.max(x1, x)
      y0 = Math.min(y0, y)
      y1 = Math.max(y1, y)
    }
    if (Math.max(x1 - x0, y1 - y0) < 4) ilhotas += anel
    else linha += anel
  }
  return { linha, ilhotas }
}

export function Terra({ projecao, d, ilhas = '' }: { projecao: GeoProjection; d: string; ilhas?: string }) {
  const id = useId()
  const { linha, ilhotas } = useMemo(() => separarIlhotas(d), [d])
  const [relevo, setRelevo] = useState(() => prontos.get(projecao))
  useEffect(() => {
    let vivo = true
    void adiantarRelevo(projecao).then((r) => vivo && setRelevo(r))
    return () => { vivo = false }
  }, [projecao])
  return (
    <>
      <path d={ilhas + d} fill="var(--mapa-contexto)" />
      {relevo && (
        <>
          <clipPath id={id}><path d={ilhas + d} /></clipPath>
          <g clipPath={`url(#${id})`}>
            <image className="relevo" href={relevo.href} x={relevo.x} y={relevo.y} width={relevo.width} height={relevo.height} preserveAspectRatio="none" />
            <rect x={relevo.x} y={relevo.y} width={relevo.width} height={relevo.height} fill="var(--mapa-contexto)" fillOpacity="0.55" />
          </g>
        </>
      )}
      {/* Um fio da cor da terra: sem ele, a ilhota menor que um ponto sumia. */}
      <path d={ilhotas} className={`linha-terra ilhota-terra ${relevo ? 'com-relevo' : ''}`} />
      <path d={linha} className={`linha-terra ${relevo ? 'com-relevo' : ''}`} />
    </>
  )
}
