import { describe, expect, it } from 'vitest'

// Nomes vêm de fontes abertas (Natural Earth, Wikidata) e às vezes trazem espaço duplo ou sobrando.
// No modo digitar, quem escreve com um espaço só não acertaria.
const NOMES = new Set(['pt', 'en', 'es'])
const ARQUIVOS = import.meta.glob<string>('./*.json', { query: '?raw', import: 'default', eager: true })

function achar(no: unknown, caminho: string, ruins: string[]) {
  if (Array.isArray(no)) no.forEach((x, i) => achar(x, `${caminho}[${i}]`, ruins))
  else if (no && typeof no === 'object') {
    for (const [k, v] of Object.entries(no)) {
      if (NOMES.has(k) && typeof v === 'string' && (v !== v.trim() || /\s{2,}/.test(v))) ruins.push(`${caminho}.${k}: "${v}"`)
      else achar(v, `${caminho}.${k}`, ruins)
    }
  }
}

describe('nomes nos dados', () => {
  it('há arquivos de dados para conferir', () => {
    expect(Object.keys(ARQUIVOS).length).toBeGreaterThan(10)
  })

  for (const [arq, texto] of Object.entries(ARQUIVOS)) {
    it(`${arq}: nomes sem espaço duplo ou sobrando`, () => {
      const ruins: string[] = []
      achar(JSON.parse(texto), '', ruins)
      expect(ruins.slice(0, 5)).toEqual([])
    })
  }
})
