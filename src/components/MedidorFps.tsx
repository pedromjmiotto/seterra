// Quadros por segundo. Liga em Configurações, depois do código "FPS".
import { useEffect, useState } from 'react'

export function MedidorFps() {
  const [fps, setFps] = useState(0)
  useEffect(() => {
    let quadros = 0
    let inicio = performance.now()
    let id = 0
    const laco = () => {
      quadros++
      const agora = performance.now()
      if (agora - inicio >= 1000) {
        setFps(Math.round((quadros * 1000) / (agora - inicio)))
        quadros = 0
        inicio = agora
      }
      id = requestAnimationFrame(laco)
    }
    id = requestAnimationFrame(laco)
    // Em segundo plano o navegador não desenha: contar esse tempo mostrava "16" ao voltar para o app.
    const recomecar = () => { quadros = 0; inicio = performance.now() }
    document.addEventListener('visibilitychange', recomecar)
    return () => { cancelAnimationFrame(id); document.removeEventListener('visibilitychange', recomecar) }
  }, [])
  return (
    <div aria-hidden="true" style={{ position: 'fixed', bottom: 4, left: 4, zIndex: 999, padding: '2px 6px', borderRadius: 6, background: 'rgba(0,0,0,0.7)', color: '#fff', font: '600 12px monospace', pointerEvents: 'none' }}>
      FPS {fps}
    </div>
  )
}
