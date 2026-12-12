import { TEXTOS } from '../textos'

// Seta de voltar no topo da tela (mesmo padrão do cabeçalho), para sub-telas sem cabeçalho.
export function VoltarTopo({ onClick }: { onClick: () => void }) {
  return (
    <button type="button" className="voltar-topo" onClick={onClick} aria-label={TEXTOS.voltar}>
      ←
    </button>
  )
}
