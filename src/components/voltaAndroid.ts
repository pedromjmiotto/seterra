import { useEffect, useRef } from 'react'
import { TEXTOS } from '../textos'

// Partida em andamento: sair pede confirmação.
let emAndamento = false
export const podeSair = () => !emAndamento || window.confirm(TEXTOS.confirmarSaida)
export function useAvisarSaida(ativo: boolean) {
  useEffect(() => {
    emAndamento = ativo
    return () => {
      emAndamento = false
    }
  }, [ativo])
}

// Botão voltar do Android (ou do navegador): desfaz a última troca de tela, em vez de fechar o app.
// Cada troca de tela vira uma entrada no histórico do navegador; a pilha guarda como restaurar a tela anterior.
interface Entrada {
  viva: () => boolean
  restaurar: () => void
}

const pilha: Entrada[] = []
let instalado = false

function instalar() {
  if (instalado) return
  instalado = true
  window.addEventListener('popstate', () => {
    if (!podeSair()) {
      history.pushState({ tela: pilha.length }, '')
      return
    }
    // Pula telas que já foram desmontadas; se não sobrar nenhuma, o navegador segue o histórico normalmente.
    while (pilha.length > 0) {
      const e = pilha.pop()!
      if (e.viva()) {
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
    // Volta pelo botão já deixa anterior.current igual à tela restaurada: não gera nova entrada.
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

// Um nível que só abre e fecha (ex.: partida de perguntas): o voltar do Android fecha; se já fechou pela tela, a entrada é ignorada.
export function useVoltaNivel(aberto: boolean, fechar: () => void) {
  const atual = useRef({ aberto, fechar })
  useEffect(() => {
    atual.current = { aberto, fechar }
  })
  useEffect(() => {
    if (!aberto) return
    instalar()
    pilha.push({ viva: () => atual.current.aberto, restaurar: () => atual.current.fechar() })
    history.pushState({ tela: pilha.length }, '')
  }, [aberto])
  useEffect(
    () => () => {
      atual.current = { ...atual.current, aberto: false }
    },
    [],
  )
}
