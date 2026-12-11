import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import { aplicarConfig, lerConfig } from './config'
import App from './App.tsx'

// Aplica o tema antes da primeira pintura, para não piscar.
aplicarConfig(lerConfig())

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
