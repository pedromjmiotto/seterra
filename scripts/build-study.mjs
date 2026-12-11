// Gera src/data/study/<sub-região>.json com a estrutura do modo estudo. Os campos de conteúdo ficam VAZIOS:
// mnemônicos, pistas visuais e curiosidades são escritos e revisados pelo usuário, não por script.
import { readFileSync, writeFileSync, mkdirSync, existsSync } from 'node:fs'

const mundo = JSON.parse(readFileSync('src/data/world.json', 'utf8'))
const SAIDA = 'src/data/study'
mkdirSync(SAIDA, { recursive: true })
const slug = (s) => s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '')

for (const c of mundo) {
  for (const s of c.subregioes) {
    const arq = `${SAIDA}/${slug(s.nome)}.json`
    // Não sobrescreve arquivo que já tem conteúdo escrito.
    if (existsSync(arq)) continue
    const dados = {
      subregiao: s.nome,
      paises: s.paises.map((p) => ({ alpha2: p.alpha2, pistaVisual: '', mnemonico: '', curiosidade: '' })),
    }
    writeFileSync(arq, JSON.stringify(dados, null, 2) + '\n')
  }
}
console.log('estrutura de estudo gerada em', SAIDA)
