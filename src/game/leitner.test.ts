import { describe, expect, it } from 'vitest'
import { INTERVALOS_DIAS, responder, statusItem, vencidos } from './leitner'

const DIA = 24 * 60 * 60 * 1000
const agora = 1_000_000

describe('responder (caixas)', () => {
  it('item novo que acerta vai para a caixa 2', () => {
    const r = responder(undefined, true, agora)
    expect(r.caixa).toBe(2)
    expect(r.proxima).toBe(agora + INTERVALOS_DIAS[1] * DIA)
  })

  it('erro volta para a caixa 1 e marca revisão para amanhã', () => {
    const r = responder({ caixa: 4, proxima: 0 }, false, agora)
    expect(r.caixa).toBe(1)
    expect(r.proxima).toBe(agora + DIA)
  })

  it('acerto antes do dia da revisão não sobe de caixa nem adia a revisão', () => {
    let r = responder(undefined, true, agora)
    for (let i = 0; i < 4; i++) r = responder(r, true, agora + i)
    expect(r).toEqual({ caixa: 2, proxima: agora + 3 * DIA })
    expect(responder(r, false, agora).caixa).toBe(1)
  })

  it('acertando em cada revisão, domina em 24 dias', () => {
    let r = responder(undefined, true, agora)
    while (r.caixa < 5) r = responder(r, true, r.proxima)
    expect(r.proxima - 30 * DIA - agora).toBe(24 * DIA)
  })

  it('acerto nunca passa da caixa 5', () => {
    expect(responder({ caixa: 5, proxima: 0 }, true, agora).caixa).toBe(5)
  })
})

describe('statusItem', () => {
  it('novo, aprendendo e dominado', () => {
    expect(statusItem(undefined)).toBe('novo')
    expect(statusItem({ caixa: 3, proxima: 0 })).toBe('aprendendo')
    expect(statusItem({ caixa: 5, proxima: 0 })).toBe('dominado')
  })
})

describe('vencidos', () => {
  it('lista só os itens cuja revisão já chegou, o mais atrasado primeiro', () => {
    const regs = { a: { caixa: 1, proxima: agora }, b: { caixa: 2, proxima: agora + 1 }, c: { caixa: 1, proxima: agora - 1 } }
    expect(vencidos(regs, agora)).toEqual(['c', 'a'])
  })
})
