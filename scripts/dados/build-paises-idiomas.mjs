// Fronteiras (número de países vizinhos) e idiomas oficiais de cada país, de src/data/fontes/countries.json (mledoze/restcountries, ODbL).
// Idiomas: `idiomas` são os que a Wikidata também dá como oficiais; `duvida` são os que só uma das fontes traz ("?" = sem código ISO).
// Gera src/data/paisesIdiomas.json, usado pelos quizzes 232 e 234 a 239.
import { readFileSync, writeFileSync } from 'node:fs'
const paises = JSON.parse(readFileSync('src/data/fontes/countries.json', 'utf8'))
// Só vale a fronteira que os dois lados registram: a fonte põe a Índia como vizinha do Sri Lanka, que é uma ilha.
const reciproca = (p, c) => paises.find((x) => x.cca3 === c)?.borders?.includes(p.cca3)
const wikidata = JSON.parse(readFileSync('data/fontes/wikidata-idiomas-oficiais.json', 'utf8')).registros
// O mandarim (cmn) faz parte do chinês (zho), código que o countries.json usa.
const codigosDe = (r) => (r.codigos.includes('cmn') ? [...r.codigos, 'zho'] : r.codigos)
// countries.json registra o alemão da Áustria (bar) e da Suíça (gsw) como dialeto; o oficial na Wikidata é o alemão (deu).
const ALEMAO = ['bar', 'gsw']
const idiomasDe = (p) => {
  const fonte = Object.keys(p.languages ?? {}).map((c) => (ALEMAO.includes(c) ? 'deu' : c))
  const wd = wikidata.filter((r) => r.iso === p.cca2).map((r) => {
    // Item sem código ISO (grego, comoriano): casa pelo nome em inglês.
    const porNome = Object.entries(p.languages ?? {}).filter(([, n]) => n === r.nome).map(([c]) => c)
    return [...codigosDe(r), ...porNome]
  })
  const idiomas = fonte.filter((c) => wd.some((r) => r.includes(c)))
  const soWikidata = wd.filter((r) => !r.some((c) => fonte.includes(c))).map((r) => r.find((c) => c.length === 3) ?? '?')
  return { idiomas, duvida: [...fonte.filter((c) => !idiomas.includes(c)), ...soWikidata] }
}
// Correções do conhecimento do modelo, marcadas para revisão em DATA_SOURCES.md. `duvida` tira o país das perguntas que dependem da contagem.
const muitos = ['?', '?', '?']
const CORRECOES = {
  JM: { idiomas: ['eng'], duvida: ['jam'] }, // o patoá é o mais falado, mas não é oficial
  NO: { idiomas: ['nor', 'smi'], duvida: [] }, // bokmål e nynorsk são duas escritas do mesmo idioma
  ET: { duvida: ['orm', 'som', 'tir', 'aar'] }, // idiomas de trabalho do governo desde 2020
  LS: { duvida: muitos }, // a mudança de 2025 na constituição reconheceu outros idiomas
  // Reconhecem também as línguas indígenas, só na região de cada uma.
  PE: { duvida: muitos }, CO: { duvida: muitos }, VE: { duvida: ['vsl', ...muitos] }, EC: { duvida: ['jiv', ...muitos] }, MX: { duvida: ['nah', 'yua', ...muitos] }, NI: { duvida: muitos },
}
const saida = paises.filter((p) => p.cca2).map((p) => ({ cca2: p.cca2, fronteiras: (p.borders ?? []).filter((c) => reciproca(p, c)).length, ...idiomasDe(p), ...CORRECOES[p.cca2] }))
writeFileSync('src/data/paisesIdiomas.json', JSON.stringify(saida) + '\n')
console.log('paises:', saida.length, 'com 2 idiomas:', saida.filter((p) => p.idiomas.length === 2).length, 'com mais de 3:', saida.filter((p) => p.idiomas.length > 3).length)
