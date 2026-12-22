// Para usar como ref: põe o foco no elemento quando ele aparece, sem rolar a tela.
export const focar = (e: HTMLElement | null) => e?.focus({ preventScroll: true })
