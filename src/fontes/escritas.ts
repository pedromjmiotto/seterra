const ocioso = () => new Promise<void>((r) => ('requestIdleCallback' in window ? requestIdleCallback(() => r(), { timeout: 3000 }) : setTimeout(r, 200)))

// Uma de cada vez, nas folgas: juntas, seguravam o celular por mais de 0,1 s.
export async function carregarEscritas() {
  for (const trazer of [
    () => import('./escritas-menores'),
    () => import('@fontsource/noto-sans-jp/400.css'),
    () => import('@fontsource/noto-sans-kr/400.css'),
    () => import('@fontsource/noto-sans-sc/400.css'),
  ]) {
    await ocioso()
    await trazer()
  }
}
