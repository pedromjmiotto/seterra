import { normalizar, variantes } from './normalizar'
import { salvar } from './salvar'
import { LOCALE_NUMEROS } from '../textos'
import PARTES from '../data/partesPaises.json'
// Lógica pura e progresso do modo Domínio EUA. Progresso por estado e por nível fica no localStorage.
export const NIVEIS = [5, 10, 20, 50]

type Parte = { estados: boolean; total: number; capitais: boolean; cidades: string[]; grupos?: string[][]; gruposCapitais?: number[] }
type Partes = Record<string, Parte>
// País de uma região só não tem quiz de estados: haveria uma resposta única.
export const temQuizEstados = (pais: string): boolean => (PARTES as Partes)[pais]?.estados ?? false
export const paisDaCidade = (unidade: string) => Object.keys(PARTES).find((a) => a !== 'US' && (PARTES as Partes)[a].cidades.includes(unidade))
export const gruposDe = (pais: string): string[][] => (PARTES as Partes)[pais]?.grupos ?? []
// Quiz de um grupo de estados: 'estados:BR:g1'.
export const chaveGrupo = (quiz: string, grupo?: number) => (grupo === undefined ? quiz : `${quiz}:g${grupo + 1}`)

export interface OpcaoNivel {
  pedido: number
  efetivo: number
}

// Estado com menos cidades que o pedido: o quiz usa todas.
export function opcoesNivel(disponiveis: number): OpcaoNivel[] {
  // Menos de 10: um nível só, com todas.
  if (disponiveis < 10) return [{ pedido: 10, efetivo: disponiveis }]
  return NIVEIS.map((pedido) => ({ pedido, efetivo: Math.min(pedido, disponiveis) }))
}

export interface Progresso {
  // De primeira. 'depois': achados depois de errar; ausente em registro antigo, que contava os dois juntos.
  acertos: number
  depois?: number
  total: number
  melhorTempoMs: number | null
}

// Fração do quiz: acerto de primeira vale 1, depois de errar vale meio.
export function fracao(p: { acertos: number; depois?: number; total: number }): number {
  return p.total > 0 ? (p.acertos + (p.depois ?? 0) / 2) / p.total : 0
}

// "99,5%": uma casa, arredondada para baixo para 100% só aparecer quando foi tudo de primeira.
export function porcento(f: number): string {
  return `${(Math.floor(f * 1000 + 1e-6) / 10).toLocaleString(LOCALE_NUMEROS)}%`
}

// Domínio de um estado: o melhor resultado entre os níveis já jogados (0 a 1).
export function fracaoDominio(progressos: Progresso[]): number {
  return progressos.reduce((m, p) => Math.max(m, fracao(p)), 0)
}

const chave = (fips: string, nivel: number) => `seterra:dominio:${fips}:${nivel}`

export function lerProgresso(fips: string, nivel: number): Progresso | null {
  try {
    const bruto = localStorage.getItem(chave(fips, nivel))
    // São milhares de leituras ao abrir a lista de um continente, quase todas de quiz nunca jogado.
    if (!bruto) return null
    const p = JSON.parse(bruto) as Progresso | null
    return Number.isFinite(p?.acertos) && Number.isFinite(p?.total) ? p : null
  } catch {
    return null
  }
}

export function dominioEstado(fips: string): number {
  return fracaoDominio(NIVEIS.flatMap((n) => lerProgresso(fips, n) ?? []))
}

// Guarda o melhor número de acertos e, se concluído, o menor tempo. Falha de armazenamento não quebra o jogo.
export function registrarProgresso(
  fips: string,
  nivel: number,
  r: { acertos: number; depois?: number; total: number; tempoMs: number; completo: boolean },
): void {
  try {
    const atual = lerProgresso(fips, nivel)
    const tempos = [atual?.melhorTempoMs, r.completo ? r.tempoMs : undefined].filter((t): t is number => t != null)
    // Fica a partida de maior pontuação. O registro antigo (inflado) é substituído.
    const melhor = atual?.depois !== undefined && fracao(atual) > fracao(r) ? atual : r
    const novo: Progresso = {
      acertos: melhor.acertos,
      depois: melhor.depois ?? 0,
      total: r.total,
      melhorTempoMs: tempos.length ? Math.min(...tempos) : null,
    }
    salvar(chave(fips, nivel), JSON.stringify(novo))
  } catch {
    // armazenamento indisponível: segue sem gravar
  }
}

// Variações de nome de cidade aceitas no modo digitar: St./Saint e Ft./Fort (sem acento e pontuação já é tratado por normalizar).
export function variantesCidade(nome: string): string[] {
  const trocas: [RegExp, string][] = [
    [/\bSt\.? /, 'Saint '],
    [/\bSaint /, 'St. '],
    [/\bFt\.? /, 'Fort '],
    [/\bFort /, 'Ft. '],
  ]
  const variantes = new Set([nome])
  for (const [de, para] of trocas) if (de.test(nome)) variantes.add(nome.replace(de, para))
  return [...variantes]
}

// Cada forma de um nome composto: "Biel/Bienne" vale "Biel" e "Bienne"; "Frankfurt (Oder)" vale "Frankfurt"; "Misato, Saitama" vale "Misato".
const formas = (nome: string) => nome.replace(/ *[([].*/, '').split('/').map((f) => f.replace(/,.*/, '').trim())

// 'outros': grafias que também valem, como a sem acento.
export function aliasesCidades(itens: { id: string; nome: string; outros?: string[] }[]): Record<string, string> {
  const r: Record<string, string> = {}
  for (const i of itens) for (const v of [...variantesCidade(i.nome), ...(i.outros ?? [])]) r[v] = i.id
  const usados = new Set(Object.keys(r).flatMap(variantes))
  const donos = new Map<string, Set<string>>()
  for (const i of itens) for (const f of formas(i.nome)) donos.set(normalizar(f), (donos.get(normalizar(f)) ?? new Set()).add(i.id))
  // Forma curta demais ("DF"), igual ao nome de outra cidade ou com dois donos não vale.
  for (const [f, ids] of donos) if (f.length > 2 && ids.size === 1 && !usados.has(f)) r[f] = [...ids][0]
  return r
}

// Modo digitar: aceita a unidade sem o tipo ("Santa Maria" para "Santa Maria Parish"), se não ficar ambíguo.
// No começo também: "Astracã" para "Oblast de Astracã", "Muharraq" para "Província de Muharraq".
const TIPO = /\s+(Parish|Province|District|Governorate|Region|County|Department|Oblast|Kray|Krai|Prefecture|Division|Municipality|Voivodeship|Canton|Atoll)$|^(Oblast|Voblast|Krai|Província|Provincia|Região|Región|Divisão|Prefeitura|Distrito|Emirado|Emirate|Voivodato|Voivodia|Cidade|Ciudad|City|República|Governadoria) (d[aeo]s? |del |of )/i
// Nos outros idiomas, só o tipo que aparece nos nomes do mapa: "Adana ili", "Regiunea Aysén", "Mkoa wa Buenos Aires".
const TIPO_FIM = /\s+((?<!^Free )State|Zone|Quarter|län|kraj|prefektur|vojvodskap|Atholhu|regionen|provinsen|kanton|voblast|rajon|terület|prefektúra|régió|kerület|vajdaság|járás|határterület|közösség|megye|tartomány|provincie|okruh|župa|vojvodství|ajmag|vilájet|stát|distrikt|vilayəti|ili|mühafəzəsi|ştatı|prefekturası|departamenti|ostanı|diyarı|bölgəsi|jupaniyası|dairəsi|əyaləti|rayonu|voyevodluğu|viloyati|provinsiyasi|muhofazasi|okrugi|ustoni|oʻlkasi|shtati|voivodligi)$/iu
const TIPO_INICIO = /^(Parroquia|Municipio|Atolón|Estado|Zona|División|canton|voïvodie|Région|Préfecture|Gouvernement|Kreis|Präfektur|Kanton|Rajon|Gemeinde|Okrug|Gespanschaft|Komitat|Bezirk|Woiwodschaft|dipartimento|regione|voivodato|divisione|Atollo|quartiere|Governatorato|Woiwodschap|Prowincja|Prefektura|Okręg|Departament|Gmina|Ajmak|województwo|Wilajet|Provincia|Regiunea|Districtul|Departamentul|Guvernoratul|Statul|Prefectura|Comitatul|Raionul|Cantonul|Comuna|Voievodatul|Okres|Provincie|Departement|Distrikt|Guvernorát|Emiratet|Concelho|Departemen|Wilayah|Prefektur|Paroki|Daerah|Kabupaten|Atol|Mkoa|Jimbo|Wilaya|Yankin|Gundumar|Jihar|Jahar|Lardin|Agbègbè|Apá|Lalawigan|Prepektura|Kondado|Rehiyon|Lungsod|Parokya)\s+(?=\S)/iu
// O "de" que sobra depois do tipo: "Lalawigan ng Aichi", "canton d'Uri".
const DE = /^(d[aeo]s? |del |du |de la |di |della |dell'|d['’]|wa |ya |la |ng )/i
function semTipo(nome: string): string[] {
  const curto = nome.replace(TIPO, '').replace(TIPO_FIM, '')
  const inicio = curto.replace(TIPO_INICIO, '')
  // "Provincia La Rioja": vale "La Rioja", e não só "Rioja".
  return inicio === curto ? [curto] : [inicio, inicio.replace(DE, '')]
}

// 'ingles': vale junto com o do idioma ("Kharkiv" para "Carcóvia"), com a mesma regra.
export function aliasesSemTipo(itens: { id: string; nome: string; ingles?: string }[]): Record<string, string> {
  const curtos = itens.flatMap((i) => {
    // Região agrupada traz o nome local no id ("FR-R-Bretagne"): vale junto com o traduzido ("Bretanha"), e sem o complemento entre parênteses.
    const local = i.id.slice(2, 5) === '-R-' ? i.id.slice(5) : i.nome
    return [...new Set([...semTipo(i.nome), local, local.replace(/ \(.*/, ''), ...(i.ingles ? [i.ingles, ...semTipo(i.ingles)] : [])])].filter((curto) => curto !== i.nome).map((curto) => ({ id: i.id, curto }))
  })
  // Compara como o jogo compara: dois donos para o mesmo nome travariam o modo digitar.
  const donos = new Map<string, Set<string>>()
  const chaves = curtos.map((c) => normalizar(c.curto))
  const anotar = (nome: string, id: string) => donos.set(nome, (donos.get(nome) ?? new Set()).add(id))
  itens.forEach((i) => anotar(normalizar(i.nome), i.id))
  curtos.forEach((c, k) => anotar(chaves[k], c.id))
  return Object.fromEntries(curtos.filter((_, k) => donos.get(chaves[k])!.size === 1).map((c) => [c.curto, c.id]))
}

// Tira os itens de nome repetido, comparando como o jogo compara ("Gardez" e "Gardēz" são o mesmo nome).
export function semRepetidos<T extends { properties: { name: string } }>(itens: T[]): T[] {
  const nomes = itens.map((i) => normalizar(i.properties.name))
  return itens.filter((_, k) => nomes.indexOf(nomes[k]) === nomes.lastIndexOf(nomes[k]))
}

export function placarTexto(id: string): string {
  const p = lerProgresso(id, 0)
  return `— ${porcento(p ? fracao(p) : 0)}`
}

// Cor pelo domínio: cinza sem progresso, amarelo parcial, verde completo (azul no modo daltonismo).
export function corDominio(fracao: number): string {
  if (fracao <= 0) return 'var(--dominio-nenhum)'
  return fracao >= 1 ? 'var(--dominio-completo)' : 'var(--dominio-parcial)'
}

// Desbloqueio do quiz das cidades: fração de acertos no quiz dos estados do país.
export const LIMITE_DESBLOQUEIO = 0.8

// Quantos acertos de primeira ainda faltam para o desbloqueio.
export function faltamParaLiberar(p: Progresso | null, total: number): number {
  const pontos = p ? p.acertos + (p.depois ?? 0) / 2 : 0
  return Math.max(0, Math.ceil(total * LIMITE_DESBLOQUEIO - pontos - 1e-9))
}

export function medalha(f: number): string {
  return f >= 1 ? '🥇' : f >= 0.8 ? '🥈' : f >= 0.5 ? '🥉' : ''
}

// Cada modo tem o seu progresso. O 'clicar' fica na chave antiga, de quando os dois dividiam uma.
export const chaveModo = (quiz: string, modo: string) => (modo === 'digitar' ? `${quiz}:digitar` : quiz)

const feito = (chaveQuiz: string) => fracaoDominio([lerProgresso(chaveQuiz, 0)].flatMap((p) => p ?? []))
const media = (l: number[]) => (l.length ? l.reduce((s, f) => s + f, 0) / l.length : 0)

// O melhor dos dois modos do quiz dos estados (do país ou de um grupo): é o que libera as cidades.
export function progressoEstados(pais: string, grupo?: number): Progresso | null {
  const quiz = chaveGrupo(`estados:${pais}`, grupo)
  const lidos = ['clicar', 'digitar'].flatMap((m) => lerProgresso(chaveModo(quiz, m), 0) ?? [])
  return lidos.sort((a, b) => fracao(b) - fracao(a))[0] ?? null
}

export const totalEstados = (pais: string) => (PARTES as Partes)[pais]?.total ?? 0

// Quanto do quiz de estados do país já foi feito (0 a 1), para a barra até o desbloqueio.
export function fracaoEstados(pais: string): number {
  if (!(PARTES as Partes)[pais]?.estados) return 1 // país de um estado só: já liberado
  return fracao(progressoEstados(pais) ?? { acertos: 0, total: 0 })
}

const passou = (p: Progresso | null) => !!p && fracao(p) >= LIMITE_DESBLOQUEIO

// Só o quiz de todos os estados libera as cidades; os de grupo são treino. País de um estado só já está liberado.
export function cidadesLiberadas(pais: string, ids: string[]): Set<string> {
  return ids.length < 2 || passou(progressoEstados(pais)) ? new Set(ids) : new Set()
}

// País com cidades liberadas (sem carregar o contorno): um estado só, ou 80% no quiz de todos os estados.
export function paisLiberado(pais: string): boolean {
  const p = (PARTES as Partes)[pais]
  if (!p) return false
  return !p.estados || passou(progressoEstados(pais))
}

// Quiz do país: vale o melhor entre o quiz inteiro e a soma dos grupos, cada um com o peso do seu tamanho.
function feitoQuiz(quiz: string, modo: string, pesos: number[]): number {
  const total = pesos.reduce((s, n) => s + n, 0)
  const porGrupos = total ? pesos.reduce((s, n, i) => s + n * feito(chaveModo(chaveGrupo(quiz, i), modo)), 0) / total : 0
  return Math.max(feito(chaveModo(quiz, modo)), porGrupos)
}

// Quem fez o quiz do país inteiro já fez o de cada grupo: vale o melhor dos dois.
export const fracaoNoGrupo = (quiz: string, modo: string, grupo?: number) =>
  Math.max(feito(chaveModo(quiz, modo)), feito(chaveModo(chaveGrupo(quiz, grupo), modo)))

// Domínio de um grupo: média dos quizzes dos estados e das capitais, nos dois modos.
export function fracaoGrupo(pais: string, grupo: number): number {
  const quizzes = [`estados:${pais}`, ...((PARTES as Partes)[pais]?.gruposCapitais?.[grupo] ? [`capitais:${pais}`] : [])]
  return media(quizzes.flatMap((q) => ['clicar', 'digitar'].map((m) => fracaoNoGrupo(q, m, grupo))))
}

export const fracaoCidades = (pais: string) => media(((PARTES as Partes)[pais]?.cidades ?? []).map(dominioEstado))

// Média dos quizzes que o país tem: estados e capitais (clicar e digitar) e cidades.
// 'cidades' false: só os quizzes de estados e capitais (modo Estados).
export function fracaoPais(pais: string, cidades = true): number {
  const p = (PARTES as Partes)[pais]
  if (!p) return 0
  const quizzes: [string, number[]][] = [
    ...(p.estados ? [[`estados:${pais}`, p.grupos?.map((g) => g.length) ?? []] as [string, number[]]] : []),
    ...(p.capitais ? [[`capitais:${pais}`, p.gruposCapitais ?? []] as [string, number[]]] : []),
  ]
  return media([...quizzes.flatMap(([q, pesos]) => ['clicar', 'digitar'].map((m) => feitoQuiz(q, m, pesos))), ...(cidades && p.cidades.length ? [fracaoCidades(pais)] : [])])
}

// No modo Estados, país de uma região só fica fora da média: sem quiz, ele contaria 0% para sempre.
export const dominioRegiao = (paises: string[], cidades = true) => media(paises.filter((a) => cidades || temQuizEstados(a)).map((a) => fracaoPais(a, cidades)))
