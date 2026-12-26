import { renderToStaticMarkup } from 'react-dom/server'
import { expect, it } from 'vitest'
import { carregarPaises } from '../data/geo'
import { mapaDaPergunta, prepararMapa } from './Extras'

it('mapa interrompido no meio e retomado sai igual ao feito de uma vez', async () => {
  const formas = new Map((await carregarPaises('pt')).map((f) => [String(f.id), f]))
  for (const q of [{ marcado: 'BO' }, { lugar: formas.get('NZ')! }]) {
    const pergunta = () => ({ texto: '', opcoes: [], certo: '', ...q })
    const [inteiro, partido] = [pergunta(), pergunta()]
    let fatias = 40
    expect(prepararMapa(partido, formas, () => --fatias > 0)).toBe(false)
    const desenho = renderToStaticMarkup(mapaDaPergunta(partido, formas))
    expect(desenho).toContain('linha-terra')
    expect(desenho).toBe(renderToStaticMarkup(mapaDaPergunta(inteiro, formas)))
  }
  expect(mapaDaPergunta({ texto: '', opcoes: [], certo: '' }, formas)).toBeUndefined()
})
