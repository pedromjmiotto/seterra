// Atualiza a versão em todos os arquivos: npm run versao -- 1.2.3
import { readFileSync, writeFileSync } from 'node:fs'
const [nova] = process.argv.slice(2)
if (!/^\d+\.\d+\.\d+$/.test(nova ?? '')) throw new Error('uso: npm run versao -- MAIOR.MENOR.CORRECAO')
// versionCode do Android sobe 1 a cada versão.
const code = Number(readFileSync('android/app/build.gradle', 'utf8').match(/versionCode (\d+)/)[1]) + 1
const antiga = JSON.parse(readFileSync('package.json', 'utf8')).version
for (const f of ['package.json', 'package-lock.json', 'src/dev/Benchmark.tsx', 'README.md', 'android/app/build.gradle']) {
  let t = readFileSync(f, 'utf8')
  if (f === 'package-lock.json') { const j = JSON.parse(t); j.version = nova; j.packages[''].version = nova; t = JSON.stringify(j, null, 2) + '\n' }
  else t = t.replaceAll(antiga, nova).replace(/versionCode \d+/, `versionCode ${code}`)
  if (!t.includes(nova)) throw new Error('versão não atualizada: ' + f)
  writeFileSync(f, t)
}
console.log(antiga, '->', nova)
