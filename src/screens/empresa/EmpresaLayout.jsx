import { Outlet, useNavigate, useLocation } from 'react-router-dom'
import {
  LayoutDashboard,
  PlusCircle,
  Activity,
  FileBarChart,
  Settings,
  MessageCircle,
  Target,
} from 'lucide-react'
import { empresa } from '../../data/mockData'

const nav = [
  { to: '', icon: LayoutDashboard, label: 'Dashboard' },
  { to: '/campana', icon: PlusCircle, label: 'Nueva campaña' },
  { to: '/seguimiento', icon: Activity, label: 'Seguimiento' },
  { to: '/reportes', icon: FileBarChart, label: 'Reportes' },
  { to: '/gestion', icon: Settings, label: 'Gestión' },
  { to: '/objetivos', icon: Target, label: 'Objetivos' },
  { to: '/mensajes', icon: MessageCircle, label: 'Mensajes' },
]

export default function EmpresaLayout() {
  const navigate = useNavigate()
  const { pathname } = useLocation()

  return (
    <div className="flex h-[760px] w-[980px] overflow-hidden rounded-2xl border border-sand-200 bg-white shadow-2xl">
      {/* Sidebar */}
      <aside className="flex w-56 flex-col border-r border-sand-200 bg-sand-50 px-3 py-5">
        <div className="mb-6 flex items-center gap-2 px-2">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-tam-600 font-display text-sm font-bold text-tam-50">
            T
          </div>
          <span className="font-display font-semibold text-stone-800">TAM</span>
        </div>
        <nav className="flex-1 space-y-1">
          {nav.map(({ to, icon: Icon, label }) => {
            const full = `/empresa${to}`
            const active = pathname === full
            return (
              <button
                key={to}
                onClick={() => navigate(full)}
                className={`flex w-full items-center gap-2.5 rounded-lg px-3 py-2 text-sm transition ${
                  active
                    ? 'bg-tam-600 text-tam-50'
                    : 'text-stone-600 hover:bg-sand-100'
                }`}
              >
                <Icon size={18} strokeWidth={active ? 2.3 : 1.8} />
                {label}
              </button>
            )
          })}
        </nav>
        <div className="rounded-xl bg-amber-50 px-3 py-2.5">
          <p className="text-[11px] text-amber-700">Plan {empresa.plan}</p>
          <p className="text-xs font-medium text-amber-900">
            {empresa.precioPorEmpleado} USD/empleado · mes
          </p>
        </div>
      </aside>

      {/* Contenido */}
      <main className="flex-1 overflow-y-auto bg-white px-8 py-7">
        <Outlet />
      </main>
    </div>
  )
}
