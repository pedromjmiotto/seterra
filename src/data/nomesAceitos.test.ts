import { expect, it } from 'vitest'
import { indiceNomes, iniciarDigitar, normalizar, tentar } from '../game/typeMode'
import { IDIOMAS, type Idioma } from '../i18n/idiomas'
import { aliasesDe } from './aliases'
import { capitaisEmIngles, nomeDoPais, nomesCapitais } from './nomesPaises'
import { PAISES } from './paises'

const itens = (idioma: Idioma) => PAISES.map((p) => ({ id: p.alpha2, nome: nomeDoPais(p.alpha2, p.nome, idioma) }))
const responde = (idioma: Idioma, texto: string) => tentar(iniciarDigitar(itens(idioma), aliasesDe(idioma)), texto).id

it('em nenhum idioma um nome ou apelido serve a dois países', () => {
  for (const idioma of IDIOMAS) expect(() => indiceNomes(itens(idioma), aliasesDe(idioma)), idioma).not.toThrow()
})

it('aceita a letra simples no lugar da letra especial', () => {
  expect(normalizar('Białoruś')).toBe('bialorus')
  expect(responde('pl', 'Bialorus')).toBe('BY')
  expect(responde('az', 'Turkiye')).toBe('TR')
})

it('aceita outros nomes comuns e cada parte de um nome com parênteses', () => {
  expect(responde('de', 'Elfenbeinküste')).toBe('CI')
  expect(responde('de', 'USA')).toBe('US')
  expect(responde('fr', 'Birmanie')).toBe('MM')
  expect(responde('fr', 'Myanmar')).toBe('MM')
  // Só "Kongo" não diz qual dos dois.
  expect(responde('de', 'Kongo')).toBeUndefined()
})

it('o nome em inglês vale em qualquer idioma', () => {
  for (const idioma of IDIOMAS) for (const [nome, id] of [['Germany', 'DE'], ['Japan', 'JP'], ['South Africa', 'ZA']]) expect(responde(idioma, nome), `${idioma} ${nome}`).toBe(id)
})

it('país → capital aceita o nome em inglês, sem trocar uma capital pela outra', () => {
  for (const idioma of IDIOMAS)
    for (const p of PAISES.filter((x) => x.capitais.length)) expect(() => iniciarDigitar(nomesCapitais(p, idioma).map((c) => ({ id: c, nome: c })), capitaisEmIngles(p, idioma)), `${idioma} ${p.alpha2}`).not.toThrow()
  const africa = PAISES.find((p) => p.alpha2 === 'ZA')!
  const e = iniciarDigitar(africa.capitais.map((c) => ({ id: c, nome: c })), capitaisEmIngles(africa, 'pt'))
  expect(tentar(e, 'Cape Town').id).toBe('Cidade do Cabo')
})
