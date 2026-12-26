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
    return { code: JSON.stringify({ estados: estados.map((e) => ({ ...e, geo: undefined })), topo }), map: null }
  },
}

// Formas dos rios, lagos e ilhas como texto: cada uma só vira objeto quando é usada (comForma).
const formasEmTexto: Plugin = {
  name: 'seterra-formas-em-texto',
  apply: 'build',
  enforce: 'pre',
  transform(codigo, id) {
    if (!/src[\\/]data[\\/](rios|fisica|lugares|ilhasCaribe|ilhasGregas|ilhasPacifico)\.json$/.test(id)) return
    return { code: JSON.stringify(JSON.parse(codigo), (k, v) => (k === 'geometry' ? JSON.stringify(v) : v)), map: null }
  },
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
      formasEmTexto,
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
              globPatterns: ['**/*.{js,css,html,svg,png,jpg,json,woff2}'],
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
