import { lazy, useState, type ComponentType } from 'react'

// Tela pesada, carregada só quando precisa. Com o lazy sozinho, o React mostra "Carregando" e segura a troca por 300 ms,
// mesmo com a tela já baixada. Aqui, se "trazer" já terminou, ela aparece na hora do toque.
export function telaAdiada<P extends object>(carregar: () => Promise<ComponentType<P>>) {
  let pronta: ComponentType<P> | undefined
  const trazer = () => carregar().then((C) => (pronta = C))
  const Espera = lazy(() => trazer().then((C) => ({ default: C }))) as unknown as ComponentType<P>
  function Tela(props: P) {
    // Escolhida uma vez: trocar no meio do uso montaria a tela de novo e perderia a partida.
    const [C] = useState<ComponentType<P>>(() => pronta ?? Espera)
    return <C {...props} />
  }
  return Object.assign(Tela, { trazer })
}
