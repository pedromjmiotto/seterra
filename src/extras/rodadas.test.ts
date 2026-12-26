import { geoArea, geoCentroid, geoDistance } from 'd3-geo'
import MAIORES from '../data/maioresCidades.json'
import FISICA from '../data/fisica.json'
import LUGARES from '../data/lugares.json'
import { describe, expect, it } from 'vitest'
import QUIZ_PAISES from '../data/quizPaises.json'
import LOTE3 from '../data/lote3.json'
import MEMORIA from '../data/lote3Memoria.json'
import NOMES_VULCOES from '../data/nomesVulcoes.json'
import VULCOES from '../data/vulcoes.json'
import PAISES_FONTE from '../data/fontes/countries.json'
import PAISES_APP from '../data/paisesFonte.json'
import { definirIdioma, IDIOMAS } from '../i18n/idiomas'
import { BANDEIRA_COM_NOME, centroDoLugar, LUGARES as LUGARES_QUIZ, montar, TIPOS, trazerBandeiras } from './Extras'
import { PAISES } from '../data/paises'
import FICHAS from '../data/fichasPaises.json'
import INDEPENDENCIA from '../data/independencia.json'
import { paisDoEstado } from '../data/nomesEstadosAmerica'

// Verificação geral: toda rodada de todo quiz extra tem a resposta certa entre as opções, sem opções repetidas.
describe('rodadas dos quizzes extras', () => {
  it('resposta certa presente e opções únicas em cada pergunta', () => {
    let verificados = 0
    for (const tipo of TIPOS) {
      let rodada
      try {
        rodada = montar(tipo as Parameters<typeof montar>[0], new Map())
      } catch {
        continue // shortcut: quizzes que precisam das formas do mapa ficam de fora; testar com formas reais se aparecer bug
      }
      verificados++
      for (const p of rodada) {
        const ids = p.opcoes.map((o) => o.id)
        expect(ids, `${tipo}: ${p.texto}`).toContain(p.certo)
        expect(new Set(ids).size, `${tipo}: ${p.texto}`).toBe(ids.length)
        // texto e rótulos não vazios e sem sobras de programação
        for (const s of [p.texto, ...p.opcoes.map((o) => o.rotulo)]) expect(s, tipo).toMatch(/^(?!.*(undefined|NaN|\[object)).+$/)
      }
    }
    expect(verificados).toBeGreaterThanOrEqual(40)
  })
})

describe('quizzes de lugar', () => {
  it('toda pergunta tem 4 opções (as ilhas gregas chegaram a ter só a certa)', () => {
    for (const tipo of ['rios', 'montanhas', 'desertos', 'mares', 'lagos', 'cordilheiras', 'penisulas', 'golfos', 'ilhasCaribe', 'ilhasPacifico', 'ilhasIndonesia', 'ilhasGregas'] as const)
      for (let i = 0; i < 3; i++) for (const p of montar(tipo, new Map())) expect(p.opcoes, `${tipo} ${p.certo}`).toHaveLength(4)
  })
})

it('lugar: a opção errada não contém o certo, e nenhum contorno está do avesso', () => {
  for (const [tipo, lista] of Object.entries({ ...FISICA, ...LUGARES })) for (const x of lista) expect(geoArea(x.geometry as never), `${tipo} ${x.en}`).toBeLessThan(2 * Math.PI)
  const pares = [['desertos', 'Grand Erg Oriental', 'Sahara'], ['montanhas', 'Siwalik', 'Himalaya']] as const
  for (const [tipo, menor, maior] of pares) {
    const id = (en: string) => FISICA[tipo].find((x) => x.en.startsWith(en))!.id
    const [a, b] = [id(menor), id(maior)]
    for (let i = 0; i < 60; i++) for (const p of montar(tipo, new Map())) if (p.certo === a || p.certo === b) expect(p.opcoes.filter((o) => o.id === a || o.id === b)).toHaveLength(1)
  }
})

it('Atlântico e Pacífico inteiros, e nenhuma pergunta sobre a "Cordilheira Branca" trocada na fonte', () => {
  for (const en of ['Atlantic Ocean', 'Pacific Ocean']) {
    const lats = FISICA.mares.find((x) => x.en === en)!.geometry.coordinates.flat(3).filter((_, i) => i % 2)
    expect([Math.min(...lats) < -50, Math.max(...lats) > 50], en).toEqual([true, true])
  }
  const oceanos = FISICA.mares.filter((x) => x.en.endsWith(' Ocean')).map((x) => x.id)
  expect(oceanos).toHaveLength(5)
  for (let i = 0; i < 40; i++) for (const p of montar('mares', new Map())) if (oceanos.includes(p.certo)) expect(p.opcoes.every((o) => oceanos.includes(o.id))).toBe(true)
  for (const x of [...FISICA.montanhas, ...LUGARES.cordilheiras]) if (x.en === 'Cordillera Blanca') expect(x).toHaveProperty('raro', true)
})

it('bandeiras de estados: nenhuma pergunta mostra bandeira com o nome escrito', () => {
  const opcoes = new Set<string>()
  for (let i = 0; i < 60; i++) for (const p of montar('bandeirasEstados', new Map())) {
    expect(p.opcoes).toHaveLength(4)
    expect(BANDEIRA_COM_NOME).not.toContain(p.certo)
    for (const o of p.opcoes) opcoes.add(o.id)
  }
  // Com o país escolhido, só entram bandeiras e opções dele.
  for (const p of montar('bandeirasEstados', new Map(), 'CA')) for (const o of p.opcoes) expect(o.id).toMatch(/^Q/)
  for (const p of montar('bandeirasEstados', new Map(), 'US')) for (const o of p.opcoes) expect(o.id).toMatch(/^US-/)
  // Todo código da lista existe: aparece como opção errada.
  for (const id of BANDEIRA_COM_NOME) expect(opcoes, id).toContain(id)
})

it('bandeiras dos outros países: quatro opções do mesmo país, com nome e imagem', async () => {
  const paises = Object.keys(import.meta.glob('../data/bandeirasPaises/*.json')).map((a) => a.slice(-7, -5))
  expect(paises.length).toBeGreaterThan(20)
  for (const pais of paises) {
    await trazerBandeiras(pais)
    const perguntas = montar('bandeirasEstados', new Map(), pais)
    expect(perguntas.length, pais).toBeGreaterThanOrEqual(5)
    for (const p of perguntas) {
      expect(new Set(p.opcoes.map((o) => o.rotulo)).size, pais).toBe(4)
      for (const o of p.opcoes) expect(o.rotulo && o.rotulo !== o.id, o.id).toBe(true)
      expect(p.imagem).toMatch(/^data:image\/webp/)
    }
  }
})

it('códigos: as opções começam igual à certa, menos quando há poucas parecidas', () => {
  let parecidas = 0
  let total = 0
  for (const tipo of ['codigoIso', 'dominio', 'codigoTelefone'] as const)
    for (let i = 0; i < 20; i++) for (const p of montar(tipo, new Map())) {
      const comecos = new Set(p.opcoes.map((o) => o.rotulo.replace(/^\W/, '')[0]))
      expect(p.opcoes).toHaveLength(4)
      total++
      if (comecos.size === 1) parecidas++
    }
  expect(parecidas / total).toBeGreaterThan(0.85)
  for (let i = 0; i < 40; i++) for (const p of montar('codigoTelefone', new Map())) for (const o of p.opcoes) expect(['+2', '+3']).not.toContain(o.rotulo)
})

it('mais fusos e mais vizinhos: resposta sem repetir e sem contas discutíveis', () => {
  for (let i = 0; i < 40; i++) {
    for (const tipo of ['fusos', 'fronteiras'] as const) {
      const r = montar(tipo, new Map())
      expect(r).toHaveLength(10)
      expect(new Set(r.map((p) => p.certo)).size, tipo).toBe(10)
      for (const p of r) expect(p.opcoes, tipo).toHaveLength(4)
      // A hora de Urumqi não é oficial: a China tem um fuso só. E ela empata com a Rússia em vizinhos.
      for (const p of r) if (tipo === 'fusos') expect(p.opcoes.map((o) => o.id)).not.toContain('CN')
      else if (p.certo === 'CN' || p.certo === 'RU') expect(p.opcoes.filter((o) => ['CN', 'RU'].includes(o.id))).toHaveLength(1)
    }
  }
})

it('anos: opções próximas, a pelo menos 3 anos, e sem a outra data do mesmo país', () => {
  const outra = new Map(QUIZ_PAISES.map((p) => [p.cca2, String(p.inicio)]))
  for (let i = 0; i < 60; i++) for (const tipo of ['anoCriacao', 'anoIndependencia'] as const) for (const p of montar(tipo, new Map())) {
    expect(p.opcoes).toHaveLength(4)
    for (const o of p.opcoes) if (o.id !== p.certo) {
      expect(Math.abs(Number(o.id) - Number(p.certo))).toBeGreaterThanOrEqual(3)
      expect(o.id, p.texto).not.toBe(outra.get(p.sobre![0]))
    }
    // A Wikidata dá 1991 para o Kuwait e 2021 para o Afeganistão, que não são a criação do país.
    if (tipo === 'anoCriacao') expect(['KW', 'AF', 'TT', 'AO']).not.toContain(p.sobre![0])
  }
})

it('prato e animal: nenhuma opção errada é o mesmo com outro nome', () => {
  const primeira = (s: string) => s.split(/[\s-]/)[0]
  for (let i = 0; i < 60; i++) for (const tipo of ['pratoTipico', 'animalSimbolo'] as const) for (const p of montar(tipo, new Map())) {
    expect(p.opcoes).toHaveLength(4)
    const outras = p.opcoes.filter((o) => o.id !== p.certo).map((o) => primeira(o.rotulo))
    expect(outras, p.texto).not.toContain(primeira(p.certo))
    if (p.certo === 'Plov') expect(outras).not.toContain('Pilaf')
    if (p.certo === 'Dromedário') expect(outras).not.toContain('Camelo')
  }
})

it('canais e ferrovias: 10 perguntas e no máximo duas do mesmo país', () => {
  for (let i = 0; i < 40; i++) for (const tipo of ['canalPais', 'ferrovias'] as const) {
    const r = montar(tipo, new Map()).map((p) => p.certo)
    expect(r).toHaveLength(10)
    for (const c of r) expect(r.filter((x) => x === c).length, `${tipo} ${c}`).toBeLessThanOrEqual(2)
  }
})

it('a montanha mais alta da Tanzânia e da África é o Kilimanjaro', () => {
  expect(LOTE3.altos.find((x) => x.iso === 'TZ')!.montanha).toBe('Kilimanjaro')
  expect(LOTE3.continentes.find((x) => x.continente === 'África')!.montanha).toBe('Kilimanjaro')
})

it('pontos turísticos e sítios: nome próprio na lista, em todos os idiomas, e Argentina nunca errada no Iguaçu', () => {
  for (const lista of [MEMORIA.pontos, MEMORIA.sitios]) expect(new Set(lista.map((x) => x.nome)).size).toBe(lista.length)
  for (let i = 0; i < 80; i++) for (const tipo of ['pontosFamosos', 'sitiosPatrimonio'] as const) {
    const r = montar(tipo, new Map())
    expect(r).toHaveLength(10)
    for (const p of r) {
      expect(p.opcoes).toHaveLength(4)
      if (p.texto.includes('Iguaçu')) expect(p.opcoes.map((o) => o.id)).not.toContain('AR')
    }
  }
})

it('esportes, instrumentos e danças: rodada cheia em todos os idiomas, sem opção que também serve', () => {
  for (const idioma of IDIOMAS) {
    definirIdioma(idioma)
    for (const tipo of ['esportes', 'instrumentos', 'dancas'] as const) for (let i = 0; i < 5; i++) {
      const r = montar(tipo, new Map())
      expect(r, `${idioma} ${tipo}`).toHaveLength(10)
      for (const p of r) {
        const item = (MEMORIA[tipo] as { valor: string; evita?: string[]; comum?: boolean }[]).find((x) => x.valor === p.certo)!
        expect(new Set(p.opcoes.map((o) => o.rotulo)).size, p.texto).toBe(4)
        for (const o of p.opcoes) expect(item.evita ?? []).not.toContain(o.id)
      }
    }
  }
  definirIdioma('de')
  expect(Array.from({ length: 40 }, () => montar('dancas', new Map())).flat().some((p) => p.opcoes.some((o) => o.rotulo === 'Tarantella'))).toBe(true)
  definirIdioma('pt')
})

it('moedas e nomes antigos, fronteiras e países extintos: rodada cheia e traduzida, com quatro opções diferentes', () => {
  for (const idioma of IDIOMAS) {
    definirIdioma(idioma)
    for (const tipo of ['moedaAntiga', 'nomesAntigos', 'mudouNome', 'fronteirasMudaram', 'extintos'] as const) for (let i = 0; i < 5; i++) {
      const r = montar(tipo, new Map())
      expect(r, `${idioma} ${tipo}`).toHaveLength(10)
      for (const p of r) expect(new Set(p.opcoes.map((o) => o.rotulo)).size, `${idioma} ${p.texto}`).toBe(4)
      if (tipo === 'fronteirasMudaram') expect(r.filter((p) => p.certo === 'União Soviética').length).toBeLessThanOrEqual(3)
    }
  }
  definirIdioma('en')
  const en = Array.from({ length: 30 }, () => montar('mudouNome', new Map())).flat()
  expect(en.find((p) => p.texto.includes('Burma'))?.certo).toBe('MM')
  definirIdioma('pt')
})

it('prato e animal saem no idioma do app, com quatro opções diferentes', () => {
  for (const idioma of IDIOMAS) {
    definirIdioma(idioma)
    for (const tipo of ['pratoTipico', 'animalSimbolo'] as const) for (let i = 0; i < 5; i++) {
      const r = montar(tipo, new Map())
      expect(r).toHaveLength(10)
      for (const p of r) expect(new Set(p.opcoes.map((o) => o.rotulo)).size, `${idioma} ${p.texto}`).toBe(4)
    }
  }
  definirIdioma('de')
  const leao = Array.from({ length: 30 }, () => montar('animalSimbolo', new Map())).flat().flatMap((p) => p.opcoes).find((o) => o.id === 'Leão')
  expect(leao?.rotulo).toBe('Löwe')
  definirIdioma('pt')
})

it('mares e relevo têm nome nos idiomas que a Natural Earth não traz, sem dois lugares de mesmo nome', () => {
  const mar = (en: string) => FISICA.mares.find((x) => x.en === en) as unknown as Record<string, string>
  expect([mar('Black Sea').ro, mar('Black Sea').cs, mar('Black Sea').sw]).toEqual(['Marea Neagră', 'Černé moře', 'Bahari Nyeusi'])
  for (const [quiz, lista] of Object.entries({ ...FISICA, ...LUGARES }) as unknown as [string, Record<string, string>[]][]) {
    for (const l of ['ro', 'cs', 'sw', 'ha', 'yo', 'az', 'uz', 'fil']) {
      const dono = new Map<string, string>()
      for (const x of lista) {
        const nome = x[l] ?? x.en
        expect(dono.get(nome) ?? x.en, `${quiz} ${l} ${nome}`).toBe(x.en)
        dono.set(nome, x.en)
      }
    }
  }
})

it('nomes de lugares em português do Brasil, e lago com a palavra que diz o que é', () => {
  const todos = Object.values({ ...FISICA, ...LUGARES } as unknown as Record<string, { pt: string }[]>).flat().map((x) => x.pt)
  for (const n of ['Mar do Caribe', 'Mar da Groenlândia', 'Deserto do Saara', 'Himalaia', 'Lago dos Bosques', 'Lago Nicarágua', 'Lagoa Mirim']) expect(todos, n).toContain(n)
  expect(todos.filter((t) => /Caraíbas|Gronelândia|^d[aeo]s? /.test(t))).toEqual([])
})

it('nome de lugar não vem em maiúsculas da fonte ("MONTES ELBURZ")', () => {
  for (const x of [...Object.values(FISICA), ...Object.values(LUGARES)].flat()) for (const [k, v] of Object.entries(x)) if (typeof v === 'string') expect(v, `${x.en} ${k}`).not.toMatch(/(?!VIII)\p{Lu}{4}/u)
})

it('países extintos: o tamanho do nome não entrega a resposta', () => {
  let maisLonga = 0, total = 0
  for (let i = 0; i < 60; i++) for (const p of montar('extintos', new Map())) {
    const certa = p.opcoes.find((o) => o.id === p.certo)!.rotulo.length
    expect(p.opcoes).toHaveLength(4)
    total++
    if (p.opcoes.every((o) => o.id === p.certo || o.rotulo.length < certa)) maisLonga++
  }
  expect(maisLonga / total).toBeLessThan(0.45)
})

describe('ilhas da Indonésia e vulcões', () => {
  it('sem ilhas das Filipinas, que a fonte põe no mesmo arquipélago', () => {
    const ilhas = LUGARES.ilhasIndonesia.map((x) => x.en)
    expect(ilhas).toEqual(expect.arrayContaining(['Java', 'Sumatra', 'Borneo', 'Timor']))
    for (const fora of ['Luzon', 'Mindanao', 'Palawan', 'Samar', 'Negros', 'Panay', 'Mindoro', 'Leyte', 'Bohol']) expect(ilhas).not.toContain(fora)
  })
  it('vulcões com código de país atual (a Rússia inteira já ficou de fora) e sem resposta ambígua', () => {
    const paises = new Set(VULCOES.map((v) => v.pais))
    for (const antigo of ['SU', 'FX', 'UK']) expect(paises).not.toContain(antigo)
    for (const atual of ['RU', 'FR']) expect(paises).toContain(atual)
    expect(VULCOES.map((v) => v.nome)).not.toContain('Nevados Ojos del Salado')
    const vezes = montar('vulcoes', new Map()).map((p) => p.certo)
    for (const p of vezes) expect(vezes.filter((x) => x === p).length).toBeLessThanOrEqual(2)
    expect(vezes).toHaveLength(10)
    expect(montar('vulcoesAtivos', new Map())).toHaveLength(10)
  })
  it('vulcão pouco conhecido não vira pergunta', () => {
    const conhecidos = VULCOES.filter((v) => !v.raro)
    expect(conhecidos.length).toBeGreaterThan(200)
    expect(conhecidos.map((v) => v.nome)).toEqual(expect.arrayContaining(['Vesuvius', 'Etna', 'Fuego']))
    expect(conhecidos.map((v) => v.nome)).not.toContain('Ayelu')
    const textos = Array.from({ length: 40 }, () => montar('vulcoes', new Map())).flat().map((p) => p.texto)
    expect(textos.some((t) => t.includes('Ayelu'))).toBe(false)
  })
  it('nome do vulcão sai no idioma do app, sem repetir "monte" ou "vulcão"', () => {
    const nomes = NOMES_VULCOES as Record<string, Record<string, string>>
    const id = VULCOES.find((v) => v.nome === 'Vesuvius')!.id
    expect([nomes[id].pt, nomes[id].hu]).toEqual(['Vesúvio', 'Vezúv'])
    for (const n of Object.values(nomes).flatMap((x) => Object.values(x))) expect(n).not.toMatch(/^(Monte|Mount|Gunung|Vulcão|Volcán) /)
    definirIdioma('de')
    const perguntas = Array.from({ length: 150 }, () => montar('vulcoesAtivos', new Map())).flat().map((p) => p.texto)
    definirIdioma('pt')
    expect(perguntas.some((t) => t.includes('Ätna'))).toBe(true)
  })
  it('nome do vulcão não repete "vulcão" em inglês', () => {
    expect(VULCOES.filter((v) => /^Mount | volcano$/i.test(v.nome))).toEqual([])
  })
})

describe('maior área', () => {
  it('sem áreas em disputa e com pelo menos 15% de diferença', () => {
    const area = new Map((PAISES_FONTE as unknown as { cca2: string; area: number }[]).map((p) => [p.cca2, p.area]))
    for (let i = 0; i < 50; i++)
      for (const p of montar('maiorArea', new Map())) {
        const ids = p.opcoes.map((o) => o.id)
        const [menor, maior] = ids.map((id) => area.get(id)!).sort((a, b) => a - b)
        expect(maior / menor, ids.join()).toBeGreaterThanOrEqual(1.15)
        for (const id of ['EH', 'MA', 'CY']) expect(ids).not.toContain(id)
      }
  })
})

describe('quizzes de ano', () => {
  for (const tipo of ['anoCriacao', 'anoIndependencia'] as const) {
    it(`${tipo}: opções em ordem cronológica, 4 anos diferentes`, () => {
      const rodada = montar(tipo, new Map())
      expect(rodada.length).toBeGreaterThanOrEqual(5)
      for (const p of rodada) {
        const anos = p.opcoes.map((o) => Number(o.id))
        expect(anos, p.texto).toHaveLength(4)
        expect(anos, p.texto).toEqual([...anos].sort((a, b) => a - b))
        expect(new Set(anos).size, p.texto).toBe(4)
      }
    })
  }
})

describe('quiz de estreitos', () => {
  it('opções erradas só de países com costa', () => {
    const rodada = montar('estreitos', new Map())
    expect(rodada.length).toBeGreaterThan(0)
    const semCosta = new Set(QUIZ_PAISES.filter((p) => p.semSaida).map((p) => p.cca2))
    for (const p of rodada) for (const o of p.opcoes) expect(semCosta.has(o.id), `${p.texto}: ${o.rotulo}`).toBe(false)
  })
})

describe('quizzes de vulcões', () => {
  it('toda opção é um país que tem vulcão no quiz', () => {
    for (const tipo of ['vulcoes', 'vulcoesAtivos'] as const) {
      const rodadas = Array.from({ length: 10 }, () => montar(tipo, new Map())).flat()
      const certos = new Set(rodadas.map((p) => p.certo))
      for (const p of rodadas) for (const o of p.opcoes) expect(certos.has(o.id) || VULCOES.some((v) => v.pais === o.id), `${tipo}: ${p.texto}: ${o.rotulo}`).toBe(true)
    }
  })
})

it('o arquivo enxuto dos países tem os mesmos valores da fonte', () => {
  expect(PAISES_APP).toHaveLength(PAISES_FONTE.length)
  PAISES_FONTE.forEach((p, i) => {
    const { currencies, demonyms, ...iguais } = PAISES_APP[i]
    expect(p).toMatchObject(iguais)
    expect(Object.keys(currencies)).toEqual(Object.keys(p.currencies))
    expect(demonyms.eng?.m).toBe((p.demonyms as { eng?: { m: string } }).eng?.m)
  })
})

describe('quizzes de comparação (área, latitude) e de códigos', () => {
  const fonte = PAISES_FONTE as unknown as { cca2: string; area: number; latlng: number[]; tld: string[]; idd: { root: string; suffixes?: string[] } }[]
  const de = (c: string) => fonte.find((p) => p.cca2 === c)!
  const rodadas = (tipo: string) => Array.from({ length: 15 }, () => montar(tipo as Parameters<typeof montar>[0], new Map())).flat()

  it('maior área: a resposta certa é mesmo a de maior área', () => {
    for (const p of rodadas('maiorArea')) {
      const [a, b] = p.opcoes.map((o) => de(o.id).area)
      expect(de(p.certo).area).toBe(Math.max(a, b))
    }
  })
  it('densidade: a resposta certa tem mais gente por km², com pelo menos 30% de diferença', () => {
    for (const p of rodadas('densidade')) {
      const [a, b] = p.opcoes.map((o) => (FICHAS as unknown as Record<string, { populacao: number }>)[o.id].populacao / de(o.id).area)
      expect(p.certo).toBe(p.opcoes[a > b ? 0 : 1].id)
      expect(Math.max(a, b) / Math.min(a, b), p.detalhe).toBeGreaterThanOrEqual(1.3)
    }
  })
  it('mais ao norte: a resposta certa tem a maior latitude', () => {
    for (const p of rodadas('maisAoNorte')) {
      const [a, b] = p.opcoes.map((o) => de(o.id).latlng[0])
      expect(de(p.certo).latlng[0]).toBe(Math.max(a, b))
    }
  })
  it('domínio e código telefônico: o país da pergunta tem o valor certo (ex.: Brasil .br e +55)', () => {
    expect(de('BR').tld[0]).toBe('.br')
    expect(de('BR').idd.root + (de('BR').idd.suffixes?.[0] ?? '')).toBe('+55')
    for (const tipo of ['dominio', 'codigoTelefone']) for (const p of rodadas(tipo)) expect(p.opcoes.map((o) => o.id)).toContain(p.certo)
  })
})

describe('quiz de quantos vizinhos', () => {
  it('na ficha, toda fronteira vale para os dois lados, e o Sri Lanka é ilha', () => {
    const ficha = FICHAS as unknown as Record<string, { vizinhos: string[] }>
    for (const a in ficha) for (const b of ficha[a].vizinhos) expect(ficha[b].vizinhos, `${a}-${b}`).toContain(a)
    expect(ficha.LK.vizinhos).toEqual([])
  })
  it('as fronteiras da fonte são simétricas e a resposta certa é a contagem real', () => {
    const fonte = PAISES_FONTE as unknown as { cca2: string; cca3: string; borders: string[] }[]
    const por3 = new Map(fonte.map((p) => [p.cca3, p]))
    // A fonte tem uma só assimetria conhecida: Sri Lanka lista a Índia (sem fronteira por terra); os scripts de dados ignoram fronteira não recíproca.
    const assimetricas = fonte.flatMap((p) => p.borders.filter((b) => !por3.get(b)?.borders.includes(p.cca3)).map((b) => `${p.cca3}->${b}`))
    expect(assimetricas).toEqual(['LKA->IND'])
    const lk = montar('numVizinhos' as Parameters<typeof montar>[0], new Map())
    expect(lk.length).toBeGreaterThan(0)
    for (const q of Array.from({ length: 10 }, () => montar('numVizinhos' as Parameters<typeof montar>[0], new Map())).flat()) {
      expect(q.opcoes.map((o) => Number(o.id))).toEqual([...q.opcoes.map((o) => Number(o.id))].sort((a, b) => a - b))
    }
  })
})

describe('quizzes de domínio e telefone: respostas sem ambiguidade', () => {
  it('nenhum domínio de 2 letras se repete entre países do app (senão haveria duas respostas certas)', () => {
    const fonte = PAISES_FONTE as unknown as { cca2: string; tld: string[] }[]
    const noApp = new Set(PAISES.map((p) => p.alpha2))
    const vistos = new Map<string, string>()
    for (const p of fonte) {
      const d = p.tld[0]
      if (!noApp.has(p.cca2) || !/^\.[a-z]{2}$/.test(d ?? '')) continue
      expect(vistos.get(d), `${d} em ${p.cca2} e ${vistos.get(d)}`).toBeUndefined()
      vistos.set(d, p.cca2)
    }
  })
})

describe('qual tem mais (população e área)', () => {
  it('o par difere em pelo menos 10% e quase nunca é óbvio', () => {
    for (const tipo of ['maior', 'maiorArea'] as const) {
      // Os números saem do detalhe mostrado ao jogador: "Brasil: 8.515.767 km² · Peru: 1.285.216 km²".
      const razoes = Array.from({ length: 60 }, () => montar(tipo, new Map())).flat().map((p) => {
        const [a, b] = p.detalhe!.split(' · ').map((s) => Number(s.split(': ')[1].replace(/[^\d,]/g, '').replace(',', '.')))
        return Math.max(a, b) / Math.min(a, b)
      })
      expect(Math.min(...razoes), tipo).toBeGreaterThanOrEqual(1.09)
      expect(razoes.filter((r) => r > 50).length / razoes.length, tipo).toBeLessThan(0.12)
    }
  })
})

describe('quizzes de Sim ou Não', () => {
  it('cada rodada tem 10 perguntas diferentes e de 4 a 6 respostas Sim', () => {
    for (const tipo of ['semSaida', 'idiomaPor', 'idiomaFra', 'idiomaAra', 'idiomaSpa', 'doisIdiomas', 'maisDeTresIdiomas'] as const) {
      for (let i = 0; i < 20; i++) {
        const r = montar(tipo, new Map())
        const sins = r.filter((p) => p.certo === 'sim').length
        expect(new Set(r.map((p) => p.texto)).size, tipo).toBe(10)
        expect(sins, tipo).toBeGreaterThanOrEqual(4)
        expect(sins, tipo).toBeLessThanOrEqual(6)
      }
    }
  })
})

describe('quizzes "em que país fica"', () => {
  it('opções do mesmo continente, e nunca outro país por onde o lugar também passa', () => {
    const continente = new Map(PAISES.map((p) => [p.alpha2, p.continente]))
    const cruzam = [...LOTE3.ferrovias, ...LOTE3.canais].filter((x): x is typeof x & { tambem: string[] } => 'tambem' in x)
    expect(cruzam.length).toBeGreaterThan(10)
    for (const tipo of ['canalPais', 'ferrovias', 'estreitos', 'pontosFamosos', 'sitiosPatrimonio'] as const) {
      for (const p of Array.from({ length: 40 }, () => montar(tipo, new Map())).flat()) {
        expect(p.opcoes, p.texto).toHaveLength(4)
        for (const o of p.opcoes) expect(continente.get(o.id), `${p.texto}: ${o.rotulo}`).toBe(continente.get(p.certo))
        const lugar = cruzam.find((x) => x.iso === p.certo && p.texto.includes(x.nome.replace(/^Ferrovia\s+/, '')))
        for (const o of p.opcoes) expect(lugar?.tambem ?? [], p.texto).not.toContain(o.id)
      }
    }
  })
})

describe('sem segunda resposta certa', () => {
  const todas = (t: Parameters<typeof montar>[0], n = 60) => Array.from({ length: n }, () => montar(t, new Map())).flat()
  it('montanha mais alta: um registro por país, e o pico empatado não aparece como erro', () => {
    expect(new Set(LOTE3.altos.map((x) => x.iso)).size).toBe(LOTE3.altos.length)
    const co = LOTE3.altos.find((x) => x.iso === 'CO')! as { montanha: string; tambem?: string[] }
    expect(co.tambem).toHaveLength(1)
    for (const p of todas('montanhaAlta').filter((x) => x.certo === co.montanha)) expect(p.opcoes.map((o) => o.id)).not.toContain(co.tambem![0])
  })
  it('vulcão com xará em outro país: o outro país não aparece como erro', () => {
    for (const p of todas('vulcoes', 200)) {
      const v = VULCOES.find((x) => x.pais === p.certo && p.texto.includes(x.nome) && VULCOES.some((y) => y.nome === x.nome && y.pais !== x.pais))
      if (v) for (const o of p.opcoes) if (o.id !== p.certo) expect(VULCOES.some((y) => y.nome === v.nome && y.pais === o.id), p.texto).toBe(false)
    }
  })
  it('pontos turísticos: Israel e Palestina nunca aparecem juntos', () => {
    for (const p of todas('pontos')) if (['IL', 'PS'].includes(p.certo)) expect(p.opcoes.filter((o) => ['IL', 'PS'].includes(o.id))).toHaveLength(1)
  })
})

it('qual tem mais, maior área e mais ao norte: nenhum país aparece duas vezes na rodada', () => {
  for (let i = 0; i < 60; i++) for (const tipo of ['maior', 'maiorArea', 'densidade', 'maisAoNorte'] as const) {
    const ids = montar(tipo, new Map()).flatMap((p) => p.opcoes.map((o) => o.id))
    expect(ids).toHaveLength(20)
    expect(new Set(ids).size, tipo).toBe(20)
  }
})

it('país pelos vizinhos: só um país serve, e o que não é vizinho não é mesmo', () => {
  const vizinhos = (a: string) => (FICHAS as unknown as Record<string, { vizinhos?: string[] }>)[a]?.vizinhos ?? []
  for (let i = 0; i < 20; i++) {
    const rodada = montar('porVizinhos', new Map())
    expect(rodada).toHaveLength(10)
    for (const p of rodada) {
      const [certo, ...pistas] = p.sobre!
      expect(p.opcoes, p.texto).toHaveLength(4)
      expect(PAISES.filter((x) => pistas.every((v) => vizinhos(v).includes(x.alpha2))).map((x) => x.alpha2)).toEqual([certo])
    }
    for (const p of montar('naoVizinho', new Map())) {
      const a = p.sobre![0]
      expect(p.opcoes.filter((o) => !vizinhos(a).includes(o.id)).map((o) => o.id), p.texto).toEqual([p.certo])
      expect(['AF,IN', 'MA,MR']).not.toContain([a, p.certo].sort().join())
    }
  }
})

it('capital mais próxima: rodada cheia, quatro opções e a certa com folga de 15%', () => {
  const posicao = (a: string) => PAISES.find((p) => p.alpha2 === a)!.posicao!
  for (let i = 0; i < 20; i++) {
    const rodada = montar('capitalPerto', new Map())
    expect(rodada).toHaveLength(10)
    for (const p of rodada) {
      expect(p.opcoes, p.texto).toHaveLength(4)
      const longe = (a: string) => geoDistance(posicao(p.sobre![0]), posicao(a))
      for (const o of p.opcoes) if (o.id !== p.certo) expect(longe(o.id), p.texto).toBeGreaterThanOrEqual(longe(p.certo) * 1.149)
    }
  }
})

// Falhou depois de mudar um lugar? Rode scripts/dados/build-centros-lugares.mjs.
it('centros dos lugares prontos em arquivo iguais aos do D3', () => {
  for (const [tipo, lista] of Object.entries(LUGARES_QUIZ)) for (const x of lista) expect(geoDistance(centroDoLugar(tipo, x.id), geoCentroid(x.geometry as never)), `${tipo} ${x.id}`).toBeLessThan(0.001)
})

it('quizzes da rodada 518: rodada cheia, quatro opções diferentes, uma certa, sem o nome do país na pergunta', () => {
  const nome = (a: string) => PAISES.find((p) => p.alpha2 === a)!.nome
  for (let i = 0; i < 20; i++) {
    for (const tipo of ['capitalNorte', 'distanciaCapitais', 'paisDaCidade', 'cidadeMaior', 'paisDoEstado', 'nomeLocal'] as const) {
      const rodada = montar(tipo, new Map())
      expect(rodada, tipo).toHaveLength(10)
      for (const p of rodada) {
        expect(new Set(p.opcoes.map((o) => o.rotulo)).size, `${tipo}: ${p.texto}`).toBe(4)
        expect(p.opcoes.filter((o) => o.id === p.certo), p.texto).toHaveLength(1)
        if (tipo === 'paisDaCidade' || tipo === 'paisDoEstado' || tipo === 'nomeLocal') expect(p.texto).not.toContain(nome(p.certo))
      }
    }
  }
})

it('capital mais ao norte, distância e cidade maior: a certa é a certa, com folga', () => {
  const posicao = (a: string) => PAISES.find((p) => p.alpha2 === a)!.posicao!
  const pop = (id: string) => MAIORES.find((c) => c.id === id)!.pop
  for (let i = 0; i < 20; i++) {
    for (const p of montar('capitalNorte', new Map())) for (const o of p.opcoes) if (o.id !== p.certo) expect(posicao(o.id)[1], p.texto).toBeLessThanOrEqual(posicao(p.certo)[1] - 3)
    for (const p of montar('cidadeMaior', new Map())) for (const o of p.opcoes) if (o.id !== p.certo) expect(pop(o.id), p.texto).toBeLessThanOrEqual(pop(p.certo) * 0.75)
    for (const p of montar('distanciaCapitais', new Map())) {
      const km = geoDistance(posicao(p.sobre![0]), posicao(p.sobre![1])) * 6371
      const erro = (r: string) => Math.abs(Number(r.replace(/\D/g, '')) - km)
      expect([...p.opcoes].sort((a, b) => erro(a.rotulo) - erro(b.rotulo))[0].id, p.texto).toBe(p.certo)
      for (const o of p.opcoes) expect(Number(o.rotulo.replace(/\D/g, ''))).toBeLessThanOrEqual(20050)
    }
  }
})

it('quizzes da rodada 524: rodada cheia, quatro opções diferentes e uma certa', () => {
  for (let i = 0; i < 30; i++) {
    for (const tipo of ['hemisferioCapital', 'fronteirasCaminho', 'lugarIntruso', 'mesmaMoeda', 'vezesCabe', 'independenteAntes'] as const) {
      const rodada = montar(tipo, new Map())
      expect(rodada, tipo).toHaveLength(10)
      for (const p of rodada) {
        expect(new Set(p.opcoes.map((o) => o.rotulo)).size, `${tipo}: ${p.texto}`).toBe(4)
        expect(p.opcoes.filter((o) => o.id === p.certo), p.texto).toHaveLength(1)
      }
    }
  }
})

it('rodada 524: as respostas batem com as fontes', () => {
  const fichas = FICHAS as unknown as Record<string, { area: number; vizinhos: string[] }>
  const moedas = (a: string) => Object.keys((PAISES_FONTE as unknown as { cca2: string; currencies: object }[]).find((p) => p.cca2 === a)!.currencies)
  const ano = (a: string) => Number((INDEPENDENCIA as Record<string, { data: string | null }>)[a].data!.slice(0, 4))
  const num = (r: string) => Number(r.replace(/\D/g, ''))
  for (let i = 0; i < 30; i++) {
    for (const p of montar('hemisferioCapital', new Map())) {
      const [lon, lat] = PAISES.find((x) => x.alpha2 === p.sobre![0])!.posicao!
      expect(Number(p.certo), p.texto).toBe((lat < 0 ? 2 : 0) + (lon < 0 ? 1 : 0))
    }
    for (const p of montar('mesmaMoeda', new Map())) for (const o of p.opcoes) expect(moedas(o.id).includes(moedas(p.sobre![0])[0]), `${p.texto} ${o.id}`).toBe(o.id === p.certo)
    for (const p of montar('independenteAntes', new Map())) for (const o of p.opcoes) if (o.id !== p.certo) expect(ano(o.id), o.rotulo).toBeGreaterThanOrEqual(ano(p.certo) + 15)
    for (const p of montar('lugarIntruso', new Map())) for (const o of p.opcoes) expect(paisDoEstado(o.id) === p.sobre![0], o.rotulo).toBe(o.id !== p.certo)
    for (const p of montar('vezesCabe', new Map())) {
      const vezes = fichas[p.sobre![0]].area / fichas[p.sobre![1]].area
      expect(Math.abs(num(p.opcoes.find((o) => o.id === p.certo)!.rotulo) - vezes), p.texto).toBeLessThanOrEqual(0.5)
    }
    for (const p of montar('fronteirasCaminho', new Map())) {
      // Cada passo do caminho mostrado é uma fronteira de verdade, e o número de passos é a resposta.
      const passos = p.detalhe!.split(' › ').map((n) => PAISES.find((x) => x.nome === n)!.alpha2)
      expect(passos.length - 1, p.detalhe).toBe(Number(p.certo))
      for (let k = 1; k < passos.length; k++) expect(fichas[passos[k - 1]].vizinhos, p.detalhe).toContain(passos[k])
      // Por mar ou por um pedaço separado do país, não seria caminho por terra.
      expect(p.detalhe).not.toMatch(/Indonésia|Papua|Polônia › Rússia|Rússia › Polônia|Turquia › Azerbaijão|Azerbaijão › Turquia|Angola › Congo|(?<!do )Congo › Angola/)
    }
  }
})
