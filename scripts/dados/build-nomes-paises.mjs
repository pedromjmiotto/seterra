// Gera src/data/nomesPaisesCldr.json: nomes de países nos idiomas do app que não são pt, e os que trocam o nome oficial em en e es.
// Fonte: Unicode CLDR (Unicode License v3), na versão que vem com o Node. Fica em arquivo porque nem todo celular traz os 16 idiomas.
// Gera também src/data/nomesAceitos.json: outros nomes que o modo digitar aceita, do i18n-iso-countries (MIT) e das partes do nome do CLDR.
import { existsSync, readFileSync, writeFileSync } from 'node:fs'
import { normalizar } from '../../src/game/normalizar.ts'

const IDIOMAS = ['fr', 'de', 'it', 'nl', 'pl', 'ro', 'cs', 'sv', 'hu', 'id', 'sw', 'ha', 'yo', 'az', 'uz', 'fil']
// Nome curto do próprio CLDR, sem "Territórios": igual ao que o app usa em pt, en e es.
const CURTO = new Set(['PS'])
const codigos = Object.keys(JSON.parse(readFileSync('node_modules/i18n-iso-countries/langs/en.json', 'utf8')).countries)
const saida = {}
for (const l of IDIOMAS) {
  const nomes = (style) => new Intl.DisplayNames([l], { type: 'region', style, fallback: 'none' })
  if (nomes('long').resolvedOptions().locale !== l) throw new Error('o Node não tem o idioma ' + l)
  const [longo, curto] = [nomes('long'), nomes('short')]
  saida[l] = Object.fromEntries(codigos.map((a) => [a, (CURTO.has(a) ? curto : longo).of(a)]).filter(([, n]) => n))
}
// Em en e es o app usa o i18n-iso-countries (MIT), que traz alguns nomes na forma oficial ("Syrian Arab Republic", "Santa Sede"): nestes vale o nome comum do CLDR.
const COMUNS = { en: 'BN CN FM GM IR LA MD MK RU SX SY TW TZ VA', es: 'BJ BN CD CW KN KP KR LA PG SX SY VA' }
const pacoteDe = (l) => (existsSync(`node_modules/i18n-iso-countries/langs/${l}.json`) ? JSON.parse(readFileSync(`node_modules/i18n-iso-countries/langs/${l}.json`, 'utf8')).countries : {})
for (const [l, lista] of Object.entries(COMUNS)) {
  const cldr = new Intl.DisplayNames([l], { type: 'region', fallback: 'none' })
  saida[l] = Object.fromEntries(lista.split(' ').map((a) => [a, cldr.of(a)]))
}
writeFileSync('src/data/nomesPaisesCldr.json', JSON.stringify(saida) + '\n')
console.log('CLDR', process.versions.cldr, IDIOMAS.map((l) => `${l}:${Object.keys(saida[l]).length} PS=${saida[l].PS} MM=${saida[l].MM} CI=${saida[l].CI}`).join('\n'))

const doApp = new Set(JSON.parse(readFileSync('src/data/world.json', 'utf8')).flatMap((c) => c.subregioes.flatMap((s) => s.paises.map((x) => x.alpha2))))
const aceitos = {}
for (const l of [...IDIOMAS, 'en', 'es']) {
  const pacote = pacoteDe(l)
  const noApp = l in COMUNS ? { ...Object.fromEntries(Object.entries(pacote).map(([a, n]) => [a, [n].flat()[0]])), ...saida[l] } : saida[l]
  const oficial = new Map(Object.entries(noApp).map(([a, n]) => [normalizar(n), a]))
  const donos = new Map()
  for (const [a, nome] of Object.entries(noApp).filter(([a]) => doApp.has(a))) {
    // "Myanmar (Birmanie)" e "Burma, Miyamar" valem também por cada parte.
    const partes = /[(,]/.test(nome) ? nome.split(/[(),]/) : []
    for (const n of [...partes, pacote[a] ?? []].flat().map((x) => x.replace(/\s+/g, ' ').trim())) {
      const chave = normalizar(n)
      // Os dois Congos: o nome só com "Congo" não diz qual é.
      if (!chave || oficial.has(chave) || (/^C[DG]$/.test(a) && !chave.includes(' '))) continue
      donos.set(chave, [...(donos.get(chave) ?? []), [n, a]])
    }
  }
  // Nome que serve a dois países não entra.
  aceitos[l] = Object.fromEntries([...donos.values()].filter((v) => new Set(v.map(([, a]) => a)).size === 1).map(([v]) => v))
}
writeFileSync('src/data/nomesAceitos.json', JSON.stringify(aceitos) + '\n')
console.log('nomes aceitos', Object.entries(aceitos).map(([l, x]) => `${l}:${Object.keys(x).length}`).join(' '))
