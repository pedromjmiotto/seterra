import { readdirSync, readFileSync } from 'node:fs'
import { join } from 'node:path'
import { describe, expect, it } from 'vitest'

// Nomes vêm de fontes abertas (Natural Earth, Wikidata) e às vezes trazem espaço duplo ou sobrando.
// No modo digitar, quem escreve com um espaço só não acertaria.
const NOMES = new Set(['pt', 'en', 'es'])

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
  const pasta = join(process.cwd(), 'src', 'data')
  const arquivos = readdirSync(pasta).filter((n) => n.endsWith('.json'))

  it('há arquivos de dados para conferir', () => {
    expect(arquivos.length).toBeGreaterThan(10)
  })

  for (const arq of arquivos) {
    it(`${arq}: nomes sem espaço duplo ou sobrando`, () => {
      const ruins: string[] = []
      achar(JSON.parse(readFileSync(join(pasta, arq), 'utf8')), '', ruins)
      expect(ruins.slice(0, 5)).toEqual([])
    })
  }
})
