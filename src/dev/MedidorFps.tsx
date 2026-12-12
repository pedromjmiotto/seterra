// TEMPORÁRIO: contador de quadros por segundo. Ativado com ?fps na URL. Remover depois dos testes.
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
    return () => cancelAnimationFrame(id)
  }, [])
  return (
    <div style={{ position: 'fixed', top: 4, right: 4, zIndex: 999, padding: '2px 6px', borderRadius: 6, background: 'rgba(0,0,0,0.7)', color: '#fff', font: '600 12px monospace', pointerEvents: 'none' }}>
      FPS {fps}
    </div>
  )
}
