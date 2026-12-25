import { beforeEach, expect, it } from 'vitest'
import { adicionarUsuario, lerHistorico, lerUsuarios, MAX_USUARIOS, nomeAtual, registrarHistorico, trocarUsuario } from './usuarios'

let memoria: Map<string, string>

beforeEach(() => {
  memoria = new Map()
  globalThis.localStorage = {
    getItem: (k: string) => memoria.get(k) ?? null,
    setItem: (k: string, v: string) => void memoria.set(k, String(v)),
  } as unknown as Storage
})

it('começa sem usuários e aceita até 5', () => {
  expect(lerUsuarios().lista).toEqual([])
  expect(adicionarUsuario('  Ana  ')).toBe(true)
  expect(nomeAtual()).toBe('Ana')
  for (const n of ['Bia', 'Caio', 'Dani', 'Edu']) expect(adicionarUsuario(n)).toBe(true)
  expect(adicionarUsuario('Fabi')).toBe(false)
  expect(lerUsuarios().lista).toHaveLength(MAX_USUARIOS)
})

it('recusa nome vazio e repetido', () => {
  expect(adicionarUsuario('   ')).toBe(false)
  adicionarUsuario('Ana')
  expect(adicionarUsuario('Ana')).toBe(false)
})

it('troca o usuário atual', () => {
  adicionarUsuario('Ana')
  adicionarUsuario('Bia')
  trocarUsuario(0)
  expect(nomeAtual()).toBe('Ana')
})

it('ranking: a porcentagem vale mais que o tempo, e o tempo desempata', () => {
  adicionarUsuario('Ana')
  // Resultado antigo, sem porcentagem, continua lá, depois dos que têm.
  memoria.set('seterra:hist:europa:clicar:fronteiras', JSON.stringify([{ usuario: 'Ana', valor: 10, data: 1 }]))
  const jogar = (valor: number, fracao: number) => registrarHistorico('europa', 'clicar', 'fronteiras', valor, fracao, valor)
  jogar(500, 0.8)
  jogar(9000, 1)
  jogar(700, 0.8)
  jogar(8000, 1)
  expect(lerHistorico('europa', 'clicar', 'fronteiras').map((r) => r.valor)).toEqual([8000, 9000, 500, 700, 10])
})

it('ranking guarda os 10 melhores de cada pessoa, com o nome', () => {
  adicionarUsuario('Bia')
  registrarHistorico('europa', 'clicar', 'fronteiras', 99000, 0.1, 99)
  adicionarUsuario('Ana')
  for (let i = 0; i < 12; i++) registrarHistorico('europa', 'clicar', 'fronteiras', i * 1000, 1, i)
  const h = lerHistorico('europa', 'clicar', 'fronteiras')
  expect(h.map((r) => r.valor)).toEqual([0, 1000, 2000, 3000, 4000, 5000, 6000, 7000, 8000, 9000, 99000])
  expect(h[10]).toEqual({ usuario: 'Bia', valor: 99000, data: 99, fracao: 0.1 })
  expect(lerHistorico('europa', 'digitar', 'fronteiras')).toEqual([])
})

it('resultado estragado sai do histórico, e os certos continuam', () => {
  const bom = { usuario: 'Ana', valor: 1000, data: 1 }
  for (const ruim of [null, 7, 'x', {}, { ...bom, usuario: {} }, { ...bom, valor: null }, { ...bom, data: 'ontem' }]) {
    memoria.set('seterra:hist:europa:clicar:fronteiras', JSON.stringify([ruim, bom]))
    expect(lerHistorico('europa', 'clicar', 'fronteiras'), JSON.stringify(ruim)).toEqual([bom])
  }
})
