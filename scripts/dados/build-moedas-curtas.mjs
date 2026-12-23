// Gera src/data/moedasCurtas.json: o nome da moeda sem o gentílico ("Metical moçambicano" -> "Metical"), que entregava a resposta no quiz.
// Em sueco o país vem colado ("Fijidollar"). Só corta os nomes do CLDR que já estão em nomesMoedas.json; não cria nome. `tipo` junta moedas de mesmo nome (dólar, peso), para uma não ser opção errada da outra.
// Moeda de vários países (euro, franco CFA, dólar americano) fica com o nome inteiro. Fora: az, uz, ha e yo, em que a palavra muda de forma sem o país.
import { readFileSync, writeFileSync } from 'node:fs'
const ler = (f) => JSON.parse(readFileSync(f, 'utf8'))
const NOMES = ler('src/data/nomesMoedas.json')
const doJogo = new Set(ler('src/data/world.json').flatMap((c) => c.subregioes.flatMap((s) => s.paises.map((p) => p.alpha2))))
const FORA = ['az', 'uz', 'ha', 'yo']
// Moedas que são a única de mais de um país do jogo.
const usos = {}
for (const p of ler('src/data/fontes/countries.json')) {
  const c = Object.keys(p.currencies ?? {})
  if (doJogo.has(p.cca2)) for (const k of c) (usos[k] ??= []).push(c.length)
}
const codigos = Object.keys(usos).filter((c) => NOMES[c]?.en)
const compartilhada = (c) => usos[c].filter((n) => n === 1).length > 1
const plano = (t) => t.normalize('NFD').replace(/\p{M}/gu, '').toLowerCase()
const MESMO = { koruna: 'krone', krona: 'krone', riyal: 'rial', denar: 'dinar' }
const tipo = Object.fromEntries(codigos.map((c) => { const t = plano(NOMES[c].en.split(' ').at(-1)); return [c, MESMO[t] ?? t] }))
const parecido = (a, b) => {
  const d = Array.from({ length: a.length + 1 }, (_, i) => Array.from({ length: b.length + 1 }, (_, j) => (i ? (j ? 0 : i) : j)))
  for (let i = 1; i <= a.length; i++) for (let j = 1; j <= b.length; j++) d[i][j] = Math.min(d[i - 1][j] + 1, d[i][j - 1] + 1, d[i - 1][j - 1] + (a[i - 1] !== b[j - 1] ? 1 : 0))
  return 1 - d[a.length][b.length] / Math.max(a.length, b.length)
}
const saida = Object.fromEntries(codigos.map((c) => [c, { tipo: tipo[c], nomes: {} }]))
for (const l of Object.keys(NOMES.USD).filter((x) => !FORA.includes(x))) {
  const palavras = Object.fromEntries(codigos.map((c) => [c, (NOMES[c][l] ?? '').split(/[\s-]+/).filter(Boolean).map((w) => w.replace(/^.+dollar$/, 'dollar'))]))
  const tem = (c, w) => palavras[c].some((x) => plano(x) === plano(w))
  const maiusculas = codigos.filter((c) => /^\p{Lu}/u.test(NOMES[c][l] ?? '')).length > codigos.length / 2
  for (const c of codigos.filter((x) => !compartilhada(x))) {
    const irmas = codigos.filter((x) => tipo[x] === tipo[c])
    const notas = palavras[c].map((w) => {
      const perto = parecido(plano(w), tipo[c])
      const comum = irmas.length > 1 ? irmas.filter((x) => tem(x, w)).length / irmas.length - (3 * codigos.filter((x) => tipo[x] !== tipo[c] && tem(x, w)).length) / codigos.length : 0
      return { w, certeza: Math.max(perto, comum), nota: perto + comum }
    }).sort((a, b) => b.nota - a.nota)
    if (notas[0]?.certeza >= 0.5) saida[c].nomes[l] = maiusculas ? notas[0].w[0].toUpperCase() + notas[0].w.slice(1) : notas[0].w
  }
}
saida.MMK.nomes.pt = NOMES.MMK.pt.split(' ')[0] // "Quiate" é diferente demais de "kyat" para a regra
writeFileSync('src/data/moedasCurtas.json', JSON.stringify(saida) + '\n')
const linguas = Object.keys(NOMES.USD).filter((x) => !FORA.includes(x))
console.log(codigos.length, 'moedas; compartilhadas:', codigos.filter(compartilhada).join(' '))
for (const l of linguas) console.log(l, 'sem corte:', codigos.filter((c) => !compartilhada(c) && !saida[c].nomes[l]).map((c) => NOMES[c][l]).join(', ') || 'nenhuma')
