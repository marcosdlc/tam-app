import { FileDown } from 'lucide-react'
import { impactoOng } from '../../data/mockData'
import { ScreenHeader, StatCard } from '../../components/ui'

export default function Impacto() {
  const { voluntarios, donaciones, empresasAliadas, proyectos } = impactoOng

  return (
    <div>
      <ScreenHeader title="Mi impacto" subtitle="Apoyo recibido vía TAM" />

      <div className="grid grid-cols-2 gap-3 px-5">
        <StatCard label="Voluntarios" value={voluntarios} tone="tam" />
        <StatCard
          label="Donaciones"
          value={`$${(donaciones / 1000).toFixed(0)}k`}
          tone="green"
        />
        <StatCard label="Empresas aliadas" value={empresasAliadas} tone="blue" />
        <StatCard label="Proyectos" value={proyectos} tone="pink" />
      </div>

      <button className="mx-5 mt-5 flex w-[calc(100%-2.5rem)] items-center justify-center gap-2 rounded-xl border border-sand-200 bg-white py-3 text-sm font-medium text-stone-700">
        <FileDown size={17} className="text-tam-500" />
        Descargar reporte para donantes
      </button>

      <p className="px-5 pt-4 text-xs leading-relaxed text-stone-400">
        Toda la actividad registrada (check-in, evidencias, horas) genera trazabilidad
        verificable para tus propios reportes y rendición de cuentas.
      </p>
    </div>
  )
}
