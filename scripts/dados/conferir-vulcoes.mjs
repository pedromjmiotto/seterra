// Limpa src/data/vulcoes.json (gerado por build-vulcoes.mjs): códigos antigos de país, nomes técnicos e vulcões com mais de um país.
// Países de cada vulcão: Wikidata (CC0), pelo número do Smithsonian (P1886 e P17). Bruto em data/fontes/wikidata-vulcoes.json;
// só consulta os que ainda não estão lá, então pode ser rodado de novo se o serviço falhar.
import { existsSync, readFileSync, writeFileSync } from 'node:fs'
const BRUTO = 'data/fontes/wikidata-vulcoes.json'
const DESTINO = 'src/data/vulcoes.json'
const vulcoes = JSON.parse(readFileSync(DESTINO, 'utf8'))
const bruto = existsSync(BRUTO) ? JSON.parse(readFileSync(BRUTO, 'utf8')) : {}

async function consultar(ids) {
  const query = `SELECT ?gvp ?iso WHERE { VALUES ?gvp {${ids.map((i) => `"${i}"`).join(' ')}} ?v wdt:P1886 ?gvp ; wdt:P17 ?p . ?p wdt:P297 ?iso }`
  const r = await fetch('https://query.wikidata.org/sparql', {
    method: 'POST',
    signal: AbortSignal.timeout(25_000),
    headers: { 'User-Agent': 'quiz-build-script/1.0 (offline data generation)', Accept: 'application/sparql-results+json' },
    body: new URLSearchParams({ query }),
  })
  if (!r.ok) throw new Error(`Wikidata: ${r.status}`)
  for (const id of ids) bruto[id] = []
  for (const b of (await r.json()).results.bindings) if (!bruto[b.gvp.value].includes(b.iso.value)) bruto[b.gvp.value].push(b.iso.value)
}
const faltam = vulcoes.map((v) => v.id).filter((id) => !(id in bruto))
const partes = Array.from({ length: Math.ceil(faltam.length / 10) }, (_, i) => faltam.slice(i * 10, i * 10 + 10))
for (let i = 0; i < partes.length; i += 4) await Promise.all(partes.slice(i, i + 4).map((p) => consultar(p).catch((e) => console.log('falhou:', e.message))))
writeFileSync(BRUTO, JSON.stringify(Object.fromEntries(Object.entries(bruto).sort(([a], [b]) => a - b).map(([k, v]) => [k, v.sort()]))) + '\n')
const semResposta = vulcoes.filter((v) => !(v.id in bruto)).length
if (semResposta) throw new Error(`${semResposta} vulcões sem resposta da Wikidata: rode de novo.`)

// O Node devolve o nome atual também para códigos que não existem mais; o build-vulcoes ficava com eles.
const CODIGO = { SU: 'RU', FX: 'FR', UK: 'GB' }
// A pergunta já diz "o vulcão X".
const limpo = (n) => n.replace(/^(Mount|Volc[aá]n) /, '').replace(/ \(.*\)$/, '').replace(/ (volcano|caldera|peak)$/i, '')
// Fendas, montes submarinos, grupos e nomes duplos entre colchetes (ilhas Curilas, disputadas entre Rússia e Japão).
const TECNICO = /\bat \d|\d$|\[|\b(Segment|Seamounts?|Bank|Submarine|Group|Rift|Complex|Field|Cones|Center|Ridge|Arc|Islands?|Strait|Mountains)\b/
// Fica na fronteira da Guatemala com o México, mas a Wikidata só traz um dos países.
const FRONTEIRA = new Set(['Tacaná'])
const fora = []
const saida = vulcoes.flatMap((v) => {
  const pais = CODIGO[v.pais] ?? v.pais
  const nome = limpo(v.nome)
  const paises = bruto[v.id]
  const motivo =
    TECNICO.test(nome) ? 'nome técnico'
    : FRONTEIRA.has(nome) || paises.length > 1 ? 'mais de um país'
    : paises.length && paises[0] !== pais ? `Wikidata diz ${paises[0]}`
    : pais === 'GB' && v.id.startsWith('390') ? 'Sandwich do Sul, disputadas com a Argentina'
    : ''
  if (motivo) fora.push(`${v.nome} (${pais}): ${motivo}`)
  return motivo ? [] : [{ id: v.id, nome, pais, ativo: v.ativo }]
})
writeFileSync(DESTINO, JSON.stringify(saida) + '\n')
console.log(`ficaram ${saida.length}, saíram ${fora.length}\n${fora.join('\n')}`)
