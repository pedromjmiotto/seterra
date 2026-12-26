// Países que passam da linha de data (Rússia, Fiji, Nova Zelândia, Kiribati): a fonte corta a terra no meridiano de 180° e continua em -180.
// Aqui o país fica com as longitudes seguidas (até 190, por exemplo) e os dois pedaços de cada ilha cortada viram um só, sem a linha falsa.
const naLinha = ([x]) => Math.abs(x - 180) < 1e-3

// Contorno sem o trecho que corre pela linha: começa e termina nela. null: não encosta ou encosta de outro jeito.
function aberto(anel) {
  const p = anel.slice(1)
  const inicio = p.findIndex((q, i) => naLinha(q) && !naLinha(p[(i + 1) % p.length]))
  if (inicio < 0) return null
  const volta = [...p.slice(inicio), ...p.slice(0, inicio)]
  const fim = volta.findIndex((q, i) => i > 0 && naLinha(q))
  return fim > 0 && volta.slice(fim).every(naLinha) ? volta.slice(0, fim + 1) : null
}

// geos: geometrias (Polygon ou MultiPolygon) de um país só. Muda no lugar.
export function costurarNaLinhaDeData(geos) {
  const pontos = geos.flatMap((g) => g.coordinates.flat(g.type === 'Polygon' ? 1 : 2))
  if (!pontos.some(([x]) => x < -90) || !pontos.some(([x]) => x > 90)) return
  for (const p of pontos) if (p[0] < 0) p[0] += 360
  for (const g of geos) {
    if (g.type !== 'MultiPolygon') continue
    const partes = g.coordinates.map((poligono) => ({ poligono, linha: aberto(poligono[0]) }))
    for (const a of partes) {
      if (!a.linha || a.linha[1][0] > 180) continue
      const b = partes.find((o) => o.linha && o.linha[1][0] > 180 && Math.abs(o.linha[0][1] - a.linha.at(-1)[1]) < 0.01 && Math.abs(o.linha.at(-1)[1] - a.linha[0][1]) < 0.01)
      if (!b) continue
      a.poligono[0] = [...a.linha, ...b.linha.slice(1, -1), a.linha[0]]
      a.poligono.push(...b.poligono.slice(1))
      b.linha = null
      b.poligono = null
    }
    g.coordinates = partes.flatMap((p) => (p.poligono ? [p.poligono] : []))
  }
}
