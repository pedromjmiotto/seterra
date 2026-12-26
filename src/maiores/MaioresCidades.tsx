import { useMemo, useState } from 'react'
import { CabecalhoTela } from '../components/Cabecalho'
import type { Ponto } from '../components/GeoMap'
import { IconeInicio } from '../components/IconesInicio'
import { ListaItens } from '../components/ListaItens'
import { useVoltaAndroid } from '../components/voltaAndroid'
import type { Item } from '../data/geo'
import CIDADES from '../data/maioresCidades.json'
import { progressoTexto } from '../dominio/progressoTexto'
import { aliasesCidades, fracao, lerProgresso, medalha, registrarProgresso } from '../game/dominio'
import { ClickGame } from '../game/ClickGame'
import { registrarPartida } from '../game/estatisticas'
import type { Modo } from '../game/recordes'
import { TypeGame } from '../game/TypeGame'
import { IDIOMA, TEXTOS } from '../textos'

// Quantas cidades a pessoa escolhe: as primeiras da lista da ONU, que já vem em ordem de população.
export const QUANTAS = [25, 50, 75, 100]
export const ID_MAIORES = 'cidades:mundo'
const SEM_ITENS: Item[] = []

type Nomes = { en: string } & Partial<Record<typeof IDIOMA, string>>
const nomeDe = (c: { nomes: object }) => (c.nomes as Nomes)[IDIOMA] ?? (c.nomes as Nomes).en
const PONTOS: Ponto[] = CIDADES.map((c) => ({ id: c.id, nome: nomeDe(c), lon: c.lon, lat: c.lat }))
// No digitar vale o nome em qualquer idioma do jogo ("New York" para "Nova Iorque") e estas grafias comuns.
const GRAFIAS: Record<string, string[]> = { 5128581: ['Nova York'], 1273294: ['Delhi', 'Deli', 'Nova Délhi'] }
export const aliasesDe = (n: number) => aliasesCidades(PONTOS.slice(0, n).map((p, i) => ({ ...p, outros: [...Object.values(CIDADES[i].nomes), ...(GRAFIAS[p.id] ?? [])] })))

// O traço da fronteira riscava a emenda do mapa no meio da Antártida: ela vai só com o preenchimento.
const semEmenda = (paises: Item[]) => paises.map((f) => (f.id === 'AQ' ? { ...f, vao: true } : f))

type Tela = { t: 'niveis' } | { t: 'modo'; quantas: number } | { t: 'jogo'; quantas: number; modo: Modo }

// As 25, 50, 75 ou 100 maiores cidades do mundo, no mapa inteiro.
export function MaioresCidades({ paises, onVoltar }: { paises: Item[]; onVoltar: () => void }) {
  const [tela, setTela] = useState<Tela>({ t: 'niveis' })
  useVoltaAndroid(tela, setTela)
  const quantas = tela.t === 'niveis' ? QUANTAS[0] : tela.quantas
  // Guardado: uma lista nova a cada desenho faria o mapa ser calculado de novo.
  const mapa = useMemo(() => ({ features: SEM_ITENS, enquadramento: 'mundo' as const, contexto: semEmenda(paises), pontos: PONTOS.slice(0, quantas) }), [paises, quantas])
  const icone = <IconeInicio nome="marcador" />

  if (tela.t === 'niveis')
    return (
      <section className="dominio">
        <CabecalhoTela favorito={ID_MAIORES} titulo={TEXTOS.maioresCidades} icone={icone} onVoltar={onVoltar} />
        <div className="lista-botoes">
          {QUANTAS.map((n) => (
            <button key={n} type="button" onClick={() => setTela({ t: 'modo', quantas: n })}>
              {TEXTOS.nivelCidades(n)} <small className="nivel-progresso">{progressoTexto(ID_MAIORES, n)} {medalha(fracao(lerProgresso(ID_MAIORES, n) ?? { acertos: 0, total: 0 }))}</small>
            </button>
          ))}
        </div>
        <p className="dominio-rodape">{TEXTOS.fonteMaiores}</p>
      </section>
    )

  const titulo = `${TEXTOS.maioresCidades} · ${TEXTOS.nivelCidades(quantas)}`
  if (tela.t === 'modo')
    return (
      <section className="dominio">
        <CabecalhoTela titulo={titulo} icone={icone} onVoltar={() => setTela({ t: 'niveis' })} />
        <ListaItens nomes={mapa.pontos.map((p) => p.nome)} />
        <p>{TEXTOS.escolhaModo}</p>
        <div className="lista-botoes">
          <button type="button" onClick={() => setTela({ t: 'jogo', quantas, modo: 'clicar' })}>
            {TEXTOS.modoClicar}
          </button>
          <button type="button" onClick={() => setTela({ t: 'jogo', quantas, modo: 'digitar' })}>
            {TEXTOS.modoDigitar}
          </button>
        </div>
        <p className="dominio-rodape">{TEXTOS.fonteMaiores}</p>
      </section>
    )

  const { modo } = tela
  const aoFim = (tempoMs: number, acertos: number, completo: boolean, valeTempo = true, depois = 0) => {
    registrarProgresso(ID_MAIORES, quantas, { acertos, depois, total: quantas, tempoMs, completo: completo && valeTempo })
    registrarPartida(ID_MAIORES, modo, { tempoMs, acertos, total: quantas, completo, valeTempo })
  }
  const jogo = { onSair: () => setTela({ t: 'modo', quantas }), tituloQuiz: titulo, ...mapa, onFim: aoFim }
  return <div className="jogo-tela">{modo === 'clicar' ? <ClickGame {...jogo} /> : <TypeGame {...jogo} aliases={aliasesDe(quantas)} />}</div>
}
