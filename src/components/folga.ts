// Folga só com a tela parada: durante um gesto ou uma rolagem, ela nunca passa de um quadro (16 ms).
export const FOLGA_PARADA = 20

// Sem esperar a tela parar: um pedaço de uns 15 ms por quadro, para o que a pessoa já pediu. Com o medidor de FPS ligado, a folga nunca vinha.
export function umPorQuadro(f: (prazo: Pick<IdleDeadline, 'timeRemaining'>) => void): () => void {
  let timer = 0
  const quadro = requestAnimationFrame(() => {
    timer = window.setTimeout(() => {
      const fim = performance.now() + FOLGA_PARADA + 15
      f({ timeRemaining: () => Math.max(0, fim - performance.now()) })
    })
  })
  return () => { cancelAnimationFrame(quadro); clearTimeout(timer) }
}

// Roda uma conta longa em pedaços de uns 8 ms, para o navegador desenhar entre eles.
export async function emFatias<T>(passos: Generator<void, T>): Promise<T> {
  for (;;) {
    const fim = performance.now() + 8
    let passo = passos.next()
    while (!passo.done && performance.now() < fim) passo = passos.next()
    if (passo.done) return passo.value
    await new Promise((r) => setTimeout(r))
  }
}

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
