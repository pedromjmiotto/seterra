import { useState } from 'react'
import { PAISES } from '../data/paises'
import { BotaoCompartilhar } from '../components/Compartilhar'
import { chaveDia, desafioDoDia, lerDiario, registrarDiario, type ResultadoDiario } from '../game/diario'
import { Perguntas } from '../perguntas/Perguntas'
import { TEXTOS } from '../textos'
import { CabecalhoTela } from '../components/Cabecalho'

// Desafio do dia: as mesmas 10 perguntas mistas para todo mundo naquele dia. Uma tentativa por dia.
export function Diario({ onVoltar }: { onVoltar: () => void }) {
  const dia = chaveDia()
  const [resultado, setResultado] = useState<ResultadoDiario | undefined>(() => lerDiario()[dia])
  const [jogando, setJogando] = useState(false)
  const [rodada] = useState(() => desafioDoDia(PAISES, dia))

  if (jogando && !resultado) {
    return (
      <Perguntas
        onVoltar={() => setJogando(false)}
        rodadaFixa={rodada}
        aoFim={(acertos, total) => {
          registrarDiario(dia, { acertos, total })
          setResultado({ acertos, total })
        }}
      />
    )
  }

  return (
    <section className="lista-botoes">
      <CabecalhoTela titulo={TEXTOS.desafioDiario} icone="📅" />
      <p>{TEXTOS.desafioDoDia(dia)}</p>
      {resultado ? (
        <>
          <p>{TEXTOS.jaFezHoje(resultado.acertos, resultado.total)}</p>
          <BotaoCompartilhar texto={TEXTOS.textoDesafio(dia, resultado.acertos, resultado.total)} />
        </>
      ) : (
        <button type="button" className="botao-principal" onClick={() => setJogando(true)}>
          {TEXTOS.comecarDesafio}
        </button>
      )}
      <button type="button" onClick={onVoltar}>
        {TEXTOS.voltar}
      </button>
    </section>
  )
}
