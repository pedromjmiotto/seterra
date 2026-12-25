// Globo de enfeite da tela inicial, já desenhado: calcular a cada abertura segurava o celular por 0,1 s.
// Fonte: land-110m do world-atlas. Rodar: node scripts/dados/build-globo.mjs
import { readFileSync, writeFileSync } from 'node:fs'
import { geoGraticule10, geoOrthographic, geoPath } from 'd3-geo'
import { feature } from 'topojson-client'

const topo = JSON.parse(readFileSync('node_modules/world-atlas/land-110m.json', 'utf8'))
// Centro na América do Norte, como na tela de referência.
const caminho = geoPath(geoOrthographic().rotate([100, -40]).scale(200).translate([200, 200]).clipAngle(90)).digits(2)
writeFileSync('src/data/globo.json', JSON.stringify({ grade: caminho(geoGraticule10()), terra: caminho(feature(topo, topo.objects.land)) }) + '\n')
