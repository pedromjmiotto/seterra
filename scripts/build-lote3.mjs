// Gera src/data/lote3.json a partir de fontes já no projeto:
// - altos e continentes: Wikidata (CC0), brutos em src/data/source/wikidata-lote3/
// - canais: Wikidata (CC0), bruto em src/data/source/wikidata-lote3/canais.json (só nomes com "Canal")
// - símbolos (prato e animal): src/data/simbolosPaises.json (Wikipedia, ver DATA_SOURCES.md)
import { readFileSync, writeFileSync } from 'node:fs'
const raw = (n) => JSON.parse(readFileSync(`src/data/source/wikidata-lote3/${n}.json`, 'utf8'))
const simbolos = JSON.parse(readFileSync('src/data/simbolosPaises.json', 'utf8'))
const altos = raw('altos').map((x) => ({ iso: x.iso, montanha: x.pLabel, alt: Number(x.alt) }))
const continentes = raw('continentes').map((x) => ({ continente: x.cLabel, montanha: x.pLabel, alt: Number(x.alt) }))
const canais = [...new Map(raw('canais').filter((x) => x.xLabel.startsWith('Canal ')).map((x) => [x.xLabel + x.iso, { nome: x.xLabel, iso: x.iso }])).values()]
const prato = Object.entries(simbolos).filter(([, v]) => v.pratos?.length).map(([iso, v]) => ({ iso, prato: v.pratos[0].pt, animal: v.animal?.pt ?? null }))
const saida = { altos, continentes, canais, prato }
writeFileSync('src/data/lote3.json', JSON.stringify(saida) + '\n')
console.log(Object.fromEntries(Object.entries(saida).map(([k, v]) => [k, v.length])))
