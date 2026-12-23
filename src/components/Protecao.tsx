import { Component, type ReactNode } from 'react'
import { TEXTOS } from '../textos'

// Um erro numa tela deixava o app inteiro em branco. Recarregar volta ao início, com o progresso guardado.
export class Protecao extends Component<{ children: ReactNode }, { erro: string | null }> {
  state = { erro: null }
  static getDerivedStateFromError(erro: unknown) {
    return { erro: String(erro) }
  }
  render() {
    if (this.state.erro === null) return this.props.children
    return (
      <main className="app">
        <h1>{TEXTOS.titulo}</h1>
        <button type="button" autoFocus onClick={() => location.reload()}>{TEXTOS.tentarDeNovo}</button>
        {/* Mensagem do navegador, em inglês: serve para o jogador relatar o que houve. */}
        <p lang="en" style={{ overflowWrap: 'anywhere' }}>{this.state.erro}</p>
      </main>
    )
  }
}
