import { expect, it } from 'vitest'
import { indiceNomes, iniciarDigitar, normalizar, tentar } from '../game/typeMode'
import { IDIOMAS, type Idioma } from '../i18n/idiomas'
import { aliasesDe } from './aliases'
import { ESTADOS_PT } from './geo'
import { APELIDOS_EUA } from './siglasEua'
import { outrosNomesCapitais, nomeDoPais, nomesCapitais } from './nomesPaises'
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
    for (const p of PAISES.filter((x) => x.capitais.length)) expect(() => iniciarDigitar(nomesCapitais(p, idioma).map((c) => ({ id: c, nome: c })), outrosNomesCapitais(p, idioma)), `${idioma} ${p.alpha2}`).not.toThrow()
  const africa = PAISES.find((p) => p.alpha2 === 'ZA')!
  const e = iniciarDigitar(africa.capitais.map((c) => ({ id: c, nome: c })), outrosNomesCapitais(africa, 'pt'))
  expect(tentar(e, 'Cape Town').id).toBe('Cidade do Cabo')
})

it('capitais e países na forma brasileira, e a de Portugal continua valendo', () => {
  const pt = (id: string) => PAISES.find((p) => p.alpha2 === id)!
  expect(['RU', 'DK', 'IR', 'ES'].map((id) => pt(id).capitais[0])).toEqual(['Moscou', 'Copenhague', 'Teerã', 'Madri'])
  expect(['TW', 'ZW', 'BW'].map((id) => pt(id).nome)).toEqual(['Taiwan', 'Zimbábue', 'Botsuana'])
  const e = iniciarDigitar([{ id: 'Moscou', nome: 'Moscou' }], outrosNomesCapitais(pt('RU'), 'pt'))
  for (const nome of ['Moscou', 'Moscovo', 'Moscow']) expect(tentar(e, nome).id, nome).toBe('Moscou')
  for (const nome of ['Zimbabwe', 'Zimbábue']) expect(responde('pt', nome), nome).toBe('ZW')
  expect(responde('pt', 'Países Baixos')).toBe('NL')
})

it('estados dos EUA: vale a sigla, o nome em inglês e as outras formas em português', () => {
  const estados = Object.entries(ESTADOS_PT).map(([id, nome]) => ({ id, nome }))
  for (const [texto, id] of [['NY', '36'], ['New York', '36'], ['Nova York', '36'], ['Nova Iorque', '36'], ['New Jersey', '34'], ['Nova Jérsia', '34'], ['Nova Hampshire', '33'], ['Louisiana', '22'], ['West Virginia', '54']]) expect(tentar(iniciarDigitar(estados, APELIDOS_EUA), texto).id, texto).toBe(id)
})
