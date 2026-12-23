import { textoComCores } from '../daltonico'
import { TEXTOS } from '../textos'
import { CabecalhoTela } from '../components/Cabecalho'

// Explica cada parte do jogo fora das telas principais: só é aberta pelo botão "?".
export function Ajuda({ onVoltar }: { onVoltar: () => void }) {
  const t = TEXTOS.ajuda
  return (
    <section className="sobre">
      <CabecalhoTela titulo={t.titulo} onVoltar={onVoltar} />
      <ul>
        {t.itens.map((item) => (
          <li key={item.titulo}>
            <strong>{item.titulo}</strong>: {textoComCores(item.texto)}
          </li>
        ))}
      </ul>
    </section>
  )
}
