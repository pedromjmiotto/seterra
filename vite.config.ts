import { readdirSync, readFileSync } from 'node:fs'
import react from '@vitejs/plugin-react'
import type { Feature } from 'geojson'
// @ts-expect-error: o pacote não traz tipos
import { topology } from 'topojson-server'
import { defineConfig, type Plugin } from 'vite'
import { VitePWA } from 'vite-plugin-pwa'

// Build do Electron: file:// não carrega módulos ES, então o HTML usa script clássico com defer.
const scriptClassico: Plugin = {
  name: 'seterra-html-electron',
  transformIndexHtml: (html) => html.replace(/ type="module"/g, ' defer').replace(/ crossorigin/g, ''),
}

// Mapas dos estados em TopoJSON no app: divisa guardada uma vez só e coordenadas em inteiros (menos da metade do tamanho).
// Os arquivos do projeto continuam em GeoJSON.
const estadosCompactos: Plugin = {
  name: 'seterra-estados-compactos',
  apply: 'build',
  enforce: 'pre',
  transform(codigo, id) {
    if (!/estadosAmerica[\\/]\w+\.json$/.test(id)) return
    const { estados } = JSON.parse(codigo) as { estados: { geo: Feature }[] }
    const topo = topology({ e: { type: 'FeatureCollection', features: estados.map((e) => e.geo) } }, 1e6)
    return { code: JSON.stringify({ estados: estados.map((e) => ({ ...e, geo: undefined })), topo: JSON.stringify(topo) }), map: null }
  },
}

// Vizinhos detalhados (src/data/vizinhosPerto): mesma ideia, com o arquivo inteiro em texto.
const vizinhosCompactos: Plugin = {
  name: 'seterra-vizinhos-compactos',
  apply: 'build',
  enforce: 'pre',
  transform(codigo, id) {
    if (!/vizinhosPerto[\\/]\w+\.json$/.test(id)) return
    const features = Object.entries(JSON.parse(codigo) as Record<string, Feature['geometry']>).map(([pais, geometry]) => ({ type: 'Feature', id: pais, properties: {}, geometry }))
    return { code: JSON.stringify(JSON.stringify(topology({ v: { type: 'FeatureCollection', features } }, 1e6))), map: null }
  },
}

// Dados grandes chegam ao app em texto e só viram objeto quando alguém usa (src/data/emTexto.ts): a limpeza de memória do navegador
// percorre objeto por objeto, e isso perdia quadros. Cada linha: quais arquivos e o que neles vira texto.
const EM_TEXTO: [RegExp, (dado: object) => unknown][] = [
  // Mapas originais: servem para montar os contornos uma vez, e o arquivo inteiro ficava guardado.
  [/(world-atlas[\\/]countries-(50|110)m|us-atlas[\\/]states-10m|src[\\/]data[\\/](paisesLeves|contornosIlhas))\.json$/, (d) => JSON.stringify(d)],
  // Tabelas de nomes: cada linha tem todos os idiomas, e o jogo usa um.
  [/src[\\/]data[\\/](estadosAmericaNomes|capitaisEstados|cidadesRepetidas|capitaisIdiomas)\.json$/, (d) => Object.fromEntries(Object.entries(d).map(([k, v]) => [k, JSON.stringify(v)]))],
  // Formas dos rios, lagos e ilhas.
  [/src[\\/]data[\\/](rios|fisica|lugares|ilhasCaribe|ilhasGregas|ilhasPacifico)\.json$/, (d) => JSON.parse(JSON.stringify(d), (k, v) => (k === 'geometry' ? JSON.stringify(v) : v))],
]
const emTexto: Plugin = {
  name: 'seterra-em-texto',
  apply: 'build',
  enforce: 'pre',
  transform(codigo, id) {
    const regra = EM_TEXTO.find(([arquivo]) => arquivo.test(id))
    if (regra) return { code: JSON.stringify(regra[1](JSON.parse(codigo))), map: null }
  },
}

// Fontes das outras escritas (japonês, coreano, chinês, árabe...): vêm em 397 pedaços, e só os que têm alguma letra usada no app entram.
// Todos juntos dobravam a pausa da limpeza de memória do navegador.
const soLetrasUsadas = (): Plugin => {
  let usadas: number[] | undefined
  const lerUsadas = () => {
    const letras = new Set<number>()
    // src/data/fontes são os arquivos originais, que não entram no app.
    for (const f of readdirSync('src', { recursive: true, encoding: 'utf8' })) {
      if (/\.(json|tsx?)$/.test(f) && !/^data[\\/]fontes[\\/]/.test(f)) for (const l of readFileSync(`src/${f}`, 'utf8')) letras.add(l.codePointAt(0)!)
    }
    // Abaixo disto é o alfabeto latino, que tem fonte própria.
    return [...letras].filter((n) => n > 0x2ff)
  }
  return {
    name: 'seterra-so-letras-usadas',
    apply: 'build',
    enforce: 'pre',
    transform(css, id) {
      if (!/@fontsource[\\/]noto-sans-\w+[\\/]\d+\.css$/.test(id)) return
      const letras = (usadas ??= lerUsadas())
      const code = css.replace(/@font-face\s*\{[^}]*\}/g, (bloco) => {
        const faixas = /unicode-range:([^;}]*)/.exec(bloco)?.[1].split(',').map((r) => r.trim().slice(2).split('-').map((h) => parseInt(h, 16)))
        return !faixas || faixas.some(([de, ate = de]) => letras.some((n) => n >= de && n <= ate)) ? bloco : ''
      })
      return { code, map: null }
    },
  }
}

// https://vite.dev/config/
export default defineConfig(({ mode }) => {
  const electron = mode === 'electron'
  return {
    base: './',
    // Dados como texto, e não como código: em código, o navegador guardava cada mapa duas vezes (quase 1 milhão de objetos a mais).
    json: { stringify: true, namedExports: false },
    plugins: [
      react(),
      estadosCompactos,
      vizinhosCompactos,
      emTexto,
      soLetrasUsadas(),
      // PWA instalável e offline: tudo do build (dados, bandeiras, telas) fica no cache do navegador.
      electron
        ? scriptClassico
        : VitePWA({
            registerType: 'autoUpdate',
            includeAssets: ['favicon.svg'],
            manifest: {
              name: 'PeTerra',
              short_name: 'PeTerra',
              description: 'Quiz de geografia: países, capitais, bandeiras e estados dos EUA',
              lang: 'pt-BR',
              start_url: './',
              scope: './',
              display: 'standalone',
        orientation: 'portrait',
              background_color: '#f8fafc',
              theme_color: '#1d4ed8',
              icons: [
                { src: 'icon-192.png', sizes: '192x192', type: 'image/png' },
                { src: 'icon-512.png', sizes: '512x512', type: 'image/png' },
              ],
            },
            workbox: {
              importScripts: ['baixar-junto.js'],
              globPatterns: ['**/*.{js,css,html,svg,png,jpg,webp,json,woff2}'],
              maximumFileSizeToCacheInBytes: 5 * 1024 * 1024,
            },
          }),
    ],
    ...(electron && {
      build: {
        outDir: 'dist-electron/app',
        emptyOutDir: true,
        modulePreload: false,
        rollupOptions: { output: { format: 'iife' as const, inlineDynamicImports: true } },
      },
    }),
  }
})
