// O programa inteiro contra um SQLite de verdade, com um Google de mentira que assina como o verdadeiro.
import { readFileSync } from 'node:fs'
import { DatabaseSync } from 'node:sqlite'
import { afterEach, beforeEach, expect, it, vi } from 'vitest'
import servidor, { limparApelido, type Ambiente } from './index'

const rsa = { name: 'RSASSA-PKCS1-v1_5', hash: 'SHA-256', modulusLength: 2048, publicExponent: new Uint8Array([1, 0, 1]) }
const par = await crypto.subtle.generateKey(rsa, true, ['sign', 'verify'])
const falso = await crypto.subtle.generateKey(rsa, true, ['sign', 'verify'])
const publica = { ...(await crypto.subtle.exportKey('jwk', par.publicKey)), kid: 'k1' }
const b64 = (b: Uint8Array | string) => Buffer.from(b).toString('base64url')
async function credencial(mais: object = {}, chave = par.privateKey, cabeca: object = { alg: 'RS256', kid: 'k1' }) {
  const t = `${b64(JSON.stringify(cabeca))}.${b64(JSON.stringify({ iss: 'https://accounts.google.com', aud: 'app', sub: '123', email: 'ana@exemplo.com', exp: Date.now() / 1000 + 3600, ...mais }))}`
  return `${t}.${b64(new Uint8Array(await crypto.subtle.sign(rsa, chave, new TextEncoder().encode(t))))}`
}

let db: DatabaseSync
let ambiente: Ambiente
let ip = 0
beforeEach(() => {
  ip++
  db = new DatabaseSync(':memory:')
  db.exec(readFileSync('servidor/esquema.sql', 'utf8'))
  const prepare = (sql: string) => {
    const s = db.prepare(sql)
    let v: never[] = []
    const consulta = {
      bind: (...x: unknown[]) => { v = x as never[]; return consulta },
      first: async <T>() => (s.get(...v) ?? null) as T | null,
      all: async <T>() => ({ results: s.all(...v) as T[] }),
      run: async () => ({ meta: { changes: Number(s.run(...v).changes) } }),
    }
    return consulta
  }
  ambiente = { BANCO: { prepare }, GOOGLE: 'outro, app' }
  vi.stubGlobal('fetch', async () => Response.json({ keys: [publica] }))
})
afterEach(() => { vi.unstubAllGlobals(); vi.useRealTimers(); db.close() })

async function pedir(metodo: string, caminho: string, corpo?: unknown, codigo?: string) {
  const r = await servidor.fetch(new Request(`https://x${caminho}`, { method: metodo, headers: { 'cf-connecting-ip': `10.0.0.${ip}`, ...(codigo && { authorization: `Bearer ${codigo}` }) }, body: corpo === undefined ? undefined : typeof corpo === 'string' ? corpo : JSON.stringify(corpo) }), ambiente)
  return { status: r.status, ...((await r.json()) as object) } as Record<string, any>
}
const ana = 'a'.repeat(32)
const bia = 'b'.repeat(32)
const Q = 'cont:África:clicar:sem-fronteiras'
const jogar = (codigo: string, acertos: number, tempo: number, mais: object = {}) => pedir('POST', '/placar', { quiz: Q, apelido: 'Ana', acertos, total: 54, tempo, ...mais }, codigo)
const placar = async (codigo?: string) => (await pedir('GET', `/placar?quiz=${encodeURIComponent(Q)}`, undefined, codigo)).melhores

it('placar: guarda só o melhor de cada pessoa, com mais acerto primeiro e depois menos tempo', async () => {
  expect(await jogar(ana, 50, 90_000)).toMatchObject({ status: 200, melhorou: true })
  expect(await jogar(ana, 49, 20_000)).toMatchObject({ melhorou: false })
  expect(await jogar(ana, 50, 80_000)).toMatchObject({ melhorou: true })
  await jogar(bia, 50, 70_000, { apelido: 'Bia' })
  expect((await placar(ana)).map((r: any) => [r.apelido, r.tempo, r.eu])).toEqual([['Bia', 70_000, false], ['Ana', 80_000, true]])
  // O código da pessoa nunca sai do servidor.
  expect(Object.keys((await placar())[0]).sort()).toEqual(['apelido', 'dia', 'eu', 'fracao', 'tempo'])
  await jogar(ana, 10, 60_000, { apelido: 'Aninha' })
  expect((await placar())[1]).toMatchObject({ apelido: 'Aninha', tempo: 80_000 })
  await pedir('DELETE', '/placar', undefined, bia)
  expect(await placar()).toHaveLength(1)
})

it('placar: recusa resultado impossível, quiz estranho e quem não tem código', async () => {
  for (const mais of [{ tempo: 5000 }, { tempo: 9e7 }, { acertos: 55 }, { acertos: -1 }, { total: 0 }, { tempo: '90000' }, { quiz: '<b>' }, { quiz: 7 }, { apelido: 'x' }]) expect((await jogar(ana, 50, 90_000, mais)).status, JSON.stringify(mais)).toBe(400)
  expect((await pedir('POST', '/placar', { quiz: Q })).status).toBe(401)
  expect((await pedir('POST', '/placar', '[1]', ana)).status).toBe(400)
  expect((await pedir('POST', '/placar', 'x'.repeat(3000), ana)).status).toBe(413)
  expect(await placar()).toEqual([])
})

it('apelido: qualquer escrita, sem link nem sinal invisível', () => {
  for (const [a, b] of [['  Zé   da Ilha ', 'Zé da Ilha'], ['日本', '日本'], ["D'Ávila 2", "D'Ávila 2"]]) expect(limparApelido(a)).toBe(b)
  for (const a of ['x', '123', 'a'.repeat(17), 'site.com/x', '<b>oi</b>', 'a\u200bb', 'a\nb', null]) expect(() => limparApelido(a), String(a)).toThrow()
})

it('sugestão: guarda só o texto trancado, até o limite do dia', async () => {
  expect((await pedir('POST', '/sugestao', 'quero um mapa')).status).toBe(400)
  expect((await pedir('POST', '/sugestao', 'A'.repeat(200))).status).toBe(200)
  const por = db.prepare('INSERT INTO sugestoes (hora, texto) VALUES (?, ?)')
  for (let i = 0; i < 499; i++) por.run(Date.now(), 'x')
  expect((await pedir('POST', '/sugestao', 'A'.repeat(200))).status).toBe(429)
})

it('login: só aceita credencial assinada pelo Google, para este app e na validade', async () => {
  const entrar = async (c: unknown) => (await pedir('POST', '/entrar', { credencial: c })).status
  expect(await entrar(await credencial())).toBe(200)
  const [a, , c] = (await credencial()).split('.')
  const trocada = `${a}.${b64(JSON.stringify({ iss: 'https://accounts.google.com', aud: 'app', sub: '999', exp: 9e9 }))}.${c}`
  for (const ruim of [await credencial({}, falso.privateKey), await credencial({ aud: 'site-alheio' }), await credencial({ iss: 'https://mal.com' }), await credencial({ exp: 1 }), await credencial({ sub: '' }), await credencial({}, par.privateKey, { alg: 'none', kid: 'k1' }), await credencial({}, par.privateKey, { alg: 'RS256', kid: 'k2' }), trocada, 'lixo', 'a.b.c', 7]) expect(await entrar(ruim)).toBe(401)
  ambiente.GOOGLE = ''
  expect(await entrar(await credencial())).toBe(401)
})

it('progresso: dois aparelhos não apagam um o do outro, e o banco não guarda e-mail nem a sessão', async () => {
  const entrar = async (mais = {}) => (await pedir('POST', '/entrar', { credencial: await credencial(mais) })).sessao as string
  const [celular, pc, outra] = [await entrar(), await entrar(), await entrar({ sub: '456' })]
  expect(await pedir('GET', '/progresso', undefined, celular)).toEqual({ status: 200, versao: 0, dados: null })
  expect(await pedir('PUT', '/progresso', { versao: 0, dados: 'do celular' }, celular)).toMatchObject({ versao: 1 })
  expect(await pedir('PUT', '/progresso', { versao: 0, dados: 'do pc' }, pc)).toMatchObject({ status: 409, versao: 1, dados: 'do celular' })
  expect(await pedir('PUT', '/progresso', { versao: 1, dados: 'os dois' }, pc)).toMatchObject({ versao: 2 })
  expect(await pedir('GET', '/progresso', undefined, celular)).toMatchObject({ versao: 2, dados: 'os dois' })
  expect(await pedir('GET', '/progresso', undefined, outra)).toMatchObject({ versao: 0 })
  const banco = JSON.stringify([db.prepare('SELECT * FROM sessoes').all(), db.prepare('SELECT * FROM progresso').all()])
  for (const segredo of ['ana@exemplo', '"123"', celular, pc]) expect(banco).not.toContain(segredo)

  await pedir('POST', '/sair', undefined, pc)
  expect((await pedir('GET', '/progresso', undefined, pc)).status).toBe(401)
  await pedir('DELETE', '/conta', undefined, celular)
  expect((await pedir('GET', '/progresso', undefined, celular)).status).toBe(401)
  expect(await pedir('GET', '/progresso', undefined, await entrar())).toMatchObject({ versao: 0, dados: null })
  expect((await pedir('GET', '/progresso', undefined, outra)).status).toBe(200)
  vi.useFakeTimers({ now: Date.now() + 181 * 86_400_000 })
  expect((await pedir('GET', '/progresso', undefined, outra)).status).toBe(401)
})

it('pedidos demais no mesmo minuto são recusados, e caminho errado não abre nada', async () => {
  vi.useFakeTimers({ now: 1e12 })
  expect((await pedir('GET', '/admin')).status).toBe(404)
  for (let i = 0; i < 29; i++) await placar()
  expect((await pedir('GET', `/placar?quiz=${Q}`)).status).toBe(429)
  vi.setSystemTime(1e12 + 60_000)
  expect((await pedir('GET', `/placar?quiz=${Q}`)).status).toBe(200)
})
