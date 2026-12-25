// Junta fotos numa imagem só (olhar uma imagem gasta menos). Uso: node ferramentas/folha.mjs <pasta> <saida.png> nome1 nome2…
import { readFileSync, writeFileSync } from 'node:fs'
import { Resvg } from '@resvg/resvg-js'
const [,,d,out,...n]=process.argv
const W=270,H=555;const svg=`<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" width="${n.length*(W+6)}" height="${H}">${n.map((x,i)=>`<image x="${i*(W+6)}" width="${W}" height="${H}" xlink:href="data:image/png;base64,${readFileSync(d+'/'+x+'.png').toString('base64')}"/>`).join('')}</svg>`
writeFileSync(out,new Resvg(svg).render().asPng())
