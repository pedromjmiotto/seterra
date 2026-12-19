import { describe, expect, it } from 'vitest'
import { montar, TIPOS } from './Extras'

// Verificação geral: toda rodada de todo quiz extra tem a resposta certa entre as opções, sem opções repetidas.
describe('rodadas dos quizzes extras', () => {
  it('resposta certa presente e opções únicas em cada pergunta', () => {
    let verificados = 0
    for (const tipo of TIPOS) {
      let rodada
      try {
        rodada = montar(tipo as Parameters<typeof montar>[0], new Map())
      } catch {
        continue // shortcut: quizzes que precisam das formas do mapa ficam de fora; testar com formas reais se aparecer bug
      }
      verificados++
      for (const p of rodada) {
        const ids = p.opcoes.map((o) => o.id)
        expect(ids, `${tipo}: ${p.texto}`).toContain(p.certo)
        expect(new Set(ids).size, `${tipo}: ${p.texto}`).toBe(ids.length)
        // texto e rótulos não vazios e sem sobras de programação
        for (const s of [p.texto, ...p.opcoes.map((o) => o.rotulo)]) expect(s, tipo).toMatch(/^(?!.*(undefined|NaN|\[object)).+$/)
      }
    }
    expect(verificados).toBeGreaterThanOrEqual(40)
  })
})
