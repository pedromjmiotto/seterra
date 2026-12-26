import { useEffect, useState } from 'react'
import nomesDatas from '../data/nomesDatas.json'
import { PAISES } from '../data/paises'
import { BotaoCompartilhar } from '../components/Compartilhar'
import { chaveDia, completoNoDia, desafioDoDia, lerDiario, registrarDiario, diasFeitos, sequenciaAtual, type ResultadoDiario } from '../game/diario'
import { repetir, type Pergunta } from '../game/perguntas'
import { useVoltaNivel } from '../components/voltaAndroid'
import { Reacao } from '../components/Reacao'
import { Erros } from '../perguntas/Erros'
import { erroDe, Perguntas } from '../perguntas/Perguntas'
import { IDIOMA, TEXTOS } from '../textos'
import { CabecalhoTela } from '../components/Cabecalho'
import { IconeInicio } from '../components/IconesInicio'
import './Diario.css'

// O app fica aberto no celular de um dia para o outro: na volta, a tela é a do dia de hoje.
export function Diario({ onVoltar }: { onVoltar: () => void }) {
  const [dia, setDia] = useState(() => chaveDia())
  return <DesafioDoDia key={dia} dia={dia} onVoltar={onVoltar} conferirDia={() => setDia(chaveDia())} />
}

// Desafio do dia: as mesmas 10 perguntas mistas para todo mundo naquele dia. Uma tentativa por dia.
function DesafioDoDia({ dia, onVoltar, conferirDia }: { dia: string; onVoltar: () => void; conferirDia: () => void }) {
  const LOCALE = ({ pt: 'pt-BR', es: 'es-ES' } as Record<string, string>)[IDIOMA] ?? IDIOMA
  const [resultado, setResultado] = useState<ResultadoDiario | undefined>(() => lerDiario()[dia])
  const [jogando, setJogando] = useState(false)
  // Treino dos erros: rodada à parte, não muda a nota do dia.
  const [treino, setTreino] = useState<Pergunta[] | null>(null)
  const [rodada] = useState(() => desafioDoDia(PAISES, dia))
  const [mesOffset, setMesOffset] = useState(0)
  const [hoje] = useState(() => new Date())

  const terminado = resultado !== undefined && completoNoDia(resultado)
  // Quem começou antes da meia-noite termina o desafio em que estava.
  const parado = !treino && (!jogando || terminado)
  useEffect(() => {
    if (!parado) return
    document.addEventListener('visibilitychange', conferirDia)
    return () => document.removeEventListener('visibilitychange', conferirDia)
  }, [parado, conferirDia])
  // Desafio guardado por versão antiga não traz os erros, ou só parte deles: aí não mostra a lista.
  const erradas = resultado?.erradas?.length === (resultado?.total ?? 0) - (resultado?.acertos ?? 0) ? resultado!.erradas!.map((i) => rodada[i]) : []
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
        aoResposta={(acertos, respondidas, total) => {
          const antes = lerDiario()[dia]
          const errou = acertos === (antes?.acertos ?? 0)
          registrarDiario(dia, { acertos, total, respondidas, erradas: [...(antes?.erradas ?? []), ...(errou ? [respondidas - 1] : [])] })
        }}
        aoFim={(acertos, total) => setResultado(lerDiario()[dia] ?? { acertos, total })}
      />
    )
  }

  // Calendário do mês mostrado: dias feitos ficam verdes, o de hoje tem borda.
  const feitos = lerDiario()
  const sequencia = sequenciaAtual(diasFeitos(), hoje)
  const mes = new Date(hoje.getFullYear(), hoje.getMonth() + mesOffset, 1)
  const dias = new Date(mes.getFullYear(), mes.getMonth() + 1, 0).getDate()
  const celulas: (number | null)[] = [...Array<null>(mes.getDay()).fill(null), ...Array.from({ length: dias }, (_, i) => i + 1)]
  const chaveDe = (d: number) => chaveDia(new Date(mes.getFullYear(), mes.getMonth(), d))
  const estaFeito = (d: number | null) => d !== null && !!feitos[chaveDe(d)] && completoNoDia(feitos[chaveDe(d)])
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
        <p className={sequencia ? 'sequencia' : 'sequencia apagada'}>
          <IconeInicio nome="fogo" />
          {TEXTOS.sequencia(sequencia)}
        </p>
        <div className="calendario">
          <div className="cal-topo">
            <button type="button" onClick={() => setMesOffset(mesOffset - 1)} aria-label={TEXTOS.mesAnterior}>
              ‹
            </button>
            <strong className="cal-mes">{tituloMes}</strong>
            <button type="button" disabled={mesOffset === 0} onClick={() => setMesOffset(mesOffset + 1)} aria-label={TEXTOS.proximoMes}>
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
              const chave = chaveDe(d)
              const feito = estaFeito(d)
              const classe = `cal-dia${feito ? ' feito' : ''}${chave === dia ? ' hoje' : ''}`
              return (
                <span key={chave} className={classe} title={feito ? TEXTOS.diaFeito : undefined}>
                  {d}
                </span>
              )
            })}
          </div>
        </div>
        <p className="cal-data">{TEXTOS.desafioDoDia(diaBr)}</p>
        {resultado && terminado ? (
          <>
            <Reacao parte={resultado.acertos / resultado.total} />
            <p className="cal-data">{TEXTOS.jaFezHoje(resultado.acertos, resultado.total)}</p>
            <BotaoCompartilhar texto={TEXTOS.textoDesafio(diaBr, resultado.acertos, resultado.total)} />
            {erradas.length > 0 && <button type="button" onClick={() => setTreino(repetir(erradas))}>{TEXTOS.treinarErros}</button>}
            <Erros erros={erradas.map(erroDe)} />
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
