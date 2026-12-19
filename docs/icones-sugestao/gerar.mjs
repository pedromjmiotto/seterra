// Gera as 4 sugestões de ícone a partir da terra firme do world-atlas (dados do projeto).
import { geoOrthographic, geoEquirectangular, geoPath, geoGraticule10 } from 'd3-geo'
import { feature } from 'topojson-client'
import { readFileSync, writeFileSync } from 'node:fs'

const topo = JSON.parse(readFileSync('node_modules/world-atlas/land-110m.json', 'utf8'))
const terra = feature(topo, topo.objects.land)
const ortho = (rot, r) => geoPath(geoOrthographic().rotate(rot).scale(r).translate([256, 256]).clipAngle(90))
const FUNDO = '<rect width="512" height="512" rx="112" fill="#13305c"/>'
const salvar = (nome, corpo) => writeFileSync(`docs/icones-sugestao/${nome}`, `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512">${corpo}</svg>`)

// 1) Globo dourado numa esfera azul-marinho (estilo da tela inicial)
{
  const p = ortho([100, -40], 190)
  salvar('1-globo-dourado.svg', `${FUNDO}
  <defs>
    <radialGradient id="e" cx="35%" cy="30%" r="75%"><stop offset="0%" stop-color="#2f5f9e"/><stop offset="55%" stop-color="#1b4585"/><stop offset="100%" stop-color="#081a33"/></radialGradient>
    <linearGradient id="o" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#ffe08a"/><stop offset="50%" stop-color="#f5b82e"/><stop offset="100%" stop-color="#a86a12"/></linearGradient>
  </defs>
  <circle cx="256" cy="256" r="190" fill="url(#e)"/>
  <path d="${p(geoGraticule10())}" fill="none" stroke="#f5b82e" stroke-opacity="0.25" stroke-width="2"/>
  <path d="${p(terra)}" fill="url(#o)" stroke="#7a4a0e" stroke-width="2" stroke-linejoin="round"/>`)
}

// 2) Pino de mapa dourado com P
{
  salvar('2-pino-com-p.svg', `${FUNDO}
  <path d="M256 52 C160 52 100 124 100 212 C100 326 256 460 256 460 C256 460 412 326 412 212 C412 124 352 52 256 52 Z" fill="#f5b82e"/>
  <circle cx="256" cy="212" r="104" fill="#13305c"/>
  <text x="256" y="278" text-anchor="middle" font-family="Georgia, 'Times New Roman', serif" font-weight="700" font-size="168" fill="#f5b82e">P</text>`)
}

// 3) Círculo com visto dourado sobre o globo
{
  const p = ortho([-10, -45], 170)
  salvar('3-visto-no-globo.svg', `${FUNDO}
  <circle cx="256" cy="256" r="176" fill="#1b4585"/>
  <clipPath id="c"><circle cx="256" cy="256" r="176"/></clipPath>
  <path clip-path="url(#c)" d="${p(terra)}" fill="#3f9d5c"/>
  <circle cx="256" cy="256" r="176" fill="none" stroke="#f5b82e" stroke-width="16"/>
  <path d="M170 268 L230 328 L346 200" fill="none" stroke="#f5b82e" stroke-width="44" stroke-linecap="round" stroke-linejoin="round"/>`)
}

// 4) P formado pelos continentes
{
  // Mapa com 660 px de largura, centrado: o P recorta uma faixa de continentes.
  const mapa = geoPath(geoEquirectangular().scale(105).translate([256, 256]))
  salvar('4-p-de-continentes.svg', `${FUNDO}
  <defs><mask id="m"><text x="256" y="392" text-anchor="middle" font-family="Arial Black, Arial, sans-serif" font-weight="900" font-size="380" fill="#fff">P</text></mask></defs>
  <text x="256" y="392" text-anchor="middle" font-family="Arial Black, Arial, sans-serif" font-weight="900" font-size="380" fill="none" stroke="#f5b82e" stroke-width="12">P</text>
  <g mask="url(#m)"><path d="${mapa(terra)}" fill="#f5b82e"/></g>`)
}
// 5) Junção: pino da opção 2, com os continentes da opção 4 dentro e o P no centro
{
  const PINO="M256 52 C160 52 100 124 100 212 C100 326 256 460 256 460 C256 460 412 326 412 212 C412 124 352 52 256 52 Z";
  const mapa = geoPath(geoEquirectangular().scale(118).translate([256, 236]))
  salvar('5-pino-continentes-p.svg', `${FUNDO}
  <defs><clipPath id="pino"><path d="${PINO}"/></clipPath></defs>
  <path d="${PINO}" fill="#1b4585"/>
  <g clip-path="url(#pino)"><path d="${mapa(terra)}" fill="#f5b82e"/></g>
  <path d="${PINO}" fill="none" stroke="#f5b82e" stroke-width="14" stroke-linejoin="round"/>
  <circle cx="256" cy="212" r="100" fill="#13305c" stroke="#f5b82e" stroke-width="10"/>
  <text x="256" y="278" text-anchor="middle" font-family="Georgia, 'Times New Roman', serif" font-weight="700" font-size="168" fill="#f5b82e">P</text>`)
}
console.log('ok')
