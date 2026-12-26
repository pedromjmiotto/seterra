import { StrictMode, Suspense } from 'react'
import { createRoot } from 'react-dom/client'
// Fontes empacotadas no projeto (funcionam offline e no Electron).
import '@fontsource-variable/fraunces'
import '@fontsource/atkinson-hyperlegible/400.css'
import '@fontsource/atkinson-hyperlegible/700.css'
import '@fontsource/noto-sans/400.css'
import './index.css'
import './game/JogoTela.css'
import { aplicarConfig, lerConfig } from './config'
import App from './App.tsx'
import { Protecao } from './components/Protecao'
import { TEXTOS } from './textos'

// Aplica o tema antes da primeira pintura, para não piscar.
aplicarConfig(lerConfig())

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <Suspense>
      <Protecao>
        <App />
      </Protecao>
    </Suspense>
  </StrictMode>,
)

// Nova versão: o service worker novo assume sozinho; a tela só troca quando a pessoa tocar.
if (navigator.serviceWorker?.controller) {
  const aviso = document.createElement('button')
  aviso.type = 'button'
  aviso.className = 'aviso-versao'
  aviso.onclick = () => location.reload()
  const mostrar = (texto: string, baixando: boolean) => {
    aviso.textContent = texto
    aviso.disabled = baixando
    document.body.append(aviso)
  }
  // O download leva de segundos a minutos: sem aviso, a pessoa fechava o app antes do fim.
  void navigator.serviceWorker.getRegistration().then((r) => {
    const baixando = () => {
      const novo = r?.installing
      if (!novo) return
      mostrar(TEXTOS.baixandoVersao, true)
      // Falhou (sem internet, por exemplo): o aviso sai, e o navegador tenta de novo depois.
      novo.addEventListener('statechange', () => novo.state === 'redundant' && aviso.disabled && aviso.remove())
    }
    baixando()
    r?.addEventListener('updatefound', baixando)
  })
  navigator.serviceWorker.addEventListener('controllerchange', async () => {
    // Quem toca antes de a troca terminar recebe este aviso já na versão nova, e o botão parecia não ter funcionado.
    const meu = document.querySelector<HTMLScriptElement>('script[type="module"][src]')?.src.split('/').pop()
    const pagina = await fetch('./index.html').then((r) => r.text()).catch(() => '')
    if (meu && pagina.includes(meu)) aviso.remove()
    else mostrar(TEXTOS.novaVersao, false)
  })
}

// O navegador só procura versão nova ao abrir o app; aqui procura também ao voltar para ele.
document.addEventListener('visibilitychange', () => {
  if (document.visibilityState !== 'visible') return
  // Sem internet a procura falha: tenta de novo na próxima volta.
  void navigator.serviceWorker?.getRegistration().then((r) => r?.update()).catch(() => {})
})

// Outras escritas (nome local dos países): 337 KB de tabelas que atrasavam a primeira imagem. Entram uma por vez, com o app já aberto.
setTimeout(() => void import('./fontes/escritas').then((m) => m.carregarEscritas()), 1500)

// Pronto para usar: some a tela de carregamento.
requestAnimationFrame(() => {
  const splash = document.getElementById('splash')
  splash?.classList.add('pronto')
  setTimeout(() => splash?.remove(), 300)
})
