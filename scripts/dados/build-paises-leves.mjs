// Contornos leves dos países (mapa afastado): os arcos do world-atlas 50m simplificados, na mesma grade e na mesma ordem.
// Rodar de novo se o world-atlas mudar: node scripts/dados/build-paises-leves.mjs
import { readFileSync, writeFileSync } from 'node:fs'
import { arcosLeves } from '../../src/components/simplificar.ts'

const topo = JSON.parse(readFileSync('node_modules/world-atlas/countries-50m.json', 'utf8'))
const { scale, translate } = topo.transform
const arcos = arcosLeves(topo, 'countries', 0.05).map((arco) => {
  let antes = [0, 0]
  return arco.map((p) => {
    const q = p.map((v, i) => Math.round((v - translate[i]) / scale[i]))
    const passo = q.map((v, i) => v - antes[i])
    antes = q
    return passo
  })
})
writeFileSync('src/data/paisesLeves.json', JSON.stringify(arcos) + '\n')
