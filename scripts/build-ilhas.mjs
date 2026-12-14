// Nomes das maiores ilhas da Oceania (mapa de estudo), do Natural Earth já guardado no projeto.
import { readFileSync, writeFileSync } from 'node:fs'
import { geoArea, geoCentroid } from 'd3-geo'

const g = JSON.parse(readFileSync('src/data/source/ne_10m_geography_regions_polys.geojson', 'utf8'))
const campo = (p, k) => p[k] ?? p[k.toLowerCase()]
const ilhas = g.features
  .filter((f) => /^island$/i.test(campo(f.properties, 'FEATURECLA')) && /oceania/i.test(campo(f.properties, 'REGION')))
  // Os anéis do arquivo podem vir invertidos: nesse caso a área calculada é o resto do globo.
  .map((f) => ({ f, area: Math.min(geoArea(f), 4 * Math.PI - geoArea(f)) }))
  .sort((a, b) => b.area - a.area)
  .slice(0, 8)
  .map(({ f }) => {
    const [lon, lat] = geoCentroid(f)
    return { lon: +lon.toFixed(2), lat: +lat.toFixed(2), pt: campo(f.properties, 'NAME_PT'), en: campo(f.properties, 'NAME_EN'), es: campo(f.properties, 'NAME_ES').replace(/^(\p{Lu})(\p{Lu}+)$/u, (_, a, b) => a + b.toLowerCase()) }
  })
writeFileSync('src/data/ilhasOceania.json', JSON.stringify(ilhas) + '\n')
console.log(ilhas)
