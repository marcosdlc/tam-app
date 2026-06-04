import { CircleCheck, Loader, Trees, BadgeCheck } from 'lucide-react'
import { ongs, ODS } from '../../data/mockData'
import { ScreenHeader, Badge } from '../../components/ui'

const ong = ongs[0] // Fundación Verde como ejemplo

const checklist = [
  { label: 'Estatuto social', ok: true },
  { label: 'Autoridades vigentes', ok: true },
  { label: 'CUIT / inscripción', ok: true },
  { label: 'Revisión de impacto', ok: false },
]

export default function PerfilOng() {
  return (
    <div>
      <ScreenHeader title="Mi organización" subtitle="Perfil y verificación" />

      {/* Verificación */}
      <div className="mx-5 mb-4 rounded-2xl border border-sand-200 bg-white p-4">
        <p className="mb-2 text-xs font-medium text-stone-500">Verificación TAM</p>
        <ul className="space-y-1.5">
          {checklist.map((c) => (
            <li key={c.label} className="flex items-center gap-2 text-sm text-stone-700">
              {c.ok ? (
                <CircleCheck size={16} className="text-tam-400" />
              ) : (
                <Loader size={16} className="text-amber-500" />
              )}
              {c.label}
            </li>
          ))}
        </ul>
        <div className="mt-3 flex items-center justify-center gap-2 rounded-xl bg-tam-50 py-2.5 text-sm font-medium text-tam-700">
          <BadgeCheck size={18} /> ONG verificada
        </div>
      </div>

      {/* Perfil institucional */}
      <p className="px-5 pb-2 text-xs font-medium text-stone-400">Perfil público</p>
      <div className="mx-5 rounded-2xl border border-sand-200 bg-white p-4">
        <div className="mb-3 flex items-center gap-3">
          <div className="flex h-11 w-11 items-center justify-center rounded-full bg-tam-100 text-tam-900">
            <Trees size={20} />
          </div>
          <div>
            <p className="text-sm font-medium text-stone-900">{ong.nombre}</p>
            <p className="text-xs text-stone-500">{ong.causa}</p>
          </div>
        </div>
        <p className="mb-3 text-sm leading-relaxed text-stone-600">{ong.descripcion}</p>
        <div className="flex flex-wrap gap-2">
          {ong.ods.map((o) => (
            <Badge key={o} tone="tam">
              ODS {o}
            </Badge>
          ))}
          <Badge tone="gray">{ong.zona}</Badge>
        </div>
      </div>
    </div>
  )
}
