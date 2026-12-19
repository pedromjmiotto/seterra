// Confere src/data/cities/*.json: cada coordenada cai dentro do polígono do estado, sem nome repetido, e mostra a contagem.
import { readFileSync, readdirSync } from 'node:fs'
import { geoContains } from 'd3-geo'
import { feature } from 'topojson-client'

const excecoes = new Set(JSON.parse(readFileSync('scripts/validacao/excecoes-cidades.json', 'utf8')).fora_do_poligono)
const mantidas = []

const estados = feature(JSON.parse(readFileSync('node_modules/us-atlas/states-10m.json', 'utf8')), 'states').features
const porFips = new Map(estados.map((f) => [f.id, f]))
const erros = []
for (const arq of readdirSync('src/data/cities')) {
  const dados = JSON.parse(readFileSync(`src/data/cities/${arq}`, 'utf8'))
  const forma = porFips.get(dados.fips)
  const nomes = new Set()
  if (dados.cidades.length === 0) erros.push(`${dados.estado}: nenhuma cidade`)
  for (const c of dados.cidades) {
    if (!geoContains(forma, [c.lon, c.lat])) {
      const chave = `${dados.estado}: ${c.nome}`
      if (excecoes.has(chave)) mantidas.push(chave)
      else erros.push(`${chave} fora do polígono`)
    }
    if (nomes.has(c.nome)) erros.push(`${dados.estado}: nome repetido ${c.nome}`)
    nomes.add(c.nome)
  }
  console.log(`${dados.estado}: ${dados.cidades.length} cidades`)
}
if (mantidas.length) console.log(`Fora do polígono, mantidas (scripts/validacao/excecoes-cidades.json): ${mantidas.join('; ')}`)
if (erros.length) { console.log(erros.join('\n')); process.exit(1) }
console.log('validate:cities OK')
