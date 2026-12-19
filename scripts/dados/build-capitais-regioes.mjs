// Capitais de estados e províncias (Brasil, Canadá, Austrália, Rússia, Argentina), do Wikidata (CC0).
// Consulta feita em 2026-12-14. Gera src/data/capitaisRegioes.json.
import { readFileSync, writeFileSync } from 'node:fs'
const r = JSON.parse(readFileSync('data/fontes/wikidata-consultas/_capitais_raw.json', 'utf8'))
const PAIS = { Q155: 'BR', Q16: 'CA', Q408: 'AU', Q159: 'RU', Q414: 'AR' }
const v = (b, k) => b[k]?.value
// Filtros por país: só estados e províncias atuais, sem territórios externos.
const EXCLUIR = {
  BR: /^(Província|Território)|^São Pedro do Rio Grande|^Distrito Federal$/,
  AU: /^(Ilha |Ilhas |Território de Nova Guiné)/,
  CA: /^Saguenay/,
  // República Socialista Soviética (1922–1991), extinta; a república atual é o Altai (Q5971).
  RU: /^República Autónoma Socialista/,
}
const saida = {}
const vistos = new Set()
for (const b of r.results.bindings) {
  const pais = PAIS[v(b, 'pais').split('/').pop()]
  const id = v(b, 'estado').split('/').pop()
  if (vistos.has(id)) continue
  vistos.add(id)
  // Só entra o item com nome em português nos dois lados.
  if (!v(b, 'estadoPT') || !v(b, 'capitalPT')) continue
  // Fora da lista: antigos (províncias, territórios extintos), territórios externos e distritos que não são estados.
  if (EXCLUIR[pais]?.test(v(b, 'estadoPT'))) continue
  ;(saida[pais] ??= []).push({
    id,
    regiao: { pt: v(b, 'estadoPT'), en: v(b, 'estadoEN') ?? v(b, 'estadoPT'), es: v(b, 'estadoES') ?? v(b, 'estadoPT') },
    capital: { pt: v(b, 'capitalPT'), en: v(b, 'capitalEN') ?? v(b, 'capitalPT'), es: v(b, 'capitalES') ?? v(b, 'capitalPT') },
  })
}
// Sebastopol (Q7525) não vem na consulta: é cidade federal reivindicada pela Rússia e pela Ucrânia (ver disputas.json).
;(saida.RU ??= []).push({ id: 'Q7525', regiao: { pt: 'Sebastopol', en: 'Sevastopol', es: 'Sebastopol' }, capital: { pt: 'Sebastopol', en: 'Sevastopol', es: 'Sebastopol' } })
writeFileSync('src/data/capitaisRegioes.json', JSON.stringify(saida) + '\n')
console.log(Object.entries(saida).map(([k, v]) => `${k}:${v.length}`).join(' '))
