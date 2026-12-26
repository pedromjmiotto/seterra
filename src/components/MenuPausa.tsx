import { useContext, useEffect, useRef, useState } from 'react'
import { TEXTOS } from '../textos'
import { Chave } from './Chave'
import { Ajustes, type usePausa } from './usePausa'
import './MenuPausa.css'

// Botão do alto do quiz e a caixa que ele abre. Com o quiz terminado não há o que perder: vira a seta de voltar.
export function MenuPausa({ pausa: { rodando, comecou, pausado, abrir, fechar }, onSair, classe = 'jogo-voltar' }: { pausa: ReturnType<typeof usePausa>; onSair: () => void; classe?: string }) {
  const caixa = useRef<HTMLDialogElement>(null)
  const ajustes = useContext(Ajustes)
  const [vendoAjustes, setVendoAjustes] = useState(false)
  useEffect(() => {
    if (pausado) caixa.current?.showModal()
    else setVendoAjustes(false)
  }, [pausado])
  if (!rodando)
    return (
      <button type="button" className={classe} aria-label={TEXTOS.voltar} onClick={onSair}>
        ←
      </button>
    )
  const mudar = (parte: Partial<NonNullable<typeof ajustes>['config']>) => ajustes!.mudar({ ...ajustes!.config, ...parte })
  return (
    <>
      <button type="button" className={classe} aria-label={TEXTOS.pausa} onClick={abrir}>
        <svg className="icone-pausa" viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="2.8" strokeLinecap="round" aria-hidden="true">
          <path d="M3 5h18M3 12h18M3 19h18" />
        </svg>
      </button>
      {pausado && <dialog ref={caixa} className="menu-pausa" aria-labelledby="titulo-pausa" onClose={fechar}>
        <h2 id="titulo-pausa">{vendoAjustes ? TEXTOS.configuracoes : TEXTOS.pausa}</h2>
        {vendoAjustes && ajustes ? (
          <>
            <Chave rotulo={TEXTOS.efeitoSonoro} marcado={ajustes.config.som} onChange={(som) => mudar({ som })} />
            <Chave rotulo={TEXTOS.vibracao} marcado={ajustes.config.vibracao} onChange={(vibracao) => mudar({ vibracao })} />
            <Chave rotulo={TEXTOS.reduzirMovimento} marcado={ajustes.config.reduzirMovimento} onChange={(reduzirMovimento) => mudar({ reduzirMovimento })} />
            <Chave rotulo={TEXTOS.mapaRealista} marcado={ajustes.config.realista} onChange={(realista) => mudar({ realista })} />
            <Chave rotulo={TEXTOS.mapaEscuro} marcado={ajustes.config.mapaEscuro} onChange={(mapaEscuro) => mudar({ mapaEscuro })} />
            {ajustes.config.fpsLiberado && <Chave rotulo={TEXTOS.mostrarFps} marcado={ajustes.config.mostrarFps} onChange={(mostrarFps) => mudar({ mostrarFps })} />}
            <button type="button" onClick={() => setVendoAjustes(false)}>{TEXTOS.voltar}</button>
          </>
        ) : (
          <>
            <button type="button" className="principal" autoFocus onClick={fechar}>{TEXTOS.voltarAoQuiz}</button>
            {ajustes && <button type="button" onClick={() => setVendoAjustes(true)}>{TEXTOS.configuracoes}</button>}
            <button type="button" className="sair" onClick={onSair}>{TEXTOS.sairDoQuiz}</button>
            {comecou && <p>{TEXTOS.andamentoPerdido}</p>}
          </>
        )}
      </dialog>}
    </>
  )
}
