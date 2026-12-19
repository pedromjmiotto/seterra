import { PONTOS, SITIOS } from './lote249.mjs'
const todos = [...PONTOS.map((p) => ['249', ...p]), ...SITIOS.map((s) => ['250', ...s])].slice(Number(process.argv[2] || 0))
const pausa = (ms) => new Promise((r) => setTimeout(r, ms))
for (const [item, pt, iso, en, pais] of todos) {
  let resultado = 'LIMITE'
  for (let k = 0; k < 5; k++) {
    try {
      const r = await fetch('https://en.wikipedia.org/w/api.php?action=query&prop=extracts&exintro=1&explaintext=1&format=json&redirects=1&titles=' + encodeURIComponent(en), { headers: { 'User-Agent': 'PeTerra-data/0.1 (projeto de quiz de geografia)' } })
      const j = JSON.parse(await r.text()); const p = Object.values(j.query.pages)[0]
      const txt = p.extract || ''
      resultado = txt.includes(pais) ? 'OK' : `NAO CITA ${pais} (${txt.slice(0, 80).replace(/\n/g, ' ')})`
      break
    } catch { await pausa(8000) }
  }
  console.log(item, pt, iso, '=>', resultado)
  await pausa(3000)
}
