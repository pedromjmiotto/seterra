// Países grandes: os estados são divididos em grupos vizinhos de 10 a 15, pela posição de cada um no mapa.
export const MINIMO_PARA_GRUPOS = 20

export interface Ponto {
  id: string
  lon: number
  lat: number
}

// Corta o país ao meio pelo lado mais comprido, até sobrar o número de grupos pedido.
function cortar(pontos: Ponto[], grupos: number): string[][] {
  if (grupos === 1) return [pontos.map((p) => p.id)]
  const extensao = (v: number[]) => Math.max(...v) - Math.min(...v)
  const meio = pontos.reduce((s, p) => s + p.lat, 0) / pontos.length
  const largura = extensao(pontos.map((p) => p.lon)) * Math.cos((meio * Math.PI) / 180)
  const deitado = largura > extensao(pontos.map((p) => p.lat))
  const ordem = [...pontos].sort((a, b) => (deitado ? a.lon - b.lon : b.lat - a.lat))
  const esquerda = Math.floor(grupos / 2)
  const corte = Math.round((ordem.length * esquerda) / grupos)
  return [...cortar(ordem.slice(0, corte), esquerda), ...cortar(ordem.slice(corte), grupos - esquerda)]
}

export function agrupar(pontos: Ponto[]): string[][] {
  if (pontos.length < MINIMO_PARA_GRUPOS) return []
  // País que cruza o meridiano 180 (Rússia, EUA): o lado oeste vai para depois do leste.
  const lons = pontos.map((p) => p.lon)
  const cruza = Math.max(...lons) - Math.min(...lons) > 180
  return cortar(cruza ? pontos.map((p) => (p.lon < 0 ? { ...p, lon: p.lon + 360 } : p)) : pontos, Math.ceil(pontos.length / 15))
}
