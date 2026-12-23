import { Component, type ReactNode } from 'react'
import { TEXTOS } from '../textos'

// Um erro numa tela deixava o app inteiro em branco. Recarregar volta ao início, com o progresso guardado.
export class Protecao extends Component<{ children: ReactNode }, { caiu: boolean }> {
  state = { caiu: false }
  static getDerivedStateFromError() {
    return { caiu: true }
  }
  render() {
    if (!this.state.caiu) return this.props.children
    return (
      <main className="app">
        <h1>{TEXTOS.titulo}</h1>
        <button type="button" autoFocus onClick={() => location.reload()}>{TEXTOS.tentarDeNovo}</button>
      </main>
    )
  }
}
