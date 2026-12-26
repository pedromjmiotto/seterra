// Para usar como ref: põe o foco no elemento quando ele aparece, sem rolar a tela.
export const focar = (e: HTMLElement | null) => e?.focus({ preventScroll: true })

// Para janelas por cima da tela: ao fechar, o foco volta ao botão que as abriu.
export function focarEVoltar(e: HTMLElement | null) {
  const antes = document.activeElement as HTMLElement | null
  focar(e)
  return () => focar(antes)
}
