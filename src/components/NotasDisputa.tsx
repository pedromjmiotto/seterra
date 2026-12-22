import DISPUTAS from '../data/disputas.json'
import { IDIOMA } from '../textos'

// Campo da disputa no idioma atual (ex.: nomeFr, notaDe); sem ele, cai no inglês e no português.
export function campoDisputa(d: object, campo: 'nome' | 'nota'): string {
  const sufixo = IDIOMA === 'pt' ? '' : IDIOMA.charAt(0).toUpperCase() + IDIOMA.slice(1)
  const v = d as Record<string, string>
  return v[campo + sufixo] ?? v[campo + 'En'] ?? v[campo]
}

// Notas dos territórios em disputa em que algum dos países aparece, no idioma atual.
export function NotasDisputa({ paises }: { paises: string[] }) {
  return (
    <>
      {DISPUTAS.filter((d) => d.paises.some((a) => paises.includes(a))).map((d) => (
        <p key={d.nome} className="ficha-disputa">
          <strong>{campoDisputa(d, 'nome')}.</strong> {campoDisputa(d, 'nota')}
        </p>
      ))}
    </>
  )
}
