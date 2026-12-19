const pares = [["Zimbabwe","Rhodesia"],["Ghana","Gold Coast"],["Sri Lanka","Ceylon"],["Zambia","Northern Rhodesia"],["Ethiopia","Abyssinia"],["North Macedonia","Macedonia"],["Slovakia","Czechoslovakia"],["Croatia","Yugoslavia"],["Ukraine","Soviet Union"],["Kazakhstan","Soviet Union"],["Eritrea","Ethiopia"],["East Timor","Indonesia"],["South Sudan","Sudan"],["Burkina Faso","Upper Volta"],["Eswatini","Swaziland"]]
for (const [t, kw] of pares) {
  let ok = false
  for (let k = 0; k < 5 && !ok; k++) {
    const r = await fetch("https://en.wikipedia.org/w/api.php?action=query&prop=extracts&explaintext=1&format=json&titles=" + encodeURIComponent(t), { headers: { "User-Agent": "PeTerra-data/0.1 (projeto de quiz de geografia)" } })
    try {
      const j = JSON.parse(await r.text()); const p = Object.values(j.query.pages)[0]; const txt = p.extract || ""
      const i = txt.indexOf(kw)
      console.log(t, "|", kw, "=>", i >= 0 ? "OK: " + txt.slice(Math.max(0, i - 90), i + 90).replace(/\n/g, " ") : "NAO ACHEI")
      ok = true
    } catch { await new Promise((s) => setTimeout(s, 8000)) }
  }
  if (!ok) console.log(t, "|", kw, "=> LIMITE")
  await new Promise((s) => setTimeout(s, 4000))
}
