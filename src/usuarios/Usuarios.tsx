import { useState } from 'react'
import { adicionarUsuario, lerHistorico, nomeValido, trocarUsuario, type Usuarios, MAX_HISTORICO, MAX_USUARIOS } from '../game/usuarios'
import { porcento } from '../game/dominio'
import { formatarTempo } from '../game/tempo'
import { CabecalhoTela } from '../components/Cabecalho'
import { IDIOMA, TEXTOS } from '../textos'
import './Usuarios.css'

// Primeira abertura: pede o nome de quem vai jogar. Sem nome, não entra no app.
export function PrimeiroNome({ onFeito }: { onFeito: () => void }) {
  const [nome, setNome] = useState('')
  const [erro, setErro] = useState('')
  const salvar = () => {
    if (!nomeValido(nome)) return setErro(TEXTOS.nomeInvalido)
    if (!adicionarUsuario(nome)) return setErro(TEXTOS.nomeRepetido)
    onFeito()
  }
  return (
    <section className="primeiro-nome">
      <h1>{TEXTOS.qualNome}</h1>
      <p>{TEXTOS.nomeDica}</p>
      <form onSubmit={(e) => { e.preventDefault(); salvar() }}>
        <input type="text" maxLength={30} value={nome} autoFocus onChange={(e) => { setNome(e.target.value); setErro('') }} aria-label={TEXTOS.qualNome} />
        {erro && <p role="alert" className="erro-nome">{erro}</p>}
        <button type="submit" className="botao-principal">{TEXTOS.salvar}</button>
      </form>
    </section>
  )
}

// Configurações → Usuários: troca quem está jogando e adiciona até 5 pessoas.
export function TelaUsuarios({ usuarios, onMudar, onVoltar }: { usuarios: Usuarios; onMudar: () => void; onVoltar: () => void }) {
  const [nome, setNome] = useState('')
  const [erro, setErro] = useState('')
  const cheio = usuarios.lista.length >= MAX_USUARIOS
  const adicionar = () => {
    if (!nomeValido(nome)) return setErro(TEXTOS.nomeInvalido)
    if (!adicionarUsuario(nome)) return setErro(TEXTOS.nomeRepetido)
    setNome('')
    setErro('')
    onMudar()
  }
  return (
    <>
      <CabecalhoTela titulo={TEXTOS.usuarios} onVoltar={onVoltar} />
      <div className="lista-botoes lista-usuarios">
        {usuarios.lista.map((n, i) => (
          <button key={n} type="button" aria-pressed={i === usuarios.atual} className={i === usuarios.atual ? 'ativo' : ''} onClick={() => { trocarUsuario(i); onMudar() }}>
            {n}
            {i === usuarios.atual && <small> — {TEXTOS.jogandoAgora}</small>}
          </button>
        ))}
      </div>
      {cheio ? (
        <p>{TEXTOS.limiteUsuarios}</p>
      ) : (
        <form className="adicionar-usuario" onSubmit={(e) => { e.preventDefault(); adicionar() }}>
          <input type="text" maxLength={30} value={nome} placeholder={TEXTOS.adicionarUsuario} aria-label={TEXTOS.adicionarUsuario} onChange={(e) => { setNome(e.target.value); setErro('') }} />
          <button type="submit">{TEXTOS.adicionarUsuario}</button>
          {erro && <p role="alert" className="erro-nome">{erro}</p>}
        </form>
      )}
    </>
  )
}

const MODOS_HISTORICO = ['clicar', 'digitar', 'relogio'] as const
type ModoHistorico = (typeof MODOS_HISTORICO)[number]

// Os 10 melhores resultados do quiz aberto (mais acerto; depois, menos tempo), com o nome de quem jogou. O filtro mostra só uma pessoa.
// modoFixo: quando a tela de modo já escolheu um, o histórico segue essa escolha e some o seletor próprio.
export function Historico({ quizId, dificuldade, usuarios, modoFixo }: { quizId: string; dificuldade: string; usuarios: Usuarios; modoFixo?: ModoHistorico }) {
  const [modoLocal, setModo] = useState<ModoHistorico>('clicar')
  const modo = modoFixo ?? modoLocal
  const [quem, setQuem] = useState('')
  const lista = lerHistorico(quizId, modo, dificuldade).filter((r) => !quem || r.usuario === quem).slice(0, MAX_HISTORICO)
  const texto = (valor: number) => (modo === 'relogio' ? String(valor) : formatarTempo(valor))
  return (
    <section className="historico">
      <h2>{TEXTOS.melhoresResultados}</h2>
      {!modoFixo && <div className="lista-botoes">
        {MODOS_HISTORICO.map((m) => (
          <button key={m} type="button" aria-pressed={m === modo} className={m === modo ? 'ativo' : ''} onClick={() => setModo(m)}>
            {TEXTOS.modoHistorico[m]}
          </button>
        ))}
      </div>}
      {usuarios.lista.length > 1 && (
        <div className="lista-botoes">
          <button type="button" aria-pressed={!quem} className={!quem ? 'ativo' : ''} onClick={() => setQuem('')}>{TEXTOS.todos}</button>
          {usuarios.lista.map((n) => (
            <button key={n} type="button" aria-pressed={quem === n} className={quem === n ? 'ativo' : ''} onClick={() => setQuem(n)}>{n}</button>
          ))}
        </div>
      )}
      {lista.length === 0 ? (
        <p>{TEXTOS.semHistorico}</p>
      ) : (
        <ol>
          {lista.map((r) => (
            <li key={r.data}>
              <strong>{r.fracao === undefined ? texto(r.valor) : porcento(r.fracao)}</strong>{r.fracao !== undefined && ` · ${texto(r.valor)}`} · {r.usuario || TEXTOS.semNome} · <small>{new Date(r.data).toLocaleDateString(IDIOMA)}</small>
            </li>
          ))}
        </ol>
      )}
    </section>
  )
}
