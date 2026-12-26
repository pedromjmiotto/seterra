// Confere a credencial do botão "Entrar com o Google": assinatura, para quem foi feita, quem fez e validade.
// https://developers.google.com/identity/gsi/web/guides/verify-google-id-token
const CHAVES = 'https://www.googleapis.com/oauth2/v3/certs'

type Chave = JsonWebKey & { kid: string }
let guardadas: { chaves: Chave[]; ate: number } = { chaves: [], ate: 0 }

async function chaveDoGoogle(kid: string): Promise<Chave | undefined> {
  const achar = () => guardadas.chaves.find((c) => c.kid === kid)
  if (guardadas.ate > Date.now()) return achar()
  const r = await fetch(CHAVES)
  if (!r.ok) throw Error(`chaves do Google: ${r.status}`)
  const segundos = Number(/max-age=(\d+)/.exec(r.headers.get('cache-control') ?? '')?.[1] ?? 300)
  guardadas = { chaves: ((await r.json()) as { keys: Chave[] }).keys, ate: Date.now() + segundos * 1000 }
  return achar()
}

const bytes = (parte: string) => Uint8Array.from(atob(parte.replace(/-/g, '+').replace(/_/g, '/')), (l) => l.charCodeAt(0))
const objeto = (parte: string) => JSON.parse(new TextDecoder().decode(bytes(parte))) as Record<string, unknown>

// O número da conta (sub), que nunca muda; o e-mail pode mudar. Nada, se a credencial não vale.
export async function contaDoGoogle(credencial: string, aceitos: string[]): Promise<string | undefined> {
  const partes = credencial.split('.')
  if (partes.length !== 3) return
  let cabeca, corpo, assinatura
  try {
    cabeca = objeto(partes[0])
    corpo = objeto(partes[1])
    assinatura = bytes(partes[2])
  } catch {
    return
  }
  if (cabeca.alg !== 'RS256' || typeof cabeca.kid !== 'string') return
  if (typeof corpo.aud !== 'string' || !aceitos.includes(corpo.aud)) return
  if (corpo.iss !== 'accounts.google.com' && corpo.iss !== 'https://accounts.google.com') return
  if (typeof corpo.exp !== 'number' || corpo.exp * 1000 <= Date.now()) return
  if (typeof corpo.sub !== 'string' || !corpo.sub) return
  const chave = await chaveDoGoogle(cabeca.kid)
  if (!chave) return
  const rsa = { name: 'RSASSA-PKCS1-v1_5', hash: 'SHA-256' }
  const publica = await crypto.subtle.importKey('jwk', { kty: chave.kty, n: chave.n, e: chave.e }, rsa, false, ['verify'])
  return (await crypto.subtle.verify(rsa, publica, assinatura, new TextEncoder().encode(`${partes[0]}.${partes[1]}`))) ? corpo.sub : undefined
}
