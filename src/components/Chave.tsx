export function Chave({ rotulo, marcado, onChange }: { rotulo: string; marcado: boolean; onChange: (v: boolean) => void }) {
  return (
    <label className="ajuste">
      <span className="ajuste-rotulo">{rotulo}</span>
      <input type="checkbox" role="switch" className="chave" checked={marcado} onChange={(e) => onChange(e.target.checked)} />
    </label>
  )
}
