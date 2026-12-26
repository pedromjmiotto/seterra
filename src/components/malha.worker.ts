import { malhar } from './malha'

onmessage = (e: MessageEvent<{ n: number; ds: string[]; primeira: number; emendas: number[] }>) => {
  const { n, ds, primeira, emendas } = e.data
  const malha = malhar(ds, primeira, emendas)
  postMessage({ n, malha }, { transfer: [malha.pontos.buffer, malha.triangulos.buffer, malha.pecas.buffer] })
}
