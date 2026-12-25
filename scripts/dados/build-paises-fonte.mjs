// Gera src/data/paisesFonte.json: só os campos de countries.json (mledoze/countries, ODbL) que o app usa. A fonte inteira tem 1,4 MB e ficava na memória do celular.
import { readFileSync, writeFileSync } from 'node:fs'

const paises = JSON.parse(readFileSync('src/data/fontes/countries.json', 'utf8')).map((p) => ({
  cca2: p.cca2,
  currencies: Object.fromEntries(Object.keys(p.currencies).map((k) => [k, 0])),
  area: p.area,
  demonyms: { eng: p.demonyms.eng && { m: p.demonyms.eng.m } },
  tld: p.tld,
  latlng: p.latlng,
  idd: p.idd,
}))
writeFileSync('src/data/paisesFonte.json', `[\n${paises.map((p) => JSON.stringify(p)).join(',\n')}\n]\n`)
