// O mesmo país para todo mundo no dia. O passo 89 não divide 198: passa por todos antes de repetir e não segue a ordem da lista.
export const indiceDoDia = (d: Date, total: number): number => (Math.round(Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()) / 86_400_000) * 89) % total
