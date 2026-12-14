import { TEXTOS } from '../textos'

export function ApagarDados({ nome, onApagar }: { nome: string; onApagar: () => void }) {
  return (
    <>
      <button type="button" className="lixeira" aria-label={TEXTOS.reiniciarPais} title={TEXTOS.reiniciarPais} onClick={(e) => (e.currentTarget.nextElementSibling as HTMLDialogElement).showModal()}>
        <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
          <path d="M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13M10 11v5M14 11v5" />
        </svg>
      </button>
      <dialog className="apagar-dados">
        <h3>{TEXTOS.apagarTitulo}</h3>
        <p>{TEXTOS.reiniciarPaisConfirma(nome)}</p>
        <form method="dialog">
          <button type="submit" className="apagar" onClick={onApagar}>
            {TEXTOS.apagar}
          </button>
          <button type="submit" autoFocus>
            {TEXTOS.sair}
          </button>
        </form>
      </dialog>
    </>
  )
}
