import { geoPath } from 'd3-geo'
import { expect, it } from 'vitest'
import { carregarPaises, type Item } from '../data/geo'
import { caixaDaParte, enquadrarMapa, fazFronteira, maiorParte, medidasDoPaisAdiantadas, partePrincipal, podemSeTocar, poligonos } from './mapaGeometria'

const ARQUIVOS = import.meta.glob<{ estados: { id: string; nome: string; geo: { geometry: Item['geometry'] } }[] }>('../data/estadosAmerica/*.json', { eager: true, import: 'default' })

it('mapa de estados abre no próprio país: todo estado dentro da tela, e o país ocupa a tela', () => {
  for (const [arquivo, { estados }] of Object.entries(ARQUIVOS)) {
    const itens = estados.map((e): Item => ({ type: 'Feature', id: e.id, properties: { name: e.nome }, geometry: e.geo.geometry }))
    // Espanha, Portugal, Equador, Seicheles, Guiné Equatorial, Micronésia, Nova Zelândia, Taiwan, Maurício, Palau, Antígua e Barbuda, Fiji, Japão, Noruega, Tonga, Granada e São Tomé e Príncipe têm as ilhas distantes em quadros próprios (testados em mapaGeometria.test.ts).
    if (/\/(ES|PT|EC|SC|GQ|FM|NZ|TW|MU|PW|AG|FJ|JP|NO|TO|GD|ST)\.json$/.test(arquivo)) continue
    const { projecao, vbW, vbH } = enquadrarMapa(itens, 'pais')
    const [[x0, y0], [x1, y1]] = geoPath(projecao).bounds({ type: 'FeatureCollection', features: itens.length > 1 ? itens.map((f) => partePrincipal(f)) : itens.map(maiorParte) })
    expect(Math.min(x0, y0), arquivo).toBeGreaterThan(0)
    expect(vbW - x1, arquivo).toBeGreaterThan(0)
    expect(vbH - y1, arquivo).toBeGreaterThan(0)
    expect(Math.max((x1 - x0) / vbW, (y1 - y0) / vbH), arquivo).toBeGreaterThan(0.75)
  }
}, 30000)

it('o país não sai achatado: um grau de latitude mede o mesmo que um grau de longitude corrigido', () => {
  for (const [sigla, lon, lat] of [['RU', 90, 60], ['NO', 12, 65], ['BR', -53, -10]] as const) {
    const itens = ARQUIVOS[`../data/estadosAmerica/${sigla}.json`].estados.map((e): Item => ({ type: 'Feature', id: e.id, properties: { name: e.nome }, geometry: e.geo.geometry }))
    const { projecao } = enquadrarMapa(itens, 'pais')
    const [[x, y], [xLeste], [, yNorte]] = [projecao([lon, lat])!, projecao([lon + 1, lat])!, projecao([lon, lat + 1])!]
    const proporcao = (xLeste - x) / Math.cos((lat * Math.PI) / 180) / (y - yNorte)
    expect(proporcao, sigla).toBeGreaterThan(0.8)
    expect(proporcao, sigla).toBeLessThan(1.25)
  }
})

it('arquipélago conta inteiro; ilhota longe de um estado grande não encolhe o mapa', () => {
  const quadrado = (x: number, lado: number) => [[[x, 0], [x, lado], [x + lado, lado], [x + lado, 0], [x, 0]]]
  const item = (...partes: number[][][][]): Item => ({ type: 'Feature', id: 'x', properties: { name: 'x' }, geometry: { type: 'MultiPolygon', coordinates: partes } })
  const arquipelago = item(quadrado(0, 1), quadrado(5, 1), quadrado(10, 1))
  expect(partePrincipal(arquipelago)).toBe(arquipelago)
  expect(partePrincipal(item(quadrado(0, 5), quadrado(30, 1))).geometry).toEqual({ type: 'Polygon', coordinates: quadrado(0, 5) })
})

it('Chile e Japão abrem grandes: a Ilha de Páscoa e as ilhas de Tóquio não encolhem o mapa', () => {
  for (const [sigla, minimo] of [['CL', 0.75], ['JP', 0.6]] as const) {
    const itens = ARQUIVOS[`../data/estadosAmerica/${sigla}.json`].estados.map((e): Item => ({ type: 'Feature', id: e.id, properties: { name: e.nome }, geometry: e.geo.geometry }))
    const { projecao, vbH } = enquadrarMapa(itens, 'pais')
    const [[, y0], [, y1]] = geoPath(projecao).bounds({ type: 'FeatureCollection', features: itens.map((f) => maiorParte(f)) })
    expect((y1 - y0) / vbH, sigla).toBeGreaterThan(minimo)
  }
})

it('vizinho medido nas folgas tem a mesma caixa que medido no mapa pronto', async () => {
  const paises = await carregarPaises('pt')
  for (const id of ['RU', 'BR', 'NZ', 'FJ', 'AT', 'CL', 'NO']) {
    const [itens, resto] = [paises.filter((f) => f.id === id), paises.filter((f) => f.id !== id)]
    const fila = medidasDoPaisAdiantadas(itens, [], resto)
    while (fila.length) fila.pop()!()
    const { projecao, medir } = enquadrarMapa(itens, 'pais')
    const caminho = geoPath(projecao)
    for (const f of resto)
      for (const parte of poligonos(f)) {
        const certa = caixaDaParte(caminho, parte).flat()
        medir!(parte).flat().forEach((v, i) => (Number.isFinite(certa[i]) ? expect(v, `${id} ${f.id}`).toBeCloseTo(certa[i], 4) : expect(v, `${id} ${f.id}`).toBe(certa[i])))
      }
  }
}, 30000)

it('a fita da fronteira só procura nos vizinhos que podem ter ponto em comum', async () => {
  const paises = await carregarPaises('pt')
  const vizinhosDaFita = (id: string) => {
    const dono = paises.find((f) => f.id === id)!
    return paises.filter((f) => f !== dono && !podemSeTocar(dono, f)).filter((f) => fazFronteira(dono, f)).map((f) => f.id)
  }
  // Rússia e Fiji cruzam a linha de data.
  for (const id of ['CA', 'RU', 'NO', 'FJ', 'BR', 'ES']) expect(vizinhosDaFita(id), id).toEqual([])
})
