import { useNavigate } from 'react-router-dom'
import { Users, Building2, HeartHandshake, ArrowRight } from 'lucide-react'

const roles = [
  {
    to: '/login/colaborador',
    icon: Users,
    titulo: 'Colaborador',
    desc: 'Soy empleado de una empresa del programa',
  },
  {
    to: '/login/empresa',
    icon: Building2,
    titulo: 'Empresa',
    desc: 'Gestiono el impacto social de mi compañía',
  },
  {
    to: '/login/ong',
    icon: HeartHandshake,
    titulo: 'ONG',
    desc: 'Represento una organización social',
  },
]

export default function Landing() {
  const navigate = useNavigate()

  return (
    <div className="flex min-h-screen flex-col items-center justify-center px-6">
      <div className="mb-2 flex h-14 w-14 items-center justify-center rounded-2xl bg-tam-600 font-display text-2xl font-bold text-tam-50">
        T
      </div>
      <h1 className="font-display text-3xl font-bold text-stone-900">TAM</h1>
      <p className="mb-1 text-sm font-medium text-tam-600">Todos Ayudamos Más</p>
      <p className="mb-8 max-w-sm text-center text-sm text-stone-500">
        Plataforma de impacto social corporativo con trazabilidad. Elegí cómo querés ingresar.
      </p>

      <div className="grid w-full max-w-3xl gap-4 sm:grid-cols-3">
        {roles.map(({ to, icon: Icon, titulo, desc }) => (
          <button
            key={to}
            onClick={() => navigate(to)}
            className="group flex flex-col items-start rounded-2xl border border-sand-200 bg-white p-5 text-left transition hover:border-tam-400 hover:shadow-lg"
          >
            <div className="mb-3 flex h-11 w-11 items-center justify-center rounded-xl bg-tam-50 text-tam-600">
              <Icon size={22} />
            </div>
            <p className="font-display text-lg font-semibold text-stone-900">{titulo}</p>
            <p className="mb-3 text-xs text-stone-500">{desc}</p>
            <span className="flex items-center gap-1 text-xs font-medium text-tam-600">
              Ingresar <ArrowRight size={14} className="transition group-hover:translate-x-1" />
            </span>
          </button>
        ))}
      </div>

      <p className="mt-10 text-xs text-stone-400">
        Prototipo de tesis · datos de demostración
      </p>
    </div>
  )
}
