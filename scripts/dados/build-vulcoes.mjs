// Vulcões com erupções desde 1900, do Smithsonian GVP via Live Atlas (CC BY 4.0).
// "Ativo" = última erupção em 2025 ou depois (ano atual 2026). Gera src/data/vulcoes.json.
// Entrada: scripts/_vulc/v.csv (baixado de github.com/liveatlasearth/most-active-volcanoes-since-1900, data/volcanoes_erupted_since_1900.csv).
import { readFileSync, writeFileSync } from 'node:fs'
const nomes = new Intl.DisplayNames(['en'], { type: 'region' })
const porNome = new Map()
for (let a = 0; a < 26; a++) for (let b = 0; b < 26; b++) {
  const cod = String.fromCharCode(65 + a) + String.fromCharCode(65 + b)
  const n = nomes.of(cod)
  if (n && n !== cod) porNome.set(n, cod)
}
const linhas = readFileSync('scripts/_vulc/v.csv', 'utf8').trim().split('\n').slice(1)
const MANUAL = { 'United States of America': 'US', "People's Republic of China": 'CN', 'Democratic Republic of the Congo': 'CD', 'Saint Vincent and the Grenadines': 'VC' }
// A pergunta já diz "o vulcão X": sai o "Mount" e o "Volcano" do nome em inglês.
const semTipo = (n) => n.replace(/^Mount /, '').replace(/ volcano$/i, '')
const sem = new Set()
const saida = []
for (const l of linhas) {
  const c = l.split(',')
  const [, , nome, pais, , , , , , , , ultimo] = c
  const codigo = porNome.get(pais) ?? MANUAL[pais]
  if (!codigo) { sem.add(pais); continue }
  saida.push({ id: c[1], nome: semTipo(nome), pais: codigo, ativo: Number(ultimo) >= 2025 })
}
writeFileSync('src/data/vulcoes.json', JSON.stringify(saida) + '\n')
console.log('vulcoes:', saida.length, 'ativos:', saida.filter((v) => v.ativo).length, 'paises sem codigo:', [...sem].join(', ') || 'nenhum')
