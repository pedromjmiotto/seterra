// Compartilhar um resultado em texto: Web Share API quando existe; senão copia para a área de transferência.
import { TEXTOS } from '../textos'

// Devolve a mensagem a mostrar ao usuário ('' quando não há nada a mostrar).
export async function compartilhar(texto: string): Promise<string> {
  try {
    if (typeof navigator.share === 'function') {
      await navigator.share({ text: texto })
      return ''
    }
    await navigator.clipboard.writeText(texto)
    return TEXTOS.resultadoCopiado
  } catch (e) {
    // Usuário fechou a janela de compartilhar: não é erro.
    if (e instanceof Error && e.name === 'AbortError') return ''
    return TEXTOS.compartilhamentoIndisponivel
  }
}
