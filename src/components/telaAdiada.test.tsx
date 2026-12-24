import { Suspense } from 'react'
import { renderToString } from 'react-dom/server'
import { expect, test } from 'vitest'
import { telaAdiada } from './telaAdiada'

test('tela já trazida aparece na hora, sem passar pelo "Carregando"', async () => {
  const Tela = telaAdiada(async () => ({ nome }: { nome: string }) => <b>{nome}</b>)
  const abrir = () => renderToString(<Suspense fallback="Carregando"><Tela nome="Rios" /></Suspense>)
  expect(abrir()).toContain('Carregando')
  await Tela.trazer()
  expect(abrir()).toContain('<b>Rios</b>')
  expect(abrir()).not.toContain('Carregando')
})
