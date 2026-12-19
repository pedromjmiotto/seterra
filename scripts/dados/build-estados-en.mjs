// Gera src/data/estadosEua.json: nome oficial em inglês de cada estado, pelo código FIPS.
// Fonte: US Census Bureau, sub-est2024.csv (linhas SUMLEV 040). Domínio público.
import { readFileSync, writeFileSync } from 'node:fs'

const linhas = readFileSync('data/fontes/censo/sub-est2024.csv', 'utf8').split('\n').slice(1)
const estados = {}
for (const l of linhas) {
  const c = l.split(',')
  if (c[0] === '040' && c[1] !== '11') estados[c[1]] = c[8]
}
if (Object.keys(estados).length !== 50) throw new Error(`esperava 50 estados, veio ${Object.keys(estados).length}`)
writeFileSync('src/data/estadosEua.json', JSON.stringify(estados, null, 2) + '\n')
console.log('estados em inglês gerados:', Object.keys(estados).length)
