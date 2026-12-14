// Fronteiras (número de países vizinhos) e idiomas oficiais de cada país, de src/data/source/countries.json (mledoze/restcountries, ODbL).
// Gera src/data/paisesIdiomas.json, usado pelos quizzes 232 e 234 a 239.
import { readFileSync, writeFileSync } from 'node:fs'
const paises = JSON.parse(readFileSync('src/data/source/countries.json', 'utf8'))
const saida = paises.filter((p) => p.cca2).map((p) => ({ cca2: p.cca2, fronteiras: (p.borders ?? []).length, idiomas: Object.keys(p.languages ?? {}) }))
writeFileSync('src/data/paisesIdiomas.json', JSON.stringify(saida) + '\n')
console.log('paises:', saida.length, 'com 2 idiomas:', saida.filter((p) => p.idiomas.length === 2).length, 'com mais de 3:', saida.filter((p) => p.idiomas.length > 3).length)
