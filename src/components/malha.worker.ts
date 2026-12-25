import { malhar } from './malha'

onmessage = (e: MessageEvent<{ n: number; ds: string[]; primeira: number }>) => {
  const { n, ds, primeira } = e.data
  const malha = malhar(ds, primeira)
  postMessage({ n, malha }, { transfer: [malha.pontos.buffer, malha.triangulos.buffer, malha.pecas.buffer] })
}
