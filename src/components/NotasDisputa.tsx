import DISPUTAS from '../data/disputas.json'
import { IDIOMA } from '../textos'

// Notas dos territórios em disputa em que o país aparece, no idioma atual.
export function NotasDisputa({ alpha2 }: { alpha2: string }) {
  return (
    <>
      {DISPUTAS.filter((d) => d.paises.includes(alpha2)).map((d) => (
        <p key={d.nome} className="ficha-disputa">
          <strong>{IDIOMA === 'en' ? d.nomeEn : IDIOMA === 'es' ? d.nomeEs : d.nome}.</strong> {IDIOMA === 'en' ? d.notaEn : IDIOMA === 'es' ? d.notaEs : d.nota}
        </p>
      ))}
    </>
  )
}
