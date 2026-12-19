const titulos = ["Sri Lanka","Ghana","Myanmar","Eswatini","North Macedonia","Iran","Thailand","Zimbabwe","Zambia","Ethiopia","Eritrea","East Timor","South Sudan","Ukraine","Kazakhstan","Slovakia","Czech Republic","Croatia","Slovenia","Indonesia","Sudan","Yemen","Germany","Austria-Hungary"]
for (const t of titulos) {
  for (let k = 0; k < 5; k++) {
    const r = await fetch("https://en.wikipedia.org/w/api.php?action=query&prop=extracts&exintro=1&explaintext=1&format=json&titles=" + encodeURIComponent(t), { headers: { "User-Agent": "PeTerra-data/0.1 (projeto de quiz de geografia)" } })
    const txt = await r.text()
    try { const j = JSON.parse(txt); const p = Object.values(j.query.pages)[0]; console.log(p.title, "::", (p.extract || "").slice(0, 230).replace(/\n/g, " ")); break } catch { await new Promise((s) => setTimeout(s, 6000)) }
  }
  await new Promise((s) => setTimeout(s, 2500))
}
