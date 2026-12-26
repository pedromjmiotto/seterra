import { expect, it } from 'vitest'
import type { Item } from '../data/geo'
import { PAISES } from '../data/paises'
import QUIZ_PAISES from '../data/quizPaises.json'
import LINHAS from '../data/linhasImaginarias.json'
import VIZINHOS_ALVO from '../data/vizinhosAlvo.json'
import { mapaDosMembros } from './mapaDosMembros'

const paises = [...PAISES.map((p) => p.alpha2), 'AQ'].map((id) => ({ id }) as Item)
const org = (o: string) => QUIZ_PAISES.filter((p) => (p.orgs as string[]).includes(o)).map((p) => p.cca2)

it('abre no continente quando quase todos os certos são dele, ou em dois, senão nas sub-regiões deles', () => {
  expect(mapaDosMembros(org('ue'), paises).enquadramento).toBe('continente')
  expect(mapaDosMembros(VIZINHOS_ALVO.BR, paises).enquadramento).toBe('continente')
  const opep = mapaDosMembros(org('opep'), paises).features.map((f) => f.id)
  expect(opep).toEqual(expect.arrayContaining(['VE', 'BR', 'EG', 'KW', 'IN']))
  for (const longe of ['US', 'FR', 'JP', 'AU']) expect(opep).not.toContain(longe)
  const russia = mapaDosMembros(VIZINHOS_ALVO.RU, paises)
  expect(russia.enquadramento).toBe('continente')
  expect(russia.features.map((f) => f.id)).not.toContain('BR')
})

it('Canadá e EUA só de fundo quando nenhuma resposta fica lá', () => {
  for (const certos of [org('mercosul'), VIZINHOS_ALVO.BR]) {
    const { features, contexto } = mapaDosMembros(certos, paises)
    expect(features).toHaveLength(33)
    expect(contexto.map((f) => f.id)).toEqual(expect.arrayContaining(['US', 'CA']))
  }
})

it('todo país certo pode ser tocado, e a Antártida não', () => {
  for (const certos of [org('ue'), org('mercosul'), org('opep'), ...Object.values(VIZINHOS_ALVO)]) {
    const ids = mapaDosMembros(certos, paises).features.map((f) => f.id)
    // Territórios que a fonte lista como vizinhos, mas que não são países do app.
    for (const a of certos.filter((x) => !['HK', 'MO', 'GF'].includes(x))) expect(ids).toContain(a)
    expect(ids).not.toContain('AQ')
  }
})

it('linhas imaginárias: todo país da lista pode ser tocado, e o discutível fica só de fundo', () => {
  for (const certos of Object.values(LINHAS)) {
    const semMarrocos = certos.filter((a) => a !== 'MA')
    const { features, contexto } = mapaDosMembros(semMarrocos, paises, ['MA', 'ST'])
    expect(features.map((f) => f.id)).toEqual(expect.arrayContaining(semMarrocos))
    expect(contexto.map((f) => f.id)).toEqual(expect.arrayContaining(['MA', 'ST']))
  }
  // Conferência com o que se sabe de cor: o Equador e Greenwich.
  expect(LINHAS.equador).toEqual(expect.arrayContaining(['BR', 'CO', 'EC', 'GA', 'CG', 'CD', 'UG', 'KE', 'SO', 'ID']))
  expect(LINHAS.equador).not.toContain('GQ')
  expect(LINHAS.greenwich).toHaveLength(8)
})
