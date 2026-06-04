import { Download, Share2, Award, PieChart } from 'lucide-react'

const acciones = [
  { icon: Download, label: 'Exportar PDF / Excel' },
  { icon: Share2, label: 'Compartir con dirección' },
  { icon: Award, label: 'Certificado de impacto' },
  { icon: PieChart, label: 'Comparar entre áreas / sedes' },
]

export default function Reportes() {
  return (
    <div className="max-w-2xl">
      <h1 className="mb-1 font-display text-2xl font-semibold text-stone-900">
        Reportes de impacto
      </h1>
      <p className="mb-6 text-sm text-stone-500">Trazables, auditables y exportables</p>

      <div className="mb-6 rounded-2xl bg-violet-50 p-5">
        <p className="text-xs text-violet-700">Alineación ESG / ODS</p>
        <p className="font-display text-xl font-semibold text-violet-900">
          Reporte Q1 2025 listo
        </p>
        <p className="mt-1 text-sm text-violet-700">
          1.420 horas · 7 ODS · 3 campañas · 218 colaboradores
        </p>
      </div>

      <div className="grid grid-cols-2 gap-3">
        {acciones.map(({ icon: Icon, label }) => (
          <button
            key={label}
            className="flex items-center gap-3 rounded-xl border border-sand-200 px-4 py-3.5 text-left text-sm text-stone-700 transition hover:bg-sand-50"
          >
            <Icon size={18} className="text-tam-500" />
            {label}
          </button>
        ))}
      </div>

      <p className="mt-6 text-xs text-stone-400">
        La trazabilidad de cada acción (check-in, evidencias, horas) alimenta automáticamente
        estos reportes — el diferencial central de TAM.
      </p>
    </div>
  )
}
