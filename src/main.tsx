import { lazy, StrictMode, Suspense } from 'react'
import { createRoot } from 'react-dom/client'
// Fontes empacotadas no projeto (funcionam offline e no Electron).
import '@fontsource-variable/fraunces'
import '@fontsource/atkinson-hyperlegible/400.css'
import '@fontsource/atkinson-hyperlegible/700.css'
// Escritas dos idiomas médios e muito difíceis; o navegador baixa só os trechos de caracteres usados.
import '@fontsource/noto-sans/400.css'
import '@fontsource/noto-sans-arabic/400.css'
import '@fontsource/noto-sans-hebrew/400.css'
import '@fontsource/noto-sans-devanagari/400.css'
import '@fontsource/noto-sans-bengali/400.css'
import '@fontsource/noto-sans-gurmukhi/400.css'
import '@fontsource/noto-sans-gujarati/400.css'
import '@fontsource/noto-sans-telugu/400.css'
import '@fontsource/noto-sans-tamil/400.css'
import '@fontsource/noto-sans-kannada/400.css'
import '@fontsource/noto-sans-malayalam/400.css'
import '@fontsource/noto-sans-oriya/400.css'
import '@fontsource/noto-sans-thai/400.css'
import '@fontsource/noto-sans-ethiopic/400.css'
import '@fontsource/noto-sans-myanmar/400.css'
import '@fontsource/noto-sans-sc/400.css'
import '@fontsource/noto-sans-jp/400.css'
import '@fontsource/noto-sans-kr/400.css'
import './index.css'
import './game/JogoTela.css'
import { aplicarConfig, lerConfig } from './config'
import App from './App.tsx'
import { Protecao } from './components/Protecao'
import { TEXTOS } from './textos'

// Medição de FPS (?fps): só no servidor de desenvolvimento.
const MedidorFps = import.meta.env.DEV ? lazy(() => import('./dev/MedidorFps').then((m) => ({ default: m.MedidorFps }))) : null
const opcoes = new URLSearchParams(location.search)

// Aplica o tema antes da primeira pintura, para não piscar.
aplicarConfig(lerConfig())

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <Suspense>
      <Protecao>
        <App />
      </Protecao>
      {MedidorFps && opcoes.has('fps') && <MedidorFps />}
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
  navigator.serviceWorker.addEventListener('controllerchange', () => mostrar(TEXTOS.novaVersao, false))
}

// O navegador só procura versão nova ao abrir o app; aqui procura também ao voltar para ele.
document.addEventListener('visibilitychange', () => {
  if (document.visibilityState !== 'visible') return
  // Sem internet a procura falha: tenta de novo na próxima volta.
  void navigator.serviceWorker?.getRegistration().then((r) => r?.update()).catch(() => {})
})

// Pronto para usar: some a tela de carregamento.
requestAnimationFrame(() => {
  const splash = document.getElementById('splash')
  splash?.classList.add('pronto')
  setTimeout(() => splash?.remove(), 300)
})
