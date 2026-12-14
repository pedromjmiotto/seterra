import { expect, test } from 'vitest'
import { juntarPequenas } from '../game/pequenas'
import { ESTADOS_EN } from './geo'
import { CIDADES_POR_FIPS } from './cidadesEua'
import CAPITAIS from './capitaisEstados.json'

type Arquivo = { estados: { id: string; nome: string; cidades: { nome: string; pop: number }[] }[] }
const ARQUIVOS = import.meta.glob<Arquivo>('./estadosAmerica/*.json', { eager: true, import: 'default' })

// partesPaises.json é gerado daqui (npx vitest run partesPaises -u): quais quizzes cada país tem no modo domínio.
test('partes de cada país estão em dia com os dados', async () => {
  const partes: Record<string, { estados: boolean; capitais: boolean; cidades: string[] }> = {}
  for (const [caminho, { estados }] of Object.entries(ARQUIVOS)) {
    const pais = caminho.split('/').pop()!.replace('.json', '')
    const juntas = juntarPequenas(estados)
    const nomes = estados.map((e) => (CAPITAIS as Record<string, { pt: string }>)[e.id]?.pt)
    partes[pais] = {
      estados: estados.length > 1,
      capitais: nomes.filter((n) => n && nomes.indexOf(n) === nomes.lastIndexOf(n)).length > 1,
      cidades: [...estados.filter((e) => e.cidades.length > 0 && !juntas?.ids.includes(e.id)).map((e) => e.id), ...(juntas ? [`${pais}-pequenas`] : [])],
    }
  }
  partes.US = { estados: true, capitais: false, cidades: [...CIDADES_POR_FIPS.keys()].filter((f) => f in ESTADOS_EN).sort() }
  await expect(JSON.stringify(partes) + '\n').toMatchFileSnapshot('./partesPaises.json')
})
