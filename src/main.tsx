import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
// Fontes empacotadas no projeto (funcionam offline e no Electron).
import '@fontsource-variable/fraunces'
import '@fontsource/atkinson-hyperlegible/400.css'
import '@fontsource/atkinson-hyperlegible/700.css'
import './index.css'
import './game/JogoTela.css'
import { aplicarConfig, lerConfig } from './config'
import App from './App.tsx'
import { Benchmark } from './dev/Benchmark'
import { MedidorFps } from './dev/MedidorFps'

// Aplica o tema antes da primeira pintura, para não piscar.
aplicarConfig(lerConfig())

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    {new URLSearchParams(location.search).has('bench') ? <Benchmark /> : <App />}
    {new URLSearchParams(location.search).has('fps') && <MedidorFps />}
  </StrictMode>,
)

// Pronto para usar: some a tela de carregamento.
requestAnimationFrame(() => {
  const splash = document.getElementById('splash')
  splash?.classList.add('pronto')
  setTimeout(() => splash?.remove(), 300)
})
