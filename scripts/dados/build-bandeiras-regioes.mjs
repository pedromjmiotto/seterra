// Bandeiras de províncias do Canadá (CA) e regiões da Itália (IT), do Wikimedia Commons via Wikidata (P41).
// Commons entrega PNG com ?width=512. Gera src/assets/bandeiras-regioes/<id>.png e src/data/bandeirasRegioes.json.
// Consulta feita em 2026-12-14. Licença de cada arquivo: conferir no Commons (ver DATA_SOURCES.md).
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs'
import { execFileSync } from 'node:child_process'

const r = JSON.parse(readFileSync('data/fontes/wikidata-consultas/_bandeiras_regioes.json', 'utf8'))
const PAIS = { Q16: 'CA', Q38: 'IT' }
const EXCLUIR = new Set(['Q1231403', 'Q615914']) // Principado de Trento (histórico); Saguenay–Lac-Saint-Jean (não é província)
const v = (b, k) => b[k]?.value
const vistos = new Set()
const saida = []
mkdirSync('src/assets/bandeiras-regioes', { recursive: true })
for (const b of r.results.bindings) {
  const id = v(b, 'r').split('/').pop()
  if (vistos.has(id) || EXCLUIR.has(id) || !PAIS[v(b, 'pais').split('/').pop()]) continue
  vistos.add(id)
  const arquivo = decodeURIComponent(v(b, 'bandeira').split('/').pop())
  const png = `src/assets/bandeiras-regioes/${id}.png`
  execFileSync('curl', ['-sL', '-m', '60', '-A', 'PeTerra-data/0.1 (projeto de quiz de geografia)', '-o', png, `https://commons.wikimedia.org/wiki/Special:FilePath/${encodeURIComponent(arquivo)}?width=512`], { stdio: 'inherit' })
  saida.push({ id, pais: PAIS[v(b, 'pais').split('/').pop()], arquivo, pt: v(b, 'pt').replace('Véneto', 'Vêneto'), en: v(b, 'en') ?? v(b, 'pt'), es: v(b, 'es') ?? v(b, 'pt') })
}
writeFileSync('src/data/bandeirasRegioes.json', JSON.stringify(saida, null, 1) + '\n')
console.log(`CA:${saida.filter((x) => x.pais === 'CA').length} IT:${saida.filter((x) => x.pais === 'IT').length}`)
