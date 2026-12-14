import { expect, test } from 'vitest'
import { carregarPaises } from './geo'

test('países em português do Brasil', async () => {
  const nomes = new Map((await carregarPaises('pt')).map((f) => [f.id, f.properties.name]))
  expect(['PL', 'RO', 'VN', 'IR', 'TW'].map((id) => nomes.get(id))).toEqual(['Polônia', 'Romênia', 'Vietnã', 'Irã', 'Taiwan'])
})
