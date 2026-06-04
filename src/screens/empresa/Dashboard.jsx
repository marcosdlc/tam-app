import { kpisEmpresa, empresa } from '../../data/mockData'
import { StatCard } from '../../components/ui'

const meses = ['Ene', 'Feb', 'Mar', 'Abr', 'May', 'Jun']

export default function Dashboard() {
  const { participacion, horasVoluntariado, campanasActivas, odsImpactados, serieMensual } =
    kpisEmpresa
  const max = Math.max(...serieMensual)

  return (
    <div>
      <div className="mb-1 flex items-center justify-between">
        <h1 className="font-display text-2xl font-semibold text-stone-900">Dashboard</h1>
        <span className="text-sm text-stone-500">{empresa.nombre}</span>
      </div>
      <p className="mb-6 text-sm text-stone-500">Resumen del programa de impacto</p>

      <div className="mb-7 grid grid-cols-4 gap-3">
        <StatCard label="Participación" value={`${participacion}%`} tone="blue" />
        <StatCard label="Horas voluntariado" value={horasVoluntariado.toLocaleString('es-AR')} tone="tam" />
        <StatCard label="Campañas activas" value={campanasActivas} tone="amber" />
        <StatCard label="ODS impactados" value={odsImpactados} tone="purple" />
      </div>

      <div className="rounded-2xl border border-sand-200 p-5">
        <p className="mb-4 text-sm font-medium text-stone-700">Participación por mes</p>
        <div className="flex h-44 items-end gap-3">
          {serieMensual.map((v, i) => (
            <div key={i} className="flex flex-1 flex-col items-center gap-2">
              <div className="flex w-full flex-1 items-end">
                <div
                  className="w-full rounded-t-md bg-tam-400 transition-all"
                  style={{ height: `${(v / max) * 100}%` }}
                  title={`${v}%`}
                />
              </div>
              <span className="text-[11px] text-stone-400">{meses[i]}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
