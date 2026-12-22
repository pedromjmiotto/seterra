import { expect, it } from 'vitest'
import { PAISES } from '../data/paises'
import { montar, TIPOS } from './Extras'

const PROPRIOS = /^(rota|ordem|membro|fronteira[A-Z])/
const CODIGOS = new Set(PAISES.map((p) => p.alpha2))
const POR_NOME = [...PAISES].sort((x, y) => y.nome.length - x.nome.length)

// Pergunta que cita um país precisa dizer qual é, senão a nota de território disputado não aparece.
it('pergunta que cita um país informa esse país para a nota de disputa', () => {
  for (const tipo of TIPOS.filter((t) => !PROPRIOS.test(t)))
    for (const p of montar(tipo as Parameters<typeof montar>[0], new Map())) {
      const citado = POR_NOME.find((n) => p.texto.includes(n.nome))
      if (citado && !p.lugar && !CODIGOS.has(p.opcoes[0].id)) expect(p.sobre ?? [p.certo], `${tipo}: ${p.texto}`).toContain(citado.alpha2)
    }
})
