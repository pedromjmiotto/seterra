import { renderToStaticMarkup } from 'react-dom/server'
import { expect, it } from 'vitest'
import { carregarPaises } from '../data/geo'
import { Contorno } from './Contorno'

// Cada parte do país começa com um "M" no desenho.
it('o contorno guarda as ilhas próximas e deixa de fora só o território distante', async () => {
  const paises = await carregarPaises('pt')
  const partes = (id: string) => renderToStaticMarkup(<Contorno forma={paises.find((p) => p.id === id)!} />).match(/M/g)!.length
  // Córsega sim, Guiana Francesa e Caribe não.
  expect(partes('FR')).toBeLessThan(6)
  // Tasmânia, Creta, Naquichevão e Shikoku fazem parte do desenho.
  for (const id of ['FR', 'AU', 'GR', 'AZ', 'JP', 'IT', 'GB']) expect(partes(id), id).toBeGreaterThan(1)
  expect(partes('JP')).toBeGreaterThan(3)
  expect(partes('KI')).toBeGreaterThan(5)
})

it('o país continua grande no quadro: nem Svalbard nem o Havaí encolhem o desenho', async () => {
  const paises = await carregarPaises('pt')
  for (const [id, largura, altura] of [['NO', 90, 195], ['US', 270, 130], ['FR', 170, 195]] as const) {
    const n = [...renderToStaticMarkup(<Contorno forma={paises.find((p) => p.id === id)!} />).matchAll(/(-?[\d.]+),(-?[\d.]+)/g)].map((m) => [Number(m[1]), Number(m[2])])
    const dentro = n.filter(([x, y]) => x >= 0 && x <= 300 && y >= 0 && y <= 220)
    const lado = (k: 0 | 1) => Math.max(...dentro.map((c) => c[k])) - Math.min(...dentro.map((c) => c[k]))
    expect(lado(0), id).toBeGreaterThan(largura)
    expect(lado(1), id).toBeGreaterThan(altura)
  }
})
