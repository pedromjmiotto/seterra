// Roda dentro do service worker (vite.config.ts, importScripts). O Workbox baixa a lista um arquivo por vez,
// o que levava minutos no celular; aqui os mesmos arquivos são pedidos em paralelo e ele os acha já no cache do navegador.
// Se algo falhar aqui, o Workbox baixa normalmente.
self.addEventListener('install', (evento) => {
  evento.waitUntil(
    (async () => {
      const lista = await (await fetch('sw.js')).text()
      const urls = [...lista.matchAll(/url:\s*"([^"]+)",\s*revision:\s*null/g)].map((m) => m[1])
      const baixar = async () => {
        for (let url = urls.shift(); url; url = urls.shift()) {
          if (!(await caches.match(url))) await (await fetch(url)).arrayBuffer()
        }
      }
      await Promise.all(Array.from({ length: 16 }, baixar))
    })().catch(() => {}),
  )
})
