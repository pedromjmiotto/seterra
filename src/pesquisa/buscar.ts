import { normalizar, variantes } from '../game/normalizar'

export interface ResultadoBusca {
  id: string
  nome: string
  // Países dentro do quiz: a busca também acha o quiz por eles.
  paises?: string[]
  // Apelido, sigla ou nome em inglês, e o nome que a pesquisa mostra no lugar dele.
  apelidos?: [apelido: string, nome: string][]
  // Quiz do Modo complexo, que está desligado: não aparece, mas a pesquisa avisa.
  complexo?: boolean
  // Países que fizeram o quiz aparecer, quando o nome dele não tem o texto.
  achou?: string[]
  abrir: () => void
}

// São uns 6 mil nomes, procurados a cada letra: guarda as formas de cada um.
const prontas = new Map<string, string[]>()
function formas(nome: string): string[] {
  const f = prontas.get(nome) ?? variantes(nome)
  prontas.set(nome, f)
  return f
}

// Nome do quiz em qualquer trecho; país só pelo começo da palavra ("oma" acha Omã, não Romênia).
export function buscar(resultados: ResultadoBusca[], texto: string): ResultadoBusca[] {
  const t = normalizar(texto)
  return resultados.flatMap((r) => {
    if (normalizar(r.nome).includes(t)) return [r]
    const tem = (p: string) => formas(p).some((x) => ` ${x}`.includes(` ${t}`))
    const nomes = [...(r.paises ?? []).filter(tem), ...(r.apelidos ?? []).filter(([a]) => tem(a)).map(([, nome]) => nome)]
    // Sem repetir grafias ("Califórnia" e "California") nem o nome do próprio quiz, que já está no botão.
    const achou = nomes.filter((n, i) => n !== r.nome && nomes.findIndex((m) => normalizar(m) === normalizar(n)) === i)
    return nomes.length ? [{ ...r, achou }] : []
  })
}
