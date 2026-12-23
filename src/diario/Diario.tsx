import { useState } from 'react'
import nomesDatas from '../data/nomesDatas.json'
import { PAISES } from '../data/paises'
import { BotaoCompartilhar } from '../components/Compartilhar'
import { chaveDia, completoNoDia, desafioDoDia, lerDiario, registrarDiario, type ResultadoDiario } from '../game/diario'
import { repetir, type Pergunta } from '../game/perguntas'
import { useVoltaNivel } from '../components/voltaAndroid'
import { Erros, type Erro } from '../perguntas/Erros'
import { Perguntas } from '../perguntas/Perguntas'
import { IDIOMA, TEXTOS } from '../textos'
import { CabecalhoTela } from '../components/Cabecalho'
import './Diario.css'

// Desafio do dia: as mesmas 10 perguntas mistas para todo mundo naquele dia. Uma tentativa por dia.
export function Diario({ onVoltar }: { onVoltar: () => void }) {
  const LOCALE = ({ pt: 'pt-BR', es: 'es-ES' } as Record<string, string>)[IDIOMA] ?? IDIOMA
  const [dia] = useState(() => chaveDia())
  const [resultado, setResultado] = useState<ResultadoDiario | undefined>(() => lerDiario()[dia])
  const [jogando, setJogando] = useState(false)
  // Só logo depois de jogar: o desafio guardado traz apenas o placar.
  const [erros, setErros] = useState<Erro[]>([])
  const [erradas, setErradas] = useState<Pergunta[]>([])
  // Treino dos erros: rodada à parte, não muda a nota do dia.
  const [treino, setTreino] = useState<Pergunta[] | null>(null)
  const [rodada] = useState(() => desafioDoDia(PAISES, dia))
  const [mesOffset, setMesOffset] = useState(0)
  const [hoje] = useState(() => new Date())

  const terminado = resultado !== undefined && completoNoDia(resultado)
  // Relê o que já foi respondido: "Continuar" retoma na pergunta certa.
  const parar = () => {
    setJogando(false)
    setResultado(lerDiario()[dia])
  }
  useVoltaNivel(jogando && !terminado, parar)
  useVoltaNivel(treino !== null, () => setTreino(null))

  if (treino) return <Perguntas onVoltar={() => setTreino(null)} rodadaFixa={treino} />

  if (jogando && !terminado) {
    return (
      <Perguntas
        onVoltar={parar}
        rodadaFixa={rodada}
        inicio={resultado && { i: resultado.respondidas ?? 0, acertos: resultado.acertos }}
        aoResposta={(acertos, respondidas, total) => registrarDiario(dia, { acertos, total, respondidas })}
        aoFim={(acertos, total, errados, perguntas) => {
          setResultado({ acertos, total })
          setErros(errados)
          setErradas(perguntas)
        }}
      />
    )
  }

  // Calendário do mês mostrado: dias feitos ficam verdes, o de hoje tem borda.
  const feitos = lerDiario()
  const mes = new Date(hoje.getFullYear(), hoje.getMonth() + mesOffset, 1)
  const dias = new Date(mes.getFullYear(), mes.getMonth() + 1, 0).getDate()
  const celulas: (number | null)[] = [...Array<null>(mes.getDay()).fill(null), ...Array.from({ length: dias }, (_, i) => i + 1)]
  // Idiomas que o navegador não traz: nomes do CLDR guardados no projeto.
  const nomes = (nomesDatas as Record<string, { dias: string[]; meses: string[] }>)[IDIOMA]
  const semana = nomes?.dias ?? Array.from({ length: 7 }, (_, i) => new Date(2026, 0, 4 + i).toLocaleDateString(LOCALE, { weekday: 'short' }))
  const nomeMes = nomes?.meses[mes.getMonth()] ?? mes.toLocaleDateString(LOCALE, { month: 'long' })
  const tituloMes = `${nomeMes.charAt(0).toUpperCase()}${nomeMes.slice(1)} ${mes.getFullYear()}`
  // Data no formato dia/mês/ano (AAAA-MM-DD vira DD/MM/AAAA).
  const diaBr = `${dia.slice(8, 10)}/${dia.slice(5, 7)}/${dia.slice(0, 4)}`

  return (
    <>
      <CabecalhoTela titulo={TEXTOS.desafioDiario} onVoltar={onVoltar} />
      <section className="lista-botoes diario">
        <div className="calendario">
          <div className="cal-topo">
            <button type="button" onClick={() => setMesOffset(mesOffset - 1)} aria-label={TEXTOS.mesAnterior}>
              ‹
            </button>
            <strong className="cal-mes">{tituloMes}</strong>
            <button type="button" onClick={() => setMesOffset(mesOffset + 1)} aria-label={TEXTOS.proximoMes}>
              ›
            </button>
          </div>
          <div className="cal-grade">
            {semana.map((s) => (
              <span key={s} className={s.length > 5 ? 'cal-dia-semana longo' : 'cal-dia-semana'}>
                {s}
              </span>
            ))}
            {celulas.map((d, i) => {
              if (d === null) return <span key={`v${i}`} />
              const chave = chaveDia(new Date(mes.getFullYear(), mes.getMonth(), d))
              const feito = feitos[chave] && completoNoDia(feitos[chave])
              const classe = `cal-dia${feito ? ' feito' : ''}${chave === dia ? ' hoje' : ''}`
              return (
                <span key={chave} className={classe} title={feito ? TEXTOS.diaFeito : undefined}>
                  {d}
                </span>
              )
            })}
          </div>
          <p className="cal-legenda">
            <span className="cal-marca" aria-hidden="true">✓</span>
            {TEXTOS.diaFeito}
          </p>
        </div>
        <p>{TEXTOS.desafioDoDia(diaBr)}</p>
        {resultado && terminado ? (
          <>
            <p>{TEXTOS.jaFezHoje(resultado.acertos, resultado.total)}</p>
            <BotaoCompartilhar texto={TEXTOS.textoDesafio(diaBr, resultado.acertos, resultado.total)} />
            {erros.length > 0 && <button type="button" onClick={() => setTreino(repetir(erradas))}>{TEXTOS.treinarErros}</button>}
            <Erros erros={erros} />
          </>
        ) : (
          <button type="button" className="botao-principal" onClick={() => setJogando(true)}>
            {resultado ? TEXTOS.continuarDesafio : TEXTOS.comecarDesafio}
          </button>
        )}
      </section>
    </>
  )
}
