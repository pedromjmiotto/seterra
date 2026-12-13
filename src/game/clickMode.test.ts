import { describe, expect, it } from 'vitest'
import { clicar, concluido, ERROS_PARA_REVELAR, iniciarClicar, pular, itensErrados, alvoAtual, progresso } from './clickMode'

// Sem embaralhar: ordem = ids originais.
const iniciar = (ids: string[]) => iniciarClicar(ids, () => 0.999999)

describe('iniciarClicar', () => {
  it('embaralha sem repetir e mantém todos os ids', () => {
    const ids = ['A', 'B', 'C', 'D', 'E']
    const e = iniciarClicar(ids, () => 0.3)
    expect([...e.ordem].sort()).toEqual([...ids].sort())
    expect(new Set(e.ordem).size).toBe(ids.length)
  })

  it('não altera a lista original', () => {
    const ids = ['A', 'B']
    iniciarClicar(ids, () => 0)
    expect(ids).toEqual(['A', 'B'])
  })
})

describe('acerto', () => {
  it('avança e marca como acerto', () => {
    const e = iniciar(['A', 'B'])
    expect(alvoAtual(e)).toBe('A')
    const r = clicar(e, 'A')
    expect(r.resultado).toBe('acerto')
    expect(r.estado.resolvidos).toEqual({ A: 'acerto' })
    expect(alvoAtual(r.estado)).toBe('B')
    expect(progresso(r.estado)).toEqual({ feitos: 1, total: 2 })
  })
})

describe('erro', () => {
  it('conta erro sem avançar', () => {
    const e = iniciar(['A', 'B'])
    const r = clicar(e, 'B')
    expect(r.resultado).toBe('erro')
    expect(r.estado.erros).toBe(1)
    expect(r.estado.errosItem).toBe(1)
    expect(alvoAtual(r.estado)).toBe('A')
    expect(itensErrados(r.estado)).toEqual(['A'])
  })

  it('erros em um item não contam para o seguinte', () => {
    let e = iniciar(['A', 'B'])
    e = clicar(e, 'B').estado
    e = clicar(e, 'A').estado
    expect(e.errosItem).toBe(0)
    expect(e.erros).toBe(1)
  })
})

describe('revelação após 3 erros seguidos', () => {
  it('no terceiro erro o alvo pisca e não avança sozinho', () => {
    let e = iniciar(['A', 'B'])
    for (let i = 0; i < ERROS_PARA_REVELAR - 1; i++) {
      const r = clicar(e, 'B')
      expect(r.resultado).toBe('erro')
      e = r.estado
    }
    const r = clicar(e, 'B')
    expect(r.resultado).toBe('revelar')
    expect(r.estado.revelando).toBe(true)
    expect(alvoAtual(r.estado)).toBe('A')
    expect(r.estado.erros).toBe(3)
  })

  it('só sai quando o alvo pisca é clicado, e marca como revelado', () => {
    let e = iniciar(['A', 'B'])
    for (let i = 0; i < ERROS_PARA_REVELAR; i++) e = clicar(e, 'B').estado
    expect(clicar(e, 'B').resultado).toBe('ignorado')
    const r = clicar(e, 'A')
    expect(r.resultado).toBe('revelado')
    expect(r.estado.resolvidos).toEqual({ A: 'revelado' })
    expect(alvoAtual(r.estado)).toBe('B')
    expect(r.estado.revelando).toBe(false)
    expect(itensErrados(r.estado)).toEqual(['A'])
  })

  it('ignora cliques em região já resolvida', () => {
    let e = iniciar(['A', 'B'])
    e = clicar(e, 'A').estado
    const r = clicar(e, 'A')
    expect(r.resultado).toBe('ignorado')
    expect(r.estado).toBe(e)
  })
})

describe('fim do jogo', () => {
  it('termina quando todos os itens são resolvidos', () => {
    let e = iniciar(['A', 'B'])
    e = clicar(e, 'A').estado
    const ultimo = clicar(e, 'B')
    expect(ultimo.resultado).toBe('acerto')
    expect(concluido(ultimo.estado)).toBe(true)
    expect(itensErrados(ultimo.estado)).toEqual([])
  })

  it('clique depois do fim não muda o estado', () => {
    let e = iniciar(['A'])
    e = clicar(e, 'A').estado
    const r = clicar(e, 'A')
    expect(r.resultado).toBe('fim')
    expect(r.estado).toBe(e)
  })

  it('resumo lista itens errados mesmo quando acertados depois', () => {
    // Ordem fixa A, B, C.
    let e = iniciar(['A', 'B', 'C'])
    e = clicar(e, 'B').estado // erro em A
    e = clicar(e, 'A').estado // acerto A
    e = clicar(e, 'C').estado // erro em B
    e = clicar(e, 'B').estado // acerto B
    expect(concluido(e)).toBe(false)
    e = clicar(e, 'C').estado // acerto C
    expect(concluido(e)).toBe(true)
    expect(itensErrados(e)).toEqual(['A', 'B'])
  })

  it('usa a ordem fixa do teste', () => {
    const e = iniciarClicar(['A', 'B'], () => 0.999999)
    expect(e.ordem).toEqual(['A', 'B'])
  })
})

describe('pular', () => {
  it('manda o alvo para o fim sem perder itens', () => {
    const e = iniciarClicar(['a', 'b', 'c'])
    const p = pular(e)
    expect(p.ordem).toEqual([e.ordem[1], e.ordem[2], e.ordem[0]])
  })
})
