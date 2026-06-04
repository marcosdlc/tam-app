import { Users, ShieldCheck, Building2, Headphones } from 'lucide-react'
import { empresa } from '../../data/mockData'

export default function Gestion() {
  const items = [
    {
      icon: Users,
      label: 'Empleados',
      detalle: `${empresa.empleadosActivos} activos de ${empresa.empleadosInvitados} invitados`,
    },
    { icon: ShieldCheck, label: 'Roles y permisos', detalle: 'Admin, RRHH, Sustentabilidad' },
    { icon: Building2, label: 'Sedes / áreas', detalle: '4 sedes configuradas' },
    { icon: Headphones, label: 'Soporte TAM', detalle: 'Acompañamiento incluido en tu plan' },
  ]

  return (
    <div className="max-w-2xl">
      <h1 className="mb-1 font-display text-2xl font-semibold text-stone-900">Gestión</h1>
      <p className="mb-6 text-sm text-stone-500">Cuenta de {empresa.nombre}</p>

      <div className="space-y-3">
        {items.map(({ icon: Icon, label, detalle }) => (
          <div
            key={label}
            className="flex items-center gap-4 rounded-xl border border-sand-200 px-4 py-3.5"
          >
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-tam-50 text-tam-600">
              <Icon size={20} />
            </div>
            <div>
              <p className="text-sm font-medium text-stone-900">{label}</p>
              <p className="text-xs text-stone-500">{detalle}</p>
            </div>
          </div>
        ))}
      </div>

      <div className="mt-6 rounded-2xl bg-amber-50 p-5">
        <p className="text-xs text-amber-700">Plan actual</p>
        <p className="font-display text-lg font-semibold text-amber-900">
          {empresa.plan} · {empresa.precioPorEmpleado} USD por empleado / mes
        </p>
        <p className="mt-1 text-sm text-amber-700">
          Incluye onboarding, carga inicial de ONGs, materiales de comunicación y soporte.
        </p>
      </div>
    </div>
  )
}
