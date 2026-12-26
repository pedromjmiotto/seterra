import { useEffect, useRef } from 'react'

// Partida em andamento: o voltar do Android chama isto (abre ou fecha a pausa) em vez de sair.
let segurar: (() => void) | undefined
export function useAvisarSaida(ativo: boolean, aoVoltar: () => void) {
  const acao = useRef(aoVoltar)
  useEffect(() => {
    acao.current = aoVoltar
  })
  useEffect(() => {
    segurar = ativo ? () => acao.current() : undefined
    return () => {
      segurar = undefined
    }
  }, [ativo])
}

// Botão voltar do Android (ou do navegador): desfaz a última troca de tela, em vez de fechar o app.
// Cada troca de tela vira uma entrada no histórico do navegador; a pilha guarda como restaurar a tela anterior.
interface Entrada {
  viva: () => boolean
  restaurar: () => void
  // Tela para a qual esta entrada volta, e de quem ela é.
  dono?: object
  chave?: string
}

const pilha: Entrada[] = []
let instalado = false
let ignorar = 0
const chaveDe = (t: unknown) => JSON.stringify(t && typeof t === 'object' ? Object.entries(t).sort() : t)

function instalar() {
  if (instalado) return
  instalado = true
  window.addEventListener('popstate', () => {
    if (ignorar > 0) {
      ignorar--
      return
    }
    if (segurar) {
      history.pushState({ tela: pilha.length }, '')
      segurar()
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
    anterior.current = tela
    // Voltou pelo botão da tela para uma que já estava no caminho: encurta o caminho em vez de somar um passo.
    const chave = chaveDe(tela)
    const i = pilha.map((e) => e.dono === anterior && e.chave === chave).lastIndexOf(true)
    if (i >= 0) {
      const passos = pilha.length - i
      pilha.length = i
      ignorar++
      history.go(-passos)
      return
    }
    pilha.push({
      dono: anterior,
      chave: chaveDe(antes),
      viva: () => viva.current,
      restaurar: () => {
        anterior.current = antes
        setTela(antes)
      },
    })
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
