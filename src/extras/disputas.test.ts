import { expect, it } from 'vitest'
import { PAISES } from '../data/paises'
import { montar, TIPOS } from './Extras'
import NOTAS_DISPUTA from '../data/disputas.json'
import MAPA_NOMES from '../data/estadosAmericaNomes.json'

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

// Tcheco, polonês e húngaro ficam de fora: no mapa, o nome vem como adjetivo ("Donecki terület").
it('regiões da Ucrânia têm na nota o mesmo nome do mapa', () => {
  const nota = NOTAS_DISPUTA.find((d) => d.nome.startsWith('Donetsk'))! as unknown as Record<string, string>
  for (const id of ['UKR-327', 'UKR-329', 'UKR-331', 'UKR-4827'] as const)
    for (const idioma of ['pt', 'en', 'es', 'fr', 'de', 'it', 'nl', 'ro', 'sv', 'id', 'az', 'uz'] as const) {
      const nome = (MAPA_NOMES as Record<string, Record<string, string>>)[id][idioma].replace(/^Regiunea | (vilayəti|viloyati)$/, '')
      expect(nota[idioma === 'pt' ? 'nome' : `nome${idioma[0].toUpperCase()}${idioma.slice(1)}`], `${id} ${idioma}`).toContain(nome)
    }
})
