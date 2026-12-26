// @vitest-environment jsdom
// Abre cada modo e joga uma rodada. O mapa vira botões: o jsdom não desenha SVG nem faz zoom.
import { act } from 'react'
import { createRoot, type Root } from 'react-dom/client'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { TOTAL_QUIZZES } from './game/catalogo'
import App from './App'
import { relerGuardada } from './game/guardada'
import { Protecao } from './components/Protecao'

vi.mock('./components/GeoMap', () => ({
  adiantarMapa: () => () => {},
  adiantarMapas: () => () => {},
  adiantarPaises: () => () => {},
  ComMapaPronto: ({ children }: { children: unknown }) => children,
  GeoMap: ({ features, pontos = [], onClique, onDuplo }: { features: { id: string; properties: { name: string } }[]; pontos?: { id: string; nome: string }[]; onClique?: (id: string) => void; onDuplo?: () => void }) => (
    <div className="mapa-falso" onDoubleClick={onDuplo}>
      {[...features.map((f) => [f.id, f.properties.name]), ...pontos.map((p) => [p.id, p.nome])].map(([id, nome]) => (
        <button key={id} type="button" onClick={() => onClique?.(id)}>
          {nome}
        </button>
      ))}
    </div>
  ),
}))

Object.assign(globalThis, { IS_REACT_ACT_ENVIRONMENT: true })
// O jsdom não tem o showModal.
HTMLDialogElement.prototype.showModal = function () { this.open = true }

let raiz: Root
let tela: HTMLElement

beforeEach(async () => {
  localStorage.clear()
  // Usuário já cadastrado: os testes começam depois da primeira abertura.
  localStorage.setItem('seterra:usuarios', JSON.stringify({ lista: ['Teste'], atual: 0 }))
  tela = document.body.appendChild(document.createElement('div'))
  raiz = createRoot(tela)
  await act(async () => raiz.render(<App />))
})

afterEach(async () => {
  await act(async () => raiz.unmount())
  tela.remove()
})

// O app lê as Configurações ao abrir: ativa o modo complexo e abre o app de novo.
async function ativarComplexo() {
  await act(async () => raiz.unmount())
  localStorage.setItem('seterra:config', JSON.stringify({ modoComplexo: true }))
  raiz = createRoot(tela)
  await act(async () => raiz.render(<App />))
}

const botao = (texto: string) => [...tela.querySelectorAll('button')].find((b) => b.textContent?.includes(texto))

// Telas e dados carregam sob demanda: espera o botão aparecer.
async function tocar(texto: string) {
  await vi.waitFor(async () => {
    await act(async () => {})
    expect(botao(texto), texto).toBeTruthy()
  }, 10_000)
  await act(async () => botao(texto)!.click())
}

async function ver(texto: string) {
  await vi.waitFor(async () => {
    await act(async () => {})
    expect(tela.textContent).toContain(texto)
  }, 10_000)
}

// A lista entra em pedaços, e o mapa falso também escreve os nomes: espera o botão da lista.
async function naLista(texto: string) {
  const achar = () => [...tela.querySelectorAll<HTMLButtonElement>('.grade-paises button')].find((b) => b.textContent!.includes(texto))!
  await vi.waitFor(async () => {
    await act(async () => {})
    expect(achar(), texto).toBeTruthy()
  }, 10_000)
  return achar()
}

describe('telas', { timeout: 30_000 }, () => {
  it('joga um quiz de mapa até o fim', async () => {
    await ativarComplexo()
    for (const t of ['Modo treino', 'Mapas', 'Estados', 'Domínio América', 'Estados Unidos', 'Quiz dos estados · Clicar']) await tocar(t)
    await ver('0/50')
    for (let i = 0; i < 50; i++) {
      const alvo = tela.querySelector('.clicar-alvo')!.firstChild!.textContent
      const b = [...tela.querySelectorAll<HTMLButtonElement>('.mapa-falso button')].find((x) => x.textContent === alvo)!
      await act(async () => b.click())
    }
    await ver('Fim de jogo')
    await ver('Erros: 0')
  })

  it('o erro que era o começo de um toque duplo (zoom) é desfeito', async () => {
    await ativarComplexo()
    for (const t of ['Modo treino', 'Mapas', 'Estados', 'Domínio América', 'Estados Unidos', 'Quiz dos estados · Clicar']) await tocar(t)
    await ver('Erros: 0')
    const alvo = tela.querySelector('.clicar-alvo')!.firstChild!.textContent
    const errado = [...tela.querySelectorAll<HTMLButtonElement>('.mapa-falso button')].find((x) => x.textContent !== alvo)!
    await act(async () => errado.click())
    await ver('Erros: 1')
    await act(async () => errado.dispatchEvent(new MouseEvent('dblclick', { bubbles: true })))
    await ver('Erros: 0')
    expect(tela.querySelector('.clicar-alvo')!.firstChild!.textContent).toBe(alvo)
  })

  it('faz o desafio do dia', async () => {
    for (const t of ['Desafio diário', 'Começar desafio']) await tocar(t)
    for (let i = 0; i < 10; i++) {
      const escolha = tela.querySelector<HTMLButtonElement>('.perg-opcoes button')
      // Pelo teclado: a tecla 1 escolhe a primeira opção.
      if (escolha) await act(async () => window.dispatchEvent(new KeyboardEvent('keydown', { key: '1' })))
      else await tocar('Desistir')
      await tocar('Próxima')
    }
    await ver('Você já fez hoje')
  })

  it('abre o estudo até a lista de países', async () => {
    for (const t of ['Modo estudo', 'América', 'América do Sul']) await tocar(t)
    await ver('Brasil')
    expect(botao('Pistas')).toBeUndefined()
    expect(botao('Curiosidades')).toBeTruthy()
  })

  it('na ficha do país, o voltar do Android e o Esc fecham só a ficha, e o foco volta ao cartão', async () => {
    for (const t of ['Modo estudo', 'Oceania', 'Micronésia']) await tocar(t)
    const cartao = await vi.waitFor(async () => {
      await act(async () => {})
      const c = [...tela.querySelectorAll<HTMLButtonElement>('.estudo-cartao-pais')].find((b) => b.textContent!.includes('Kiribati'))
      expect(c).toBeTruthy()
      return c!
    })
    // Sem nome na fonte, a sigla da moeda não aparece.
    expect(cartao.textContent).toContain('Moeda: Dólar australiano ($)')
    expect(cartao.textContent).not.toContain('KID')
    const ficha = () => tela.querySelector('.ficha-caixa')
    for (const fechar of [new PopStateEvent('popstate'), new KeyboardEvent('keydown', { key: 'Escape' })]) {
      cartao.focus()
      await act(async () => cartao.click())
      expect(document.activeElement).toBe(ficha()!.querySelector('.ficha-fechar'))
      await act(async () => window.dispatchEvent(fechar))
      expect(ficha()).toBeNull()
      expect(cartao.isConnected).toBe(true)
      expect(document.activeElement).toBe(cartao)
    }
  })

  it('mostra os quizzes de mapa na ordem pedida', async () => {
    await ativarComplexo()
    for (const t of ['Modo treino', 'Mapas']) await tocar(t)
    const nomes = [...tela.querySelectorAll('.lista-botoes button')].map((b) => b.lastChild!.textContent)
    expect(nomes).toEqual(['Mundo inteiro', 'Américas', 'Europa', 'África', 'Ásia', 'Oceania', 'Maiores cidades do mundo'])
    // As Américas em dois quizzes ficam dentro de Américas, e voltar leva a Mapas.
    await tocar('Américas')
    await vi.waitFor(() => expect(botao('América do Norte e Central')).toBeTruthy())
    expect(botao('América do Sul e Caribe')).toBeTruthy()
  })

  it('no modo simples, estados, domínio e extras aparecem bloqueados, e o aviso liga o modo complexo', async () => {
    const porTexto = (t: string) => [...tela.querySelectorAll('button')].find((b) => b.textContent!.includes(t))!
    await tocar('Modo treino')
    expect(porTexto('Mais quizzes').className).toBe('bloqueado')
    await tocar('Mapas')
    expect(porTexto('Modo domínio').className).toBe('bloqueado')
    await act(async () => porTexto('Estados').click())
    expect(tela.querySelector('[role=dialog]')!.textContent).toContain('Ative o modo complexo nas configurações')
    expect(botao('Domínio Europa')).toBeUndefined()
    await tocar('Ativar agora')
    expect(botao('Domínio Europa')).toBeTruthy()
    expect(tela.querySelector('.seletor-modo .bloqueado')).toBeNull()
  })

  it('pesquisa por capital que também é estado acha o país da capital', async () => {
    await act(async () => tela.querySelectorAll<HTMLButtonElement>('.menu-topo button')[1].click())
    await vi.waitFor(() => expect(tela.querySelector('input[type=search]')).toBeTruthy())
    const campo = tela.querySelector<HTMLInputElement>('input[type=search]')!
    expect(campo.nextElementSibling!.tagName).toBe('FIELDSET')
    Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, 'value')!.set!.call(campo, 'Sucre')
    await act(async () => campo.dispatchEvent(new Event('input', { bubbles: true })))
    // Com texto, os resultados vêm antes dos filtros.
    expect(campo.nextElementSibling!.tagName).toBe('H2')
    const achados = [...tela.querySelectorAll('.grade-opcoes button')].map((b) => b.textContent!)
    expect(achados.some((a) => a.startsWith('América do Sul'))).toBe(true)
    expect(achados.some((a) => a.startsWith('Venezuela'))).toBe(true)
    // Cidade grande que não é capital nem estado: o quiz das cidades do país dela.
    Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, 'value')!.set!.call(campo, 'Guarulhos')
    await act(async () => campo.dispatchEvent(new Event('input', { bubbles: true })))
    expect([...tela.querySelectorAll('.grade-opcoes button')].map((b) => b.textContent)).toEqual(['Brasil · Quiz das cidadesGuarulhos'])
  })

  it('pesquisa sem resultado oferece o modo complexo quando o quiz existe', async () => {
    await act(async () => tela.querySelectorAll<HTMLButtonElement>('.menu-topo button')[1].click())
    const escrever = async (texto: string) => {
      const campo = tela.querySelector<HTMLInputElement>('input[type=search]')!
      Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, 'value')!.set!.call(campo, texto)
      await act(async () => campo.dispatchEvent(new Event('input', { bubbles: true })))
    }
    const chave = () => tela.querySelector<HTMLInputElement>('.busca .chave')
    await vi.waitFor(() => expect(tela.querySelector('input[type=search]')).toBeTruthy())
    await escrever('xyzw')
    expect(chave()).toBeNull()
    await escrever('opep')
    expect(tela.querySelectorAll('.grade-opcoes button')).toHaveLength(0)
    await act(async () => chave()!.click())
    expect(chave()).toBeNull()
    expect(tela.querySelector('.grade-opcoes')!.textContent).toMatch(/opep/i)
  })

  it('depois da rodada, treina só os erros', async () => {
    for (const t of ['Modo treino', 'Bandeiras', 'Europa', 'Bandeira → país']) await tocar(t)
    // Sempre a primeira opção: quase sempre sobra algum erro.
    let erros = 0
    for (let i = 0; i < 10; i++) {
      await act(async () => tela.querySelector<HTMLButtonElement>('.perg-opcoes button')!.click())
      if (tela.querySelector('.perg-opcoes .errada')) erros++
      await tocar('Próxima')
    }
    await ver('Fim de jogo')
    if (!erros) return expect(botao('Treinar só os erros')).toBeUndefined()
    await tocar('Treinar só os erros')
    await ver(`1/${erros}`)
  })

  it('no modo digitar, treina só os que faltaram sem gravar resultado', async () => {
    for (const t of ['Modo treino', 'Mapas', 'América', 'América do Sul', 'Digitar', 'Jogar']) await tocar(t)
    await ver('0/12')
    const campo = tela.querySelector<HTMLInputElement>('.digitar-form input')!
    Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, 'value')!.set!.call(campo, 'Brasil')
    await act(async () => campo.dispatchEvent(new Event('input', { bubbles: true })))
    for (const t of ['Enviar', 'Desistir', 'Treinar só os erros']) await tocar(t)
    await ver('1/12')
    const gravado = localStorage.getItem('seterra:recordes') + String(localStorage.getItem('seterra:estatisticas'))
    await tocar('Desistir')
    expect(localStorage.getItem('seterra:recordes') + String(localStorage.getItem('seterra:estatisticas'))).toBe(gravado)
    expect(botao('Compartilhar')).toBeUndefined()
  })

  it.each(['Ordem por população', 'Ordem por área'])('%s: joga até o fim sem repetir país e treina só os erros', async (quiz) => {
    await ativarComplexo()
    for (const t of ['Modo treino', 'Mais quizzes', quiz]) await tocar(t)
    const vistos: string[] = []
    let errados = 0
    for (let r = 0; r < 10; r++) {
      const opcoes = () => [...tela.querySelectorAll<HTMLButtonElement>('.perg-opcoes button')]
      vistos.push(...opcoes().map((b) => b.textContent!))
      // Tenta cada país livre até os quatro ficarem em ordem.
      for (let i = 0; i < 16 && !botao('Próxima'); i++) {
        const livre = opcoes().filter((b) => !b.disabled)
        await act(async () => livre[i % livre.length].click())
      }
      if (tela.textContent!.includes('Certo, mas não de primeira')) errados++
      await tocar('Próxima')
    }
    await ver('Fim de jogo')
    expect(new Set(vistos).size).toBe(40)
    await tocar('Treinar só os erros')
    expect(tela.querySelector('.perg-barra')!.textContent).toContain(`1/${errados}`)
    for (const b of tela.querySelectorAll('.perg-opcoes button')) expect(vistos).toContain(b.textContent)
  })

  it('um erro numa tela mostra "Tentar de novo" em vez de deixar tudo em branco', async () => {
    const calado = vi.spyOn(console, 'error').mockImplementation(() => {})
    const Quebra = () => { throw new Error('teste') }
    await act(async () => raiz.render(<Protecao><Quebra /></Protecao>))
    calado.mockRestore()
    expect(botao('Tentar de novo')).toBeTruthy()
    // A mensagem aparece para dar para relatar o problema.
    expect(tela.textContent).toContain('Error: teste')
  })

  it('estatísticas listam os quizzes em ordem alfabética', async () => {
    const e = { partidas: 1, completas: 1, melhorTempo: 1000, acertos: 5, total: 10, perfeitas: 0 }
    localStorage.setItem('seterra:estatisticas', JSON.stringify({ 'mundo:clicar': e, 'cont:Europa:digitar': e, 'cont:África:clicar': e, 'cont:Europa:clicar': e }))
    await act(async () => tela.querySelectorAll<HTMLButtonElement>('.menu-topo button')[2].click())
    await tocar('Dados')
    await tocar('Estatísticas')
    await tocar('Seus quizzes')
    await vi.waitFor(() => expect(tela.querySelector('.linha-quiz')).toBeTruthy())
    const titulos = [...tela.querySelectorAll('.linha-quiz .titulo')].map((p) => p.textContent!)
    expect(titulos).toHaveLength(4)
    expect(titulos[0]).toMatch(/^África/)
    expect(titulos).toEqual([...titulos].sort((a, b) => a.localeCompare(b, 'pt')))
  })

  it('estatísticas abrem mesmo com um quiz que esta versão não tem', async () => {
    localStorage.setItem('seterra:estatisticas', JSON.stringify({ 'sub:Europa Central:clicar': { partidas: 1, completas: 1, melhorTempo: 9000, acertos: 5, total: 5, perfeitas: 1 } }))
    await act(async () => tela.querySelectorAll<HTMLButtonElement>('.menu-topo button')[2].click())
    await tocar('Dados')
    await tocar('Estatísticas')
    await tocar('Seus quizzes')
    await ver('Europa Central · Clicar')
  })

  it('digitar capitais diz que é para escrever a capital', async () => {
    await ativarComplexo()
    for (const t of ['Modo treino', 'Mapas', 'Estados', 'Domínio América', 'Estados Unidos', 'Capitais dos estados · Digitar']) await tocar(t)
    await ver('0/50')
    expect(tela.querySelector<HTMLInputElement>('.digitar-form input')!.placeholder).toBe('Capitais dos estados')
  })

  it('sai das perguntas pelo menu de pausa, e o desafio do dia continua de onde parou', async () => {
    const voltar = async () => {
      await act(async () => tela.querySelector<HTMLButtonElement>('.voltar-topo')!.click())
      await tocar('Sair do quiz')
    }
    for (const t of ['Modo treino', 'Bandeiras', 'Europa', 'Bandeira → país']) await tocar(t)
    await ver('1/10')
    await voltar()
    await ver('País → bandeira')
    for (let i = 0; i < 3; i++) await act(async () => tela.querySelector<HTMLButtonElement>('.botao-voltar')!.click())
    for (const t of ['Desafio diário', 'Começar desafio']) await tocar(t)
    await act(async () => (tela.querySelector<HTMLButtonElement>('.perg-opcoes button') ?? botao('Desistir')!).click())
    await voltar()
    await tocar('Continuar')
    await ver('2/10')
  })

  it('desafio do dia: com o app aberto de um dia para o outro, a volta mostra o dia de hoje', async () => {
    await tocar('Desafio diário')
    vi.useFakeTimers({ now: new Date(2031, 4, 9, 8), toFake: ['Date'] })
    try {
      await act(async () => document.dispatchEvent(new Event('visibilitychange')))
      expect(tela.textContent).toContain('09/05/2031')
    } finally {
      vi.useRealTimers()
    }
  })

  it('primeira abertura: escolhe o idioma, acha o Brasil no mapa e dá o nome', async () => {
    await act(async () => raiz.unmount())
    localStorage.clear()
    raiz = createRoot(tela)
    await act(async () => raiz.render(<App />))
    const idioma = tela.querySelector<HTMLSelectElement>('select')!
    await act(async () => { idioma.value = 'pt'; idioma.dispatchEvent(new Event('change', { bubbles: true })) })
    await tocar('Continuar')
    await ver('Toque neste país: Brasil')
    await tocar('Argentina')
    expect(tela.textContent).not.toContain('Certo!')
    await tocar('Brasil')
    await ver('Certo!')
    await tocar('Continuar')
    await ver('Modo estudo')
    await tocar('Continuar')
    await ver('Qual é o seu nome?')
    const nome = tela.querySelector('input')!
    await act(async () => {
      Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, 'value')!.set!.call(nome, 'Ana')
      nome.dispatchEvent(new Event('input', { bubbles: true }))
    })
    await tocar('Salvar')
    await ver('Desafio diário')
    expect(JSON.parse(localStorage.getItem('seterra:config')!).idioma).toBe('pt')
  })

  it('mais quizzes: pausa ao sair do app, continua na mesma pergunta e termina com a seta', async () => {
    await ativarComplexo()
    for (const t of ['Modo treino', 'Mais quizzes', 'Moedas']) await tocar(t)
    await ver('1/10')
    const pausa = () => tela.querySelector('.menu-pausa')
    const titulo = tela.querySelector('.perg h2')!.textContent
    Object.defineProperty(document, 'hidden', { value: true, configurable: true })
    await act(async () => document.dispatchEvent(new Event('visibilitychange')))
    Object.defineProperty(document, 'hidden', { value: false, configurable: true })
    await act(async () => document.dispatchEvent(new Event('visibilitychange')))
    expect(pausa()).toBeTruthy()
    // Sem resposta dada, não há o que perder.
    expect(tela.textContent).not.toContain('O andamento será perdido')
    await tocar('Voltar ao quiz')
    expect(tela.querySelector('.perg h2')!.textContent).toBe(titulo)
    for (let i = 0; i < 10; i++) {
      await vi.waitFor(() => expect(tela.querySelector('.perg-opcoes button')).toBeTruthy())
      await act(async () => tela.querySelector<HTMLButtonElement>('.perg-opcoes button')!.click())
      if (i === 0) {
        await act(async () => tela.querySelector<HTMLButtonElement>('.botao-voltar')!.click())
        await ver('O andamento será perdido')
        await tocar('Voltar ao quiz')
      }
      await tocar('Próxima')
    }
    await ver('Fim de jogo')
    await act(async () => tela.querySelector<HTMLButtonElement>('.botao-voltar')!.click())
    expect(pausa()).toBeFalsy()
    await ver('Mais quizzes')
  })

  it('desafio do dia: treina só os erros sem mudar a nota do dia', async () => {
    const responder = async () => {
      await act(async () => (tela.querySelector<HTMLButtonElement>('.perg-opcoes button') ?? botao('Desistir')!).click())
      await tocar('Próxima')
    }
    for (const t of ['Desafio diário', 'Começar desafio']) await tocar(t)
    for (let i = 0; i < 10; i++) await responder()
    const nota = localStorage.getItem('seterra:diario')
    const erros = tela.querySelectorAll('.perg-erros li').length
    // Sai e volta: a lista de erros continua lá.
    await act(async () => tela.querySelector<HTMLButtonElement>('.botao-voltar')!.click())
    await tocar('Desafio diário')
    expect(tela.querySelectorAll('.perg-erros li').length).toBe(erros)
    await tocar('Treinar só os erros')
    await ver(`1/${erros}`)
    for (let i = 0; i < erros; i++) await responder()
    await ver('Fim de jogo')
    expect(localStorage.getItem('seterra:diario')).toBe(nota)
  })

  it('abre as bandeiras de estados pelo seletor da aba Bandeiras', async () => {
    for (const t of ['Modo treino', 'Bandeiras', 'Estados']) await tocar(t)
    // Primeiro escolhe o país; nada de quiz aleatório.
    await vi.waitFor(() => expect(tela.textContent).toContain('Canadá'), 10_000)
    expect(tela.querySelector('.perg-bandeira-grande')).toBeNull()
    await tocar('Brasil')
    await vi.waitFor(() => expect(tela.querySelector('.perg-bandeira-grande')).toBeTruthy(), 10_000)
  })

  it('a opção de FPS só aparece depois do código, e ligada mostra o medidor', async () => {
    await tocar('Ajustes')
    await tocar('Tela')
    expect(tela.textContent).not.toContain('Mostrar FPS')
    await tocar('Dados')
    await tocar('Códigos')
    await vi.waitFor(() => expect(tela.querySelector('.codigos input')).toBeTruthy(), 10_000)
    const campo = tela.querySelector<HTMLInputElement>('.codigos input')!
    await act(async () => {
      Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, 'value')!.set!.call(campo, 'Fps')
      campo.dispatchEvent(new Event('input', { bubbles: true }))
    })
    await tocar('Enviar')
    await ver('Mostrar FPS')
    await act(async () => tela.querySelector<HTMLButtonElement>('.botao-voltar')!.click())
    await tocar('Tela')
    const chave = [...tela.querySelectorAll('label')].find((l) => l.textContent!.includes('Mostrar FPS'))!.querySelector('input')!
    await act(async () => chave.click())
    await ver('FPS 0')
    expect(JSON.parse(localStorage.getItem('seterra:config')!)).toMatchObject({ fpsLiberado: true, mostrarFps: true })
  })

  it('abre os dois modos: estados e domínio (cidades)', async () => {
    await ativarComplexo()
    for (const t of ['Modo treino', 'Mapas', 'Estados', 'Domínio América', 'Brasil', 'Quiz dos estados · Clicar']) await tocar(t)
    await ver('0/27')
    // Pausa: abre ao sair do app e pelo voltar do Android, que não sai do quiz; só o botão vermelho sai.
    const pausa = () => tela.querySelector('.menu-pausa')
    Object.defineProperty(document, 'hidden', { value: true, configurable: true })
    await act(async () => document.dispatchEvent(new Event('visibilitychange')))
    Object.defineProperty(document, 'hidden', { value: false, configurable: true })
    expect(pausa()).toBeTruthy()
    // O Android encerrou o app em segundo plano: ele reabre no mesmo quiz, em pausa. A cópia é porque o desmonte do teste apaga a partida.
    const guardada = localStorage.getItem('peterra:partida')!
    await act(async () => raiz.unmount())
    localStorage.setItem('peterra:partida', guardada)
    relerGuardada()
    raiz = createRoot(tela)
    await act(async () => raiz.render(<App />))
    await ver('0/27')
    expect(pausa()).toBeTruthy()
    await tocar('Voltar ao quiz')
    expect(pausa()).toBeNull()
    await act(async () => tela.querySelector<HTMLButtonElement>('.mapa-falso button')!.click())
    await act(async () => window.dispatchEvent(new PopStateEvent('popstate')))
    expect(pausa()!.textContent).toContain('O andamento será perdido.')
    await tocar('Sair do quiz')
    expect(tela.querySelector('.jogo-tela')).toBeNull()
    await ativarComplexo()
    for (const t of ['Modo treino', 'Mapas', 'Modo domínio']) await tocar(t)
    // Sem nenhum país com 80%, a América está bloqueada.
    expect(botao('Domínio América')!.classList.contains('bloqueado')).toBe(true)
    // Toque em bloqueado: aviso curto explicando o motivo, e o botão não abre.
    await act(async () => botao('Domínio América')!.click())
    expect(tela.querySelector('.bloqueio-caixa')?.textContent).toContain('Nenhum país deste continente')
    await act(async () => tela.querySelector<HTMLButtonElement>('.bloqueio-caixa button')!.click())
    localStorage.setItem('seterra:dominio:estados:US:0', JSON.stringify({ acertos: 40, total: 50 }))
    await ativarComplexo()
    for (const t of ['Modo treino', 'Mapas', 'Modo domínio', 'Domínio América']) await tocar(t)
    // Os EUA estão liberados e vão para o topo; o Brasil segue com cadeado.
    await vi.waitFor(async () => {
      await act(async () => {})
      expect(tela.querySelector('.grade-paises button')).toBeTruthy()
    }, 10_000)
    expect(tela.querySelector('.grade-paises button')!.textContent).toContain('Estados Unidos')
    expect((await naLista('Brasil')).classList.contains('bloqueado')).toBe(true)
    await tocar('Estados Unidos')
    await ver('Quiz das cidades')
    // Com os EUA liberados, as cidades de todos os estados estão abertas.
    expect((await naLista('Califórnia')).disabled).toBe(false)
    await act(async () => tela.querySelector<HTMLButtonElement>('.botao-voltar')!.click())
    for (const t of ['Estados Unidos', 'Califórnia', 'Top 5', 'Digitar']) await tocar(t)
    await ver('0/5')
  })

  it('país de uma região só abre direto na quantidade de cidades, e o voltar não para no meio', async () => {
    await ativarComplexo()
    for (const t of ['Modo treino', 'Mapas', 'Modo domínio', 'Domínio Oceania', 'Kiribati', 'Top 5']) await tocar(t)
    await ver('Kiribati · ')
    const voltar = () => act(async () => tela.querySelector<HTMLButtonElement>('.botao-voltar')!.click())
    await voltar()
    await ver('Top 5')
    expect(tela.querySelector('h1')!.textContent).toBe('Kiribati')
    await voltar()
    await ver('Fiji')
  })

  it('revisão de cidades guarda cada resposta na hora e não pula nenhuma', async () => {
    const vencida = { caixa: 1, proxima: 1 }
    const cidades = ['cidade:06:Los Angeles', 'cidade:48:Houston', 'cidade:53:Seattle']
    localStorage.setItem('seterra:leitner', JSON.stringify(Object.fromEntries(cidades.map((c) => [c, vencida]))))
    const registro = (id: string) => JSON.parse(localStorage.getItem('seterra:leitner')!)[id]
    for (const t of ['Modo estudo', 'Revisão do dia', 'Cidades']) await tocar(t)
    await ver('Los Angeles')
    await act(async () => botao('Desistir')!.click())
    expect(tela.querySelector('.perg-msg.errado')?.textContent).toContain('Califórnia')
    // Sem tocar em "Próxima", o erro já está guardado.
    expect(registro(cidades[0])).not.toEqual(vencida)
    await tocar('Próxima')
    await ver('Houston')
    const responder = async (texto: string) => {
      const campo = tela.querySelector<HTMLInputElement>('.digitar-form input')!
      await act(async () => {
        Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, 'value')!.set!.call(campo, texto)
        campo.dispatchEvent(new Event('input', { bubbles: true }))
      })
      await act(async () => botao('Enviar')!.click())
    }
    await responder('Texas')
    expect(tela.querySelector('.perg-msg.certo')).toBeTruthy()
    expect(registro(cidades[1]).caixa).toBeGreaterThan(registro(cidades[0]).caixa)
    await tocar('Próxima')
    await ver('Seattle')
    // Palpite errado também é guardado antes de a pergunta acabar, e acertar depois não o apaga.
    await responder('Oregon')
    expect(registro(cidades[2])).not.toEqual(vencida)
    await responder('Washington')
    expect(registro(cidades[2]).caixa).toBe(1)
    await tocar('Próxima')
    // No fim: o placar e a cidade errada com o estado dela; o treino traz só as erradas.
    await ver('Você acertou 1 de 3.')
    expect([...tela.querySelectorAll('.perg-erros li')].map((x) => x.textContent)).toEqual([expect.stringMatching(/Los Angeles.*Califórnia/), expect.stringMatching(/Seattle.*Washington/)])
    await tocar('Treinar só os erros')
    await ver('1/2')
    await ver('Los Angeles')
  })

  it('rodada de bandeiras conta nas estatísticas; o treino dos erros, não', async () => {
    const gravadas = () => (JSON.parse(localStorage.getItem('seterra:estatisticas') ?? '{}') as Record<string, { partidas: number; tempo: number }>)['perg:bandeiras:4:clicar']
    const rodada = async () => {
      for (;;) {
        await vi.waitFor(() => expect(tela.querySelector('.perg-opcoes button')).toBeTruthy(), 10_000)
        await act(async () => tela.querySelector<HTMLButtonElement>('.perg-opcoes button')!.click())
        await act(async () => tela.querySelector<HTMLButtonElement>('.proxima')!.click())
        if (tela.textContent!.includes('Fim de jogo')) return
      }
    }
    for (const t of ['Modo treino', 'Bandeiras', 'Europa', 'Bandeira → país']) await tocar(t)
    await rodada()
    expect(gravadas()).toMatchObject({ partidas: 1, completas: 1, total: 10, melhorTempo: null })
    // Sempre a primeira opção: errar nenhuma das dez é quase impossível, mas pode acontecer.
    if (!botao('Treinar')) return
    await tocar('Treinar')
    await rodada()
    expect(gravadas().partidas).toBe(1)
  })

  it('começo do quiz mostra três nomes, e os três pontinhos abrem a lista', async () => {
    for (const t of ['Modo treino', 'Mapas', 'Américas', 'América do Sul', 'Clicar']) await tocar(t)
    await vi.waitFor(() => expect(tela.querySelector('.lista-itens')).toBeTruthy(), 10_000)
    expect(tela.textContent).not.toContain('Uruguai')
    await act(async () => tela.querySelector<HTMLButtonElement>('.lista-itens')!.click())
    expect(tela.querySelector('.lista-itens')!.textContent).toMatch(/^Argentina, .*Uruguai, Venezuela$/)
  })

  it('abre configurações, estatísticas e sobre', async () => {
    await act(async () => tela.querySelector<HTMLButtonElement>('.menu-config')!.click())
    await tocar('Dados')
    await tocar('Estatísticas')
    await ver(`0 de ${TOTAL_QUIZZES.toLocaleString('pt-BR')}`)
    await tocar('Seus quizzes')
    await ver('Ainda não há partidas')
    await tocar('Conquistas')
    await ver('Primeira partida')
    await act(async () => tela.querySelector<HTMLButtonElement>('.botao-voltar')!.click())
    await tocar('Sobre')
    await ver('GeoNames')
  })
})

it('sem nome salvo, a abertura pode ser pulada, mas pede o nome', async () => {
  localStorage.removeItem('seterra:usuarios')
  await act(async () => raiz.unmount())
  raiz = createRoot(tela)
  await act(async () => raiz.render(<App />))
  await tocar('Pular')
  expect(tela.textContent).toContain('Qual é o seu nome?')
})
