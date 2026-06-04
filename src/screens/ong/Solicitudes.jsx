import { useState } from 'react'
import { solicitudesOng } from '../../data/mockData'
import { ScreenHeader, Badge } from '../../components/ui'
import { ChevronDown, ChevronUp, Building2 } from 'lucide-react'

export default function Solicitudes() {
  const [solicitudes, setSolicitudes] = useState(solicitudesOng)
  const [expandido, setExpandido] = useState(null)

  const aceptar = (id) =>
    setSolicitudes((prev) =>
      prev.map((s) => (s.id === id ? { ...s, estado: 'activa' } : s))
    )

  const toggleExpandir = (id) =>
    setExpandido((prev) => (prev === id ? null : id))

  return (
    <div>
      <ScreenHeader title="Solicitudes" subtitle="Empresas interesadas en tus proyectos" />

      <div className="space-y-2.5 px-5">
        {solicitudes.map((s) => (
          <div key={s.id} className="rounded-xl border border-sand-200 bg-white px-4 py-3">
            <div className="flex items-center justify-between">
              <p className="text-sm font-medium text-stone-900">{s.empresa}</p>
              <Badge tone={s.estado === 'nueva' ? 'amber' : 'tam'}>
                {s.estado === 'nueva' ? 'Nueva' : 'Activa'}
              </Badge>
            </div>
            <p className="mt-1 text-xs text-stone-500">{s.detalle}</p>

            {/* Empleados */}
            {s.empleados?.length > 0 && (
              <div className="mt-2.5">
                <button
                  onClick={() => toggleExpandir(s.id)}
                  className="flex items-center gap-1 text-xs text-tam-600 font-medium"
                >
                  <Building2 size={12} />
                  {s.empleados.length} empleado{s.empleados.length !== 1 ? 's' : ''} de {s.empresa}
                  {expandido === s.id ? <ChevronUp size={12} /> : <ChevronDown size={12} />}
                </button>

                {expandido === s.id && (
                  <div className="mt-2 space-y-1.5">
                    {s.empleados.map((e) => (
                      <div key={e.id} className="flex items-center gap-2 rounded-lg bg-sand-50 px-2.5 py-1.5">
                        <div className="flex h-6 w-6 items-center justify-center rounded-full bg-tam-100 text-[10px] font-bold text-tam-700">
                          {e.iniciales}
                        </div>
                        <span className="text-xs text-stone-700">{e.nombre}</span>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}

            {s.estado === 'nueva' && (
              <div className="mt-3 flex gap-2">
                <button
                  onClick={() => aceptar(s.id)}
                  className="flex-1 rounded-lg bg-tam-600 py-2 text-xs font-medium text-tam-50"
                >
                  Aceptar
                </button>
                <button className="flex-1 rounded-lg border border-sand-200 py-2 text-xs font-medium text-stone-600">
                  Ver detalle
                </button>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  )
}
