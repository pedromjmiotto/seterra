// Valida src/data/world.json: nome, capital, bandeira e sub-região de cada país.
// Sai com código 1 se algum desses faltar. Capitais sem nome em português são pendências listadas, não falha.
import { existsSync, readFileSync } from 'node:fs'

const w = JSON.parse(readFileSync('src/data/world.json', 'utf8'))
const paises = w.flatMap((c) => c.subregioes.flatMap((s) => s.paises.map((p) => ({ ...p, subregiao: s.nome }))))

const semNome = paises.filter((p) => !p.nome).map((p) => p.alpha3)
const semCapital = paises.filter((p) => p.capitais.length === 0 && !p.capitalInexistente).map((p) => p.alpha3)
const inexistente = paises.filter((p) => p.capitalInexistente).map((p) => p.alpha3)
const semBandeira = paises.filter((p) => !existsSync(`node_modules/flag-icons/flags/4x3/${p.bandeira}.svg`)).map((p) => p.alpha3)
const semSub = paises.filter((p) => !p.subregiao).map((p) => p.alpha3)
const capPt = paises.filter((p) => p.capitais.some((k) => !k.nomePt)).map((p) => `${p.alpha3} (${p.capitais.map((k) => k.nome).join(', ') || '—'})`)
const multi = paises.filter((p) => p.capitais.length > 1).map((p) => `${p.alpha3}: ${p.capitais.map((k) => k.nome).join(' / ')}`)

console.log(`Países: ${paises.length}`)
console.log(`Sem nome: ${semNome.length ? semNome.join(', ') : 'nenhum'}`)
console.log(`Sem capital: ${semCapital.length ? semCapital.join(', ') : 'nenhum'}`)
console.log(`Capital inexistente (marcado): ${inexistente.join(', ') || 'nenhum'}`)
console.log(`Sem bandeira: ${semBandeira.length ? semBandeira.join(', ') : 'nenhum'}`)
console.log(`Sem sub-região: ${semSub.length ? semSub.join(', ') : 'nenhum'}`)
console.log(`\nPendências — capital sem nome em português (${capPt.length}): ${capPt.join(', ')}`)
console.log(`\nPendências — mais de uma capital na fonte (${multi.length}): ${multi.join('; ')}`)

const falhas = semNome.length + semCapital.length + semBandeira.length + semSub.length
process.exit(falhas ? 1 : 0)
