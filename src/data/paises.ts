// Países com capital (world.json, 193 de 195) e bandeiras offline (flag-icons, empacotadas pelo Vite).
import mundo from './world.json'

export interface Pais {
  alpha2: string
  nome: string
  capitais: string[]
  continente: string
  subregiao: string
}

interface PaisBruto {
  alpha2: string
  nome: string
  capitais: { nomePt: string }[]
  bandeira: string
}
interface SubBruta {
  nome: string
  paises: PaisBruto[]
}
interface ContBruto {
  continente: string
  subregioes: SubBruta[]
}

export const PAISES: Pais[] = (mundo as ContBruto[]).flatMap((c) =>
  c.subregioes.flatMap((s) =>
    s.paises.map((p) => ({ alpha2: p.alpha2, nome: p.nome, capitais: p.capitais.map((k) => k.nomePt), continente: c.continente, subregiao: s.nome })),
  ),
)

// Chave: alpha-2 em maiúsculas (como em world.json), a partir do nome do arquivo em minúsculas.
const arquivos = import.meta.glob('../../node_modules/flag-icons/flags/4x3/*.svg', { eager: true, query: '?url', import: 'default' }) as Record<string, string>
// Só os códigos de país (duas letras); bandeiras de regiões e de territórios com outro código ficam de fora.
export const BANDEIRAS: Record<string, string> = Object.fromEntries(
  Object.entries(arquivos).flatMap(([caminho, url]) => {
    const codigo = caminho.match(/\/([a-z]{2})\.svg$/)?.[1]
    return codigo ? [[codigo.toUpperCase(), url]] : []
  }),
)
