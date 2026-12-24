import type { Enquadramento } from '../components/GeoMap'
import type { Item } from '../data/geo'
import { PAISES } from '../data/paises'
import { FAIXA_LAT_EUROPA } from '../data/quizzesMundo'

const CONTINENTE = new Map(PAISES.map((p) => [p.alpha2, p.continente]))
const NORTE = new Set(PAISES.filter((p) => p.subregiao === 'América do Norte').map((p) => p.alpha2))

// Mapa do quiz "ache os membros": se quase todos ficam num continente, ou todos em dois, abre neles (com o resto do mundo em volta); senão, no mundo.
export function mapaDosMembros(certos: string[], paises: Item[]): { features: Item[]; contexto: Item[]; enquadramento: Enquadramento; faixaLat?: [number, number] } {
  const conta = new Map<string, number>()
  for (const a of certos) { const c = CONTINENTE.get(a); if (c) conta.set(c, (conta.get(c) ?? 0) + 1) }
  const [continente, quantos] = [...conta].sort((a, b) => b[1] - a[1])[0]
  const abertos = quantos >= certos.length * 0.8 ? [continente] : conta.size === 2 ? [...conta.keys()] : []
  const regional = abertos.length > 0
  // Sem resposta na América do Norte, Canadá e EUA ficam de fundo: o Alasca deixava a América do Sul pequena.
  const semNorte = regional && !certos.some((a) => NORTE.has(a))
  // Antártida só aparece de fundo: não é país.
  const clicavel = (f: Item) => CONTINENTE.has(f.id) && !(semNorte && NORTE.has(f.id)) && (!regional || certos.includes(f.id) || abertos.includes(CONTINENTE.get(f.id)!))
  return {
    features: paises.filter(clicavel),
    contexto: paises.filter((f) => !clicavel(f)),
    enquadramento: regional ? 'continente' : 'mundo',
    faixaLat: abertos.length === 1 && continente === 'Europa' ? FAIXA_LAT_EUROPA : undefined,
  }
}
