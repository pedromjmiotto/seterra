import { IconeInicio, type NomeIcone } from './IconesInicio'
import './Abas.css'

// Seletor no alto da tela: cada aba mostra só o seu pedaço, para não rolar uma lista comprida.
export function Abas<A extends string>({ abas, ativa, onMudar }: { abas: { id: A; nome: string; icone: NomeIcone }[]; ativa: A; onMudar: (id: A) => void }) {
  return (
    <div className="abas" role="group">
      {abas.map(({ id, nome, icone }) => (
        <button key={id} type="button" aria-pressed={id === ativa} onClick={() => { onMudar(id); scrollTo(0, 0) }}>
          <IconeInicio nome={icone} />
          <span>{nome}</span>
        </button>
      ))}
    </div>
  )
}
