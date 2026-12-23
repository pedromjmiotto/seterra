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

it('histórico guarda o nome de quem jogou e só os 10 últimos', () => {
  adicionarUsuario('Ana')
  for (let i = 0; i < 12; i++) registrarHistorico('europa', 'clicar', 'fronteiras', i * 1000, i)
  const h = lerHistorico('europa', 'clicar', 'fronteiras')
  expect(h).toHaveLength(10)
  expect(h[0]).toEqual({ usuario: 'Ana', valor: 11000, data: 11 })
  expect(lerHistorico('europa', 'digitar', 'fronteiras')).toEqual([])
})

it('resultado estragado sai do histórico, e os certos continuam', () => {
  const bom = { usuario: 'Ana', valor: 1000, data: 1 }
  for (const ruim of [null, 7, 'x', {}, { ...bom, usuario: {} }, { ...bom, valor: null }, { ...bom, data: 'ontem' }]) {
    memoria.set('seterra:hist:europa:clicar:fronteiras', JSON.stringify([ruim, bom]))
    expect(lerHistorico('europa', 'clicar', 'fronteiras'), JSON.stringify(ruim)).toEqual([bom])
  }
})
