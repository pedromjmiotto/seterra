import { useState } from 'react'
import { focar } from '../components/focar'
import { GeoMap, type EstadoRegiao } from '../components/GeoMap'
import { IconeInicio } from '../components/IconesInicio'
import { useVoltaAndroid } from '../components/voltaAndroid'
import type { Item } from '../data/geo'
import { QUIZZES_MUNDO } from '../data/quizzesMundo'
import { textoComCores } from '../daltonico'
import { tocar } from '../game/som'
import { IDIOMAS, NOMES_IDIOMAS, type Idioma } from '../i18n/idiomas'
import { TEXTOS } from '../textos'
import { PrimeiroNome } from './Usuarios'

const ALVO = 'BR'
const PASSOS = 4

// Um país para achar no mapa de verdade: ensina o toque e a cor do acerto.
function Experimente({ paises, onAcerto }: { paises: Item[]; onAcerto: () => void }) {
  const [mapa] = useState(() => {
    const { itens } = QUIZZES_MUNDO.find((q) => q.id === 'sub:América do Sul')!
    const doSul = (f: Item) => itens.includes(f.id)
    return { features: paises.filter(doSul), contexto: paises.filter((f) => !doSul(f)) }
  })
  const [tocado, setTocado] = useState<string>()
  const acertou = tocado === ALVO
  const estados: Record<string, EstadoRegiao> = tocado ? { [tocado]: acertou ? 'correto' : 'errado' } : {}
  const clicar = (id: string) => {
    if (acertou) return
    setTocado(id)
    tocar(id === ALVO ? 'acerto' : 'erro')
    if (id === ALVO) onAcerto()
  }
  return (
    <>
      <div className="boas-vindas-mapa">
        <GeoMap {...mapa} telaCheia enquadramento="pais" estados={estados} mostrarErro={acertou ? undefined : tocado} onClique={clicar} />
      </div>
      <p role="status" className={acertou ? 'perg-msg certo' : undefined}>{acertou ? `✓ ${TEXTOS.certo}` : textoComCores(TEXTOS.ajuda.itens[3].texto)}</p>
    </>
  )
}

// Primeira abertura: idioma, um toque no mapa, o que o app tem e, no fim, o nome de quem joga.
export function BoasVindas({ idioma, onIdioma, paises, onFeito }: { idioma: Idioma; onIdioma: (i: Idioma) => void; paises?: Item[]; onFeito: () => void }) {
  const [passo, setPasso] = useState(0)
  const [acertou, setAcertou] = useState(false)
  useVoltaAndroid(passo, setPasso)
  const t = TEXTOS.boasVindas
  if (passo === PASSOS - 1) return <PrimeiroNome onFeito={onFeito} />
  const alvo = paises?.find((f) => f.id === ALVO)
  return (
    <section className="boas-vindas">
      {passo === 0 && (
        <>
          <img src={`${import.meta.env.BASE_URL}icon-192.png`} alt="" width="112" height="112" />
          <h1>{t.titulo}</h1>
          <p>{t.sobre}</p>
          <label className="ajuste">
            <span className="ajuste-rotulo">{TEXTOS.idioma}</span>
            <select className="ajuste-valor" value={idioma} onChange={(e) => onIdioma(e.target.value as Idioma)}>
              {IDIOMAS.map((i) => <option key={i} value={i}>{NOMES_IDIOMAS[i]}</option>)}
            </select>
          </label>
        </>
      )}
      {passo === 1 && (
        <>
          <h1 ref={focar} tabIndex={-1}>{alvo ? t.toque(alvo.properties.name) : TEXTOS.carregando}</h1>
          {alvo && <Experimente paises={paises!} onAcerto={() => setAcertou(true)} />}
        </>
      )}
      {passo === 2 && (
        <>
          <h1 ref={focar} tabIndex={-1}>{t.oQueTem}</h1>
          <ul>
            {([['comecar', TEXTOS.comecar, TEXTOS.descComecar], ['treino', TEXTOS.modoTreino, TEXTOS.descTreino], ['estudo', TEXTOS.modoEstudo, TEXTOS.descEstudo], ['diario', TEXTOS.desafioDiario, TEXTOS.descDiario]] as const).map(([icone, nome, descricao]) => (
              <li key={icone}>
                <IconeInicio nome={icone} />
                <span><strong>{nome}</strong><small>{descricao}</small></span>
              </li>
            ))}
          </ul>
        </>
      )}
      <div className="boas-vindas-pe">
        <button type="button" className={passo !== 1 || acertou ? 'botao-principal' : ''} onClick={() => setPasso(passo + 1)}>{t.continuar}</button>
        {passo < 2 && <button type="button" className="boas-vindas-pular" onClick={() => setPasso(PASSOS - 1)}>{t.pular}</button>}
      </div>
    </section>
  )
}
