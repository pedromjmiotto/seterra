// O package.json tem "type": "module"; o processo principal do Electron é CommonJS, então esta pasta declara isso.
import { writeFileSync } from 'node:fs'

writeFileSync('dist-electron/package.json', '{ "type": "commonjs" }\n')
