import { expect, test } from 'vitest'
import nomes from './nomesDatas.json'

test('dias e meses: completos, sem repetir e sem código no lugar do nome', () => {
  for (const { dias, meses } of Object.values(nomes)) {
    expect(new Set(dias).size).toBe(7)
    expect(new Set(meses).size).toBe(12)
    for (const t of [...dias, ...meses]) expect(t).not.toMatch(/\d/)
  }
})
