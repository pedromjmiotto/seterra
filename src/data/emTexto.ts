// No build, dados grandes chegam em texto (vite.config.ts) e viram objeto só ao usar; nos testes e no modo de desenvolvimento, já vêm prontos.
export const deTexto = <T>(v: unknown): T => (typeof v === 'string' ? JSON.parse(v) : v) as T

// A forma de rios, lagos e ilhas, lida na primeira vez em que alguém usa: eram meio milhão de objetos parados.
export function comForma<T extends { geometry: unknown }>(lista: T[]): T[] {
  for (const x of lista) {
    const texto = x.geometry
    if (typeof texto !== 'string') continue
    Object.defineProperty(x, 'geometry', {
      configurable: true,
      enumerable: true,
      get() {
        const value = JSON.parse(texto)
        Object.defineProperty(x, 'geometry', { value })
        return value
      },
    })
  }
  return lista
}
