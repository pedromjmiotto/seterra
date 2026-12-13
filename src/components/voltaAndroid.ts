import { useEffect, useRef } from 'react'

// Botão voltar do Android (ou do navegador): desfaz a última troca de tela, em vez de fechar o app.
// Cada troca de tela vira uma entrada no histórico do navegador; a pilha guarda como restaurar a tela anterior.
interface Entrada {
  viva: () => boolean
  restaurar: () => void
}

const pilha: Entrada[] = []
// Marca que a próxima troca de tela veio do botão voltar (não deve gerar nova entrada).
let ignorar = false
let instalado = false

function instalar() {
  if (instalado) return
  instalado = true
  window.addEventListener('popstate', () => {
    // Pula telas que já foram desmontadas; se não sobrar nenhuma, o navegador segue o histórico normalmente.
    while (pilha.length > 0) {
      const e = pilha.pop()!
      if (e.viva()) {
        ignorar = true
        e.restaurar()
        return
      }
    }
  })
}

export function useVoltaAndroid<T>(tela: T, setTela: (t: T) => void) {
  const anterior = useRef(tela)
  const viva = useRef(true)

  useEffect(() => {
    instalar()
    viva.current = true
    return () => {
      viva.current = false
    }
  }, [])

  useEffect(() => {
    if (ignorar) {
      ignorar = false
      anterior.current = tela
      return
    }
    if (Object.is(anterior.current, tela)) return
    const antes = anterior.current
    pilha.push({
      viva: () => viva.current,
      restaurar: () => {
        anterior.current = antes
        setTela(antes)
      },
    })
    anterior.current = tela
    history.pushState({ tela: pilha.length }, '')
  }, [tela])
}
