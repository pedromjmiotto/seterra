// Folga só com a tela parada: durante um gesto ou uma rolagem, ela nunca passa de um quadro (16 ms).
export const FOLGA_PARADA = 20

// Chama `f` quando a tela para. Preparar um país grande no meio da rolagem parava a lista por 90 ms num celular lento.
// Depois de 4 s de espera, vai na folga que houver. Devolve como cancelar.
export function comTelaParada(f: (prazo: IdleDeadline) => void): () => void {
  if (!window.requestIdleCallback) return () => {}
  const desde = performance.now()
  let id = window.requestIdleCallback(function ver(prazo) {
    if (prazo.timeRemaining() > FOLGA_PARADA || performance.now() - desde > 4000) f(prazo)
    else id = window.requestIdleCallback(ver)
  }, { timeout: 4000 })
  return () => window.cancelIdleCallback(id)
}
