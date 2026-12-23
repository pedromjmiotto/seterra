// Gera src/data/lote3.json a partir de fontes já no projeto:
// - altos e continentes: Wikidata (CC0), brutos em data/fontes/wikidata-lote3/
// - canais, ferrovias, estreitos: Wikidata (CC0), brutos em data/fontes/wikidata-lote3/
//   ferrovias: filtra linhas de metrô, bonde e similares por nome, depois mantém as 40 com mais páginas (sitelinks)
// - símbolos (prato e animal): src/data/simbolosPaises.json (Wikipedia, ver DATA_SOURCES.md)
import { readFileSync, writeFileSync } from 'node:fs'
const raw = (n) => JSON.parse(readFileSync(`data/fontes/wikidata-lote3/${n}.json`, 'utf8'))
const simbolos = JSON.parse(readFileSync('src/data/simbolosPaises.json', 'utf8'))
// Um item por nome. Lugar que cruza fronteira vem uma vez por país: os outros países ficam em `tambem`, para o quiz não os usar como opção errada.
const unicos = (lista) => [...new Map(lista.map((x) => [x.nome, x])).values()].map((x) => {
  const tambem = [...new Set(lista.filter((y) => y.nome === x.nome && y.iso !== x.iso).map((y) => y.iso))].sort()
  return tambem.length ? { ...x, tambem } : x
})
// Um pico por país: o de maior altitude. Empate com outro pico (Colômbia) fica em `tambem`, para não virar opção errada.
// A fonte dá o cume (Kibo); a montanha é conhecida como Kilimanjaro (Q7296).
const montanhaDe = (n) => (n === 'Kibo' ? 'Kilimanjaro' : n)
const todosAltos = raw('altos').map((x) => ({ iso: x.iso, montanha: montanhaDe(x.pLabel), alt: Number(x.alt) }))
const altos = [...new Set(todosAltos.map((x) => x.iso))].map((iso) => {
  const doPais = todosAltos.filter((x) => x.iso === iso).sort((x, y) => y.alt - x.alt)
  const tambem = [...new Set(doPais.filter((x) => x.alt === doPais[0].alt && x.montanha !== doPais[0].montanha).map((x) => x.montanha))]
  return tambem.length ? { ...doPais[0], tambem } : doPais[0]
})
const continentes = raw('continentes').map((x) => ({ continente: x.cLabel, montanha: montanhaDe(x.pLabel), alt: Number(x.alt) }))
// Só canais conhecidos: artigo em 20 ou mais Wikipédias.
// Fora: o da Crimeia do Norte (território em disputa) e o Novo Canal de Suez (parte do Canal de Suez).
const conhecido = (x) => x.s >= 20 && /\bcanal\b|kanal$/i.test(x.xLabel) && !['North Crimean Canal', 'New Suez Canal'].includes(x.xLabel)
const canais = unicos(raw('canais').filter(conhecido).map((x) => ({ nome: x.xLabel, iso: x.iso })))
const NAO_FERROVIA = /metr|\bline\b|linha \d|^u\d|tram|light railway|skytrain|monorail|funicular|elevador|carmelit|rer|tünel|ringbahn|carros|sistema|high line|crossrail|centraal|liverpool|stockton|kolhts|zamosk|filiov|butovsk|kakhov|kalin|kalujsk|liublin|serpukh|tagansk|bolshaya|socolhn|arbat|nekrasov|marunouchi|ginza|hibiya|tozai|karasuma|asakusa|yamanote|linha b|linha a|coast|love|transporte ferrovi/i
const ferrovias = unicos(raw('ferrovias').filter((x) => !NAO_FERROVIA.test(x.xLabel)).sort((a, b) => b.s - a.s).map((x) => ({ nome: x.xLabel, iso: x.iso }))).slice(0, 40)
// Estreitos: a consulta traz 162 itens, muitos pouco conhecidos. Seleção de estreitos conhecidos (conhecimento do modelo, para revisão).
const FAMOSOS = ['Bósforo', 'Dardanelos', 'Estreito de Cook']
const estreitos = unicos(raw('estreitos').filter((x) => FAMOSOS.includes(x.nome)))
const prato = Object.entries(simbolos).filter(([, v]) => v.pratos?.length).map(([iso, v]) => ({ iso, prato: v.pratos[0].pt, animal: v.animal?.pt ?? null }))
const saida = { altos, continentes, canais, ferrovias, estreitos, prato }
writeFileSync('src/data/lote3.json', JSON.stringify(saida) + '\n')
console.log(Object.fromEntries(Object.entries(saida).map(([k, v]) => [k, v.length])))
