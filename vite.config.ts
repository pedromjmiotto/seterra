import react from '@vitejs/plugin-react'
import { defineConfig, type Plugin } from 'vite'
import { VitePWA } from 'vite-plugin-pwa'

// Build do Electron: file:// não carrega módulos ES, então o HTML usa script clássico com defer.
const scriptClassico: Plugin = {
  name: 'seterra-html-electron',
  transformIndexHtml: (html) => html.replace(/ type="module"/g, ' defer').replace(/ crossorigin/g, ''),
}

// https://vite.dev/config/
export default defineConfig(({ mode }) => {
  const electron = mode === 'electron'
  return {
    base: './',
    plugins: [
      react(),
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
