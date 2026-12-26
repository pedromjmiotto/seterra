// Programa do PeTerra na Cloudflare: placar on-line, sugestões e progresso de quem entra com o Google.
// Tudo o que chega é de desconhecidos: valida antes de gravar, e o SQL só recebe valores por parâmetro.
import { contaDoGoogle } from './google'

// O que usamos do banco D1.
interface Consulta {
  bind(...v: unknown[]): Consulta
  first<T>(): Promise<T | null>
  all<T>(): Promise<{ results: T[] }>
  run(): Promise<{ meta: { changes: number } }>
}
export interface Banco { prepare(sql: string): Consulta }
export interface Ambiente { BANCO: Banco; GOOGLE: string }

const DIA = 86_400_000
const VALIDADE_SESSAO = 180 * DIA
// O D1 aceita 2 MB por linha.
const MAXIMO_PROGRESSO = 1_500_000
const MAXIMO_SUGESTOES_POR_DIA = 500

class Recusa extends Error {
  readonly status: number
  readonly corpo: object
  constructor(status: number, erro: string, mais: object = {}) {
    super(erro)
    this.status = status
    this.corpo = { erro, ...mais }
  }
}

// Sem cookies: o acesso é pelo código no cabeçalho, então qualquer origem pode chamar (o exe não tem origem).
const CABECALHOS = {
  'access-control-allow-origin': '*',
  'access-control-allow-headers': 'authorization, content-type',
  'access-control-allow-methods': 'GET, POST, PUT, DELETE',
  'access-control-max-age': '86400',
  'cache-control': 'no-store',
  'x-content-type-options': 'nosniff',
}
const responder = (corpo: object, status = 200) => Response.json(corpo, { status, headers: CABECALHOS })

const hex = (b: ArrayBuffer) => Array.from(new Uint8Array(b), (n) => n.toString(16).padStart(2, '0')).join('')
const resumo = async (texto: string) => hex(await crypto.subtle.digest('SHA-256', new TextEncoder().encode(texto)))

async function lerCorpo(pedido: Request, maximo: number): Promise<string> {
  if (Number(pedido.headers.get('content-length')) > maximo) throw new Recusa(413, 'grande')
  const bytes = await pedido.arrayBuffer()
  if (bytes.byteLength > maximo) throw new Recusa(413, 'grande')
  return new TextDecoder().decode(bytes)
}
async function lerJson(pedido: Request, maximo: number): Promise<Record<string, unknown>> {
  try {
    const j: unknown = JSON.parse(await lerCorpo(pedido, maximo))
    if (j && typeof j === 'object' && !Array.isArray(j)) return j as Record<string, unknown>
  } catch (e) {
    if (e instanceof Recusa) throw e
  }
  throw new Recusa(400, 'formato')
}

// shortcut: conta só na memória de cada máquina da Cloudflare, e zera quando ela reinicia; trocar pelo limitador deles se houver abuso.
const pedidos = new Map<string, number>()
let minuto = 0
function frear(pedido: Request, maximo = 30) {
  const agora = Math.floor(Date.now() / 60_000)
  if (agora !== minuto) {
    minuto = agora
    pedidos.clear()
  }
  const quem = pedido.headers.get('cf-connecting-ip') ?? ''
  const n = (pedidos.get(quem) ?? 0) + 1
  pedidos.set(quem, n)
  if (n > maximo) throw new Recusa(429, 'devagar')
}

const codigoDe = (pedido: Request) => /^Bearer ([\w-]{32,128})$/.exec(pedido.headers.get('authorization') ?? '')?.[1]
async function donoDe(pedido: Request) {
  const codigo = codigoDe(pedido)
  if (!codigo) throw new Recusa(401, 'codigo')
  return resumo(codigo)
}

// quiz:modo:dificuldade, como na chave do histórico do aparelho.
const QUIZ = /^[\p{L}\p{N} :.,'()_-]{3,120}$/u
const quizDe = (v: unknown) => {
  if (typeof v !== 'string' || !QUIZ.test(v)) throw new Recusa(400, 'quiz')
  return v
}
// Letras de qualquer escrita, números, espaço, ponto, hífen e apóstrofo: sem link, sem sinal invisível.
export function limparApelido(v: unknown): string {
  const a = typeof v === 'string' ? v.normalize('NFC').trim().replace(/ +/g, ' ') : ''
  if (!/^[\p{L}\p{M}\p{N} .'-]{2,16}$/u.test(a) || !/\p{L}/u.test(a)) throw new Recusa(400, 'apelido')
  return a
}

async function lerPlacar(url: URL, pedido: Request, { BANCO }: Ambiente) {
  const quiz = quizDe(url.searchParams.get('quiz'))
  const { results } = await BANCO.prepare('SELECT dono, apelido, fracao, tempo, dia FROM placar WHERE quiz = ? ORDER BY fracao DESC, tempo, dia, dono LIMIT 10').bind(quiz).all<{ dono: string; apelido: string; fracao: number; tempo: number; dia: string }>()
  const codigo = codigoDe(pedido)
  const eu = codigo && (await resumo(codigo))
  return responder({ melhores: results.map(({ dono, ...r }) => ({ ...r, eu: dono === eu })) })
}

async function gravarPlacar(pedido: Request, { BANCO }: Ambiente) {
  const dono = await donoDe(pedido)
  const j = await lerJson(pedido, 2000)
  const quiz = quizDe(j.quiz)
  const apelido = limparApelido(j.apelido)
  const { acertos, total, tempo } = j
  const inteiro = (n: unknown): n is number => Number.isInteger(n) && (n as number) >= 0
  if (!inteiro(acertos) || !inteiro(total) || !inteiro(tempo) || total < 1 || total > 5000 || acertos > total) throw new Recusa(400, 'resultado')
  // Ninguém responde mais de quatro por segundo; e um dia inteiro é relógio errado.
  if (tempo < total * 250 || tempo > DIA) throw new Recusa(400, 'tempo')
  // O apelido novo vale para todos os resultados da pessoa.
  await BANCO.prepare('UPDATE placar SET apelido = ? WHERE dono = ? AND apelido <> ?').bind(apelido, dono, apelido).run()
  const { meta } = await BANCO.prepare(
    `INSERT INTO placar (quiz, dono, apelido, fracao, tempo, dia) VALUES (?, ?, ?, ?, ?, ?)
     ON CONFLICT (quiz, dono) DO UPDATE SET fracao = excluded.fracao, tempo = excluded.tempo, dia = excluded.dia
     WHERE excluded.fracao > placar.fracao OR (excluded.fracao = placar.fracao AND excluded.tempo < placar.tempo)`,
  ).bind(quiz, dono, apelido, acertos / total, tempo, new Date().toISOString().slice(0, 10)).run()
  return responder({ melhorou: meta.changes > 0 })
}

async function apagarPlacar(pedido: Request, { BANCO }: Ambiente) {
  await BANCO.prepare('DELETE FROM placar WHERE dono = ?').bind(await donoDe(pedido)).run()
  return responder({})
}

async function gravarSugestao(pedido: Request, { BANCO }: Ambiente) {
  const texto = await lerCorpo(pedido, 4096)
  if (!/^[A-Za-z0-9+/]{124,4096}={0,2}$/.test(texto)) throw new Recusa(400, 'formato')
  const agora = Date.now()
  const { meta } = await BANCO.prepare('INSERT INTO sugestoes (hora, texto) SELECT ?, ? WHERE (SELECT COUNT(*) FROM sugestoes WHERE hora > ?) < ?').bind(agora, texto, agora - DIA, MAXIMO_SUGESTOES_POR_DIA).run()
  if (!meta.changes) throw new Recusa(429, 'cheio')
  return responder({})
}

async function entrar(pedido: Request, { BANCO, GOOGLE }: Ambiente) {
  const { credencial } = await lerJson(pedido, 8000)
  const aceitos = GOOGLE.split(',').map((s) => s.trim()).filter(Boolean)
  const numero = typeof credencial === 'string' ? await contaDoGoogle(credencial, aceitos) : undefined
  if (!numero) throw new Recusa(401, 'google')
  const conta = await resumo(`google:${numero}`)
  const sessao = hex(crypto.getRandomValues(new Uint8Array(32)).buffer)
  const agora = Date.now()
  await BANCO.prepare('DELETE FROM sessoes WHERE conta = ? AND vence < ?').bind(conta, agora).run()
  // Só o resumo é guardado: quem visse o banco não conseguiria entrar.
  await BANCO.prepare('INSERT INTO sessoes (sessao, conta, vence) VALUES (?, ?, ?)').bind(await resumo(sessao), conta, agora + VALIDADE_SESSAO).run()
  return responder({ sessao })
}

async function contaDe(pedido: Request, { BANCO }: Ambiente) {
  const s = await BANCO.prepare('SELECT conta FROM sessoes WHERE sessao = ? AND vence > ?').bind(await donoDe(pedido), Date.now()).first<{ conta: string }>()
  if (!s) throw new Recusa(401, 'sessao')
  return s.conta
}

const progressoDe = async (conta: string, { BANCO }: Ambiente) =>
  (await BANCO.prepare('SELECT versao, dados FROM progresso WHERE conta = ?').bind(conta).first<{ versao: number; dados: string }>()) ?? { versao: 0, dados: null }

// O aparelho diz qual versão ele tinha lido. Se outro aparelho gravou no meio, recebe a atual para juntar e tentar de novo: nada se perde.
async function gravarProgresso(pedido: Request, ambiente: Ambiente) {
  const conta = await contaDe(pedido, ambiente)
  const { versao, dados } = await lerJson(pedido, MAXIMO_PROGRESSO + 100)
  if (!Number.isInteger(versao) || typeof dados !== 'string' || !dados) throw new Recusa(400, 'formato')
  const { BANCO } = ambiente
  const { meta } = versao === 0
    ? await BANCO.prepare('INSERT INTO progresso (conta, versao, dados) VALUES (?, 1, ?) ON CONFLICT DO NOTHING').bind(conta, dados).run()
    : await BANCO.prepare('UPDATE progresso SET dados = ?, versao = versao + 1 WHERE conta = ? AND versao = ?').bind(dados, conta, versao).run()
  if (!meta.changes) throw new Recusa(409, 'mudou', await progressoDe(conta, ambiente))
  return responder({ versao: (versao as number) + 1 })
}

async function sair(pedido: Request, { BANCO }: Ambiente) {
  await BANCO.prepare('DELETE FROM sessoes WHERE sessao = ?').bind(await donoDe(pedido)).run()
  return responder({})
}

async function apagarConta(pedido: Request, ambiente: Ambiente) {
  const conta = await contaDe(pedido, ambiente)
  await ambiente.BANCO.prepare('DELETE FROM progresso WHERE conta = ?').bind(conta).run()
  await ambiente.BANCO.prepare('DELETE FROM sessoes WHERE conta = ?').bind(conta).run()
  return responder({})
}

export default {
  async fetch(pedido: Request, ambiente: Ambiente): Promise<Response> {
    if (pedido.method === 'OPTIONS') return new Response(null, { status: 204, headers: CABECALHOS })
    try {
      frear(pedido)
      const url = new URL(pedido.url)
      switch (`${pedido.method} ${url.pathname}`) {
        case 'GET /placar': return await lerPlacar(url, pedido, ambiente)
        case 'POST /placar': return await gravarPlacar(pedido, ambiente)
        case 'DELETE /placar': return await apagarPlacar(pedido, ambiente)
        case 'POST /sugestao': return await gravarSugestao(pedido, ambiente)
        case 'POST /entrar': return await entrar(pedido, ambiente)
        case 'POST /sair': return await sair(pedido, ambiente)
        case 'GET /progresso': return responder(await progressoDe(await contaDe(pedido, ambiente), ambiente))
        case 'PUT /progresso': return await gravarProgresso(pedido, ambiente)
        case 'DELETE /conta': return await apagarConta(pedido, ambiente)
      }
      return responder({ erro: 'caminho' }, 404)
    } catch (e) {
      if (e instanceof Recusa) return responder(e.corpo, e.status)
      console.error(e)
      return responder({ erro: 'servidor' }, 500)
    }
  },
}
