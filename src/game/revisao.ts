// Quais itens estão vencidos para revisão, separados por tipo. Ids: pais:XX, capital:XX, cidade:FIPS:Nome.
export function separarVencidos(ids: string[]): { paisesECapitais: string[]; cidades: string[] } {
  return {
    paisesECapitais: ids.filter((id) => !id.startsWith('cidade:')),
    // '-pequenas' (várias regiões juntas) não é um estado: registros antigos com esse código não têm resposta.
    cidades: ids.filter((id) => id.startsWith('cidade:') && !id.split(':')[1].endsWith('-pequenas')),
  }
}

export function fipsECidade(id: string): { fips: string; nome: string } {
  const [, fips, ...resto] = id.split(':')
  return { fips, nome: resto.join(':') }
}
